// Minimal local libdef for glob v14 (no flow-typed definition exists yet).

declare module 'glob' {
  declare type GlobOptions = {
    absolute?: boolean,
    cwd?: string,
    dot?: boolean,
    follow?: boolean,
    ignore?: string | $ReadOnlyArray<string>,
    mark?: boolean,
    nodir?: boolean,
    nocase?: boolean,
    posix?: boolean,
    root?: string,
    windowsPathsNoEscape?: boolean,
    ...
  };

  declare export function glob(
    pattern: string | $ReadOnlyArray<string>,
    options?: GlobOptions,
  ): Promise<Array<string>>;

  declare export function globSync(
    pattern: string | $ReadOnlyArray<string>,
    options?: GlobOptions,
  ): Array<string>;
}
