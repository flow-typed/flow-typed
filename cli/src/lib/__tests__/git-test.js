// @flow

import {
  add,
  cloneInto,
  findLatestFileCommitHash,
  init,
  rebaseRepoMainline,
} from '../git';

import {child_process, fs, path} from '../node';

import {testProject} from '../TEST_UTILS';

async function getErrorMessage(promise: Promise<mixed>): Promise<string> {
  try {
    await promise;
  } catch (e) {
    return e.message;
  }
  throw new Error('Expected the promise to be rejected');
}

describe('git', () => {
  const origLcAll = process.env.LC_ALL;
  beforeAll(() => {
    // Keep git's messages in English
    process.env.LC_ALL = 'C';
  });
  afterAll(() => {
    if (origLcAll === undefined) {
      delete process.env.LC_ALL;
    } else {
      process.env.LC_ALL = origLcAll;
    }
  });

  it("includes git's error output when rebasing fails", () => {
    return testProject(async ROOT_DIR => {
      const originDir = path.join(ROOT_DIR, 'origin');
      const cloneDir = path.join(ROOT_DIR, 'clone');
      const git = (...args: Array<string>) =>
        child_process.spawnP('git', args, {cwd: originDir});

      await fs.mkdir(originDir);
      await git('init');
      await git('symbolic-ref', 'HEAD', 'refs/heads/main');
      await git('config', 'user.name', 'Test Author');
      await git('config', 'user.email', 'test@example.com');
      await git('config', 'commit.gpgsign', 'false');
      await fs.writeFile(path.join(originDir, 'file.txt'), 'original');
      await git('add', 'file.txt');
      await git('commit', '-m', 'initial commit');
      await cloneInto(originDir, cloneDir);

      // `git pull --rebase` refuses to run with uncommitted changes
      await fs.writeFile(path.join(cloneDir, 'file.txt'), 'modified');

      const message = await getErrorMessage(rebaseRepoMainline(cloneDir));
      expect(message).toContain(cloneDir);
      expect(message).toContain('cannot pull with rebase');
      expect(message).not.toContain('undefined');
    });
  });

  it("includes git's error output when cloning fails", () => {
    return testProject(async ROOT_DIR => {
      const message = await getErrorMessage(
        cloneInto(path.join(ROOT_DIR, 'missing'), path.join(ROOT_DIR, 'clone')),
      );
      expect(message).toContain('Error cloning repo: fatal:');
    });
  });

  it("includes git's error output when adding a file fails", () => {
    return testProject(async ROOT_DIR => {
      await init(ROOT_DIR);
      const message = await getErrorMessage(add(ROOT_DIR, 'missing.txt'));
      expect(message).toContain('to git repo: fatal:');
    });
  });

  it("includes git's error output when initializing a repo fails", () => {
    return testProject(async ROOT_DIR => {
      await fs.writeFile(path.join(ROOT_DIR, '.git'), 'not a git dir');
      const message = await getErrorMessage(init(ROOT_DIR));
      expect(message).toContain('Error init-ing git repo: fatal:');
    });
  });

  it("includes git's error output when finding a commit hash fails", () => {
    return testProject(async ROOT_DIR => {
      await init(ROOT_DIR);
      const message = await getErrorMessage(
        findLatestFileCommitHash(ROOT_DIR, 'missing.txt'),
      );
      expect(message).toContain('for missing.txt: fatal:');
    });
  });
});
