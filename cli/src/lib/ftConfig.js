// @flow
import {fs, path} from './node';

export type FtConfig = {
  env?: Array<string>,
  ignore?: Array<string>,
  workspaces?: Array<string>,
};

export const getFtConfig = (cwd: string): FtConfig | void => {
  try {
    return JSON.parse(
      fs.readFileSync(path.join(cwd, 'flow-typed.config.json'), 'utf-8'),
    );
  } catch (e) {}
};

/**
 * Names the project doesn't want definitions for, from `ignore` in the config
 * or else from `flow-typed/.ignore`.
 */
export const getIgnoreDefs = (
  cwd: string,
  libdefDir: string,
  ftConfig: FtConfig | void,
): Array<string> => {
  if (Array.isArray(ftConfig?.ignore)) {
    return ftConfig.ignore;
  }

  try {
    return fs
      .readFileSync(path.join(cwd, libdefDir, '.ignore'), 'utf-8')
      .replace(/"/g, '')
      .split('\n');
  } catch (err) {
    // If the error is unrelated to file not existing we should continue throwing
    if (err.code !== 'ENOENT') {
      throw err;
    }
    return [];
  }
};
