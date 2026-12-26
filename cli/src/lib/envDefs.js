// @flow
import path from 'path';
import semver from 'semver';

import {getCacheRepoDir} from './cacheRepoUtils';
import {verifySignedCode} from './codeSign';
import {fs} from './node';
import {ValidationError} from './ValidationError';
import {
  disjointVersionsAll as disjointFlowVersionsAll,
  parseDirString as parseFlowDirString,
  toSemverString as flowVersionToSemver,
  type FlowVersion,
} from './flowVersion';
import {isExcludedFile} from './fileUtils';
import {TEST_FILE_NAME_RE} from './libDefs';
import {findLatestFileCommitHash} from './git';

type EnvLibDef = {
  name: string,
  flowVersion: FlowVersion,
  path: string,
  testFilePaths: Array<string>,
  // Names of the other env definitions this one needs, see `envDeps` in the
  // `config.json` next to it.
  envDeps: Array<string>,
};

// The env definitions don't pass on 0.329.0 and later yet, so adding more of
// them there only adds errors. From 0.333.0 Flow also ships its own DOM types
// again, which the browser envs would redeclare.
const FLOW_VERSIONS_NEEDING_ENV_DEPS = '<0.329.0';

// The browser envs list `node` in their `envDeps` but don't use it. Adding it
// would declare globals such as `Buffer` and `process` in browser projects.
const ENVS_NEVER_ADDED = ['node'];

export const getEnvDefs = async (): Promise<Array<EnvLibDef>> => {
  const definitionsDir = path.join(getCacheRepoDir(), 'definitions');
  const envDefsDirPath = path.join(definitionsDir, 'environments');

  const dirItems = await fs.readdir(envDefsDirPath);
  const errors = [];
  const proms = dirItems.map(async itemName => {
    if (isExcludedFile(itemName)) return;

    try {
      return await getSingleEnvDef(itemName, envDefsDirPath);
    } catch (e) {
      errors.push(e);
    }
  });

  const settled = await Promise.all(proms);
  if (errors.length) {
    throw errors;
  }
  return [...settled].filter(Boolean).flat();
};

const getSingleEnvDef = async (defName: string, envDefPath: string) => {
  const itemPath = path.join(envDefPath, defName);
  const itemStat = await fs.stat(itemPath);
  if (itemStat.isDirectory()) {
    // itemPath must be an env dir
    return await extractEnvDefs(itemPath, defName);
  } else {
    throw new ValidationError(
      `Expected only directories to be present in this directory.`,
    );
  }
};

async function extractEnvDefs(
  envDirPath: string,
  defName: string,
): Promise<Array<EnvLibDef>> {
  const envDefFileName = `${defName}.js`;
  const envDirItems = await fs.readdir(envDirPath);

  const commonTestFiles = [];
  const parsedFlowDirs: Array<[string, FlowVersion]> = [];
  envDirItems.forEach(envDirItem => {
    const envDirItemPath = path.join(envDirPath, envDirItem);

    const envDirItemStat = fs.statSync(envDirItemPath);
    if (envDirItemStat.isFile()) {
      const isValidTestFile = TEST_FILE_NAME_RE.test(envDirItem);
      if (isValidTestFile) commonTestFiles.push(envDirItemPath);
    } else if (envDirItemStat.isDirectory()) {
      const parsedFlowDir = parseFlowDirString(envDirItem);
      parsedFlowDirs.push([envDirItemPath, parsedFlowDir]);
    } else {
      throw new ValidationError('Unexpected directory item');
    }
  });

  if (!disjointFlowVersionsAll(parsedFlowDirs.map(([_, ver]) => ver))) {
    throw new ValidationError(`Flow versions not disjoint on ${defName}!`);
  }

  if (parsedFlowDirs.length === 0) {
    throw new ValidationError('No libdef files found!');
  }

  const envDefs = [];
  await Promise.all(
    parsedFlowDirs.map(async ([flowDirPath, flowVersion]) => {
      const testFilePaths = [...commonTestFiles];
      let libDefFilePath: null | string = null;
      let envDeps: Array<string> = [];
      (await fs.readdir(flowDirPath)).forEach(flowDirItem => {
        const flowDirItemPath = path.join(flowDirPath, flowDirItem);
        const flowDirItemStat = fs.statSync(flowDirItemPath);
        if (flowDirItemStat.isFile()) {
          if (path.extname(flowDirItem) === '.swp') {
            return;
          }

          // Is this the config file?
          if (flowDirItem === 'config.json') {
            const config = JSON.parse(
              fs.readFileSync(flowDirItemPath, 'utf-8'),
            );
            envDeps = Object.keys(config.envDeps ?? {});
            return;
          }

          // Is this the env def file?
          if (flowDirItem === envDefFileName) {
            libDefFilePath = path.join(flowDirPath, flowDirItem);
            return;
          }

          // Is this a test file?
          const isValidTestFile = TEST_FILE_NAME_RE.test(flowDirItem);

          if (isValidTestFile) {
            testFilePaths.push(flowDirItemPath);
            return;
          }

          throw new ValidationError(
            `Unexpected file: ${envDefFileName}. This directory can only contain test files ` +
              `or a env def file named \`${envDefFileName}\`.`,
          );
        } else {
          throw new ValidationError(
            `Unexpected sub-directory. This directory can only contain test ` +
              `files or a env def file named \`${envDefFileName}\`.`,
          );
        }
      });

      if (libDefFilePath === null) {
        libDefFilePath = path.join(flowDirPath, envDefFileName);
        throw new ValidationError(
          `No env def file found. Looking for a file named ${envDefFileName}`,
        );
      }

      envDefs.push({
        name: defName,
        flowVersion,
        path: libDefFilePath,
        testFilePaths,
        envDeps,
      });
    }),
  );

  return envDefs;
}

export const findEnvDef = (
  defName: string,
  flowVersion: FlowVersion,
  useCacheUntil: number,
  envDefs: Array<EnvLibDef>,
): EnvLibDef | void => {
  return envDefs.filter(def => {
    let filterMatch = def.name === defName;

    if (!filterMatch) {
      return false;
    }

    switch (def.flowVersion.kind) {
      case 'all':
        return true;
      case 'ranged':
      case 'specific':
        return semver.satisfies(
          flowVersionToSemver(flowVersion),
          flowVersionToSemver(def.flowVersion),
        );
      default:
        return true;
    }
  })[0];
};

/**
 * Add the env definitions that the given ones depend on, directly or through
 * another env. Names in `ignoreDefs` are not added as a dependency, and neither
 * is `node`.
 */
export const withEnvDeps = (
  envs: Array<string>,
  flowVersion: FlowVersion,
  useCacheUntil: number,
  envDefs: Array<EnvLibDef>,
  ignoreDefs: Array<string>,
): Array<string> => {
  if (
    !semver.satisfies(
      flowVersionToSemver(flowVersion),
      FLOW_VERSIONS_NEEDING_ENV_DEPS,
    )
  ) {
    return envs;
  }

  // A Set also visits the values that are added while looping over it.
  const allEnvs = new Set(envs);
  const ignored = new Set([
    ...ENVS_NEVER_ADDED,
    ...ignoreDefs.map(ignoreDef => ignoreDef.trim()),
  ]);
  for (const env of allEnvs) {
    const def = findEnvDef(env, flowVersion, useCacheUntil, envDefs);
    def?.envDeps.forEach(dep => {
      if (!ignored.has(dep)) allEnvs.add(dep);
    });
  }
  return [...allEnvs];
};

/**
 * Find env definitions that flow-typed installed earlier and that are not in
 * `wantedEnvs`, for example dependencies that only an older Flow version
 * needed. Files that were written or changed by hand are left out.
 */
export const findUnusedEnvs = async (
  envDirPath: string,
  wantedEnvs: Array<string>,
  envDefs: Array<EnvLibDef>,
): Promise<Array<string>> => {
  if (!(await fs.exists(envDirPath))) return [];

  const knownEnvs = new Set(envDefs.map(def => def.name));
  return (await fs.readdir(envDirPath))
    .filter(fileName => path.extname(fileName) === '.js')
    .map(fileName => path.basename(fileName, '.js'))
    .filter(
      env =>
        knownEnvs.has(env) &&
        !wantedEnvs.includes(env) &&
        verifySignedCode(
          fs.readFileSync(path.join(envDirPath, `${env}.js`), 'utf-8'),
        ),
    )
    .sort();
};

export async function getEnvDefVersionHash(
  repoDirPath: string,
  libDef: EnvLibDef,
): Promise<string> {
  const latestCommitHash = await findLatestFileCommitHash(
    repoDirPath,
    path.relative(repoDirPath, libDef.path),
  );
  return `${latestCommitHash.substr(0, 10)}/${
    libDef.name
  }/flow_${flowVersionToSemver(libDef.flowVersion)}`;
}
