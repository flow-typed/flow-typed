import prettier, { type Options } from "prettier";

const code = "let x =  10";

// $FlowExpectedError[incompatible-call] (Must pass in some source code)
prettier.format();
prettier.format(code);

// $FlowExpectedError[prop-missing] (Can't use unsupported options)
prettier.format(code, { printWith: 80 });
prettier.format(code, { printWidth: 80 });

// $FlowExpectedError[incompatible-call] (Options should have proper types)
prettier.format(code, { parser: "flo" });
prettier.format(code, { parser: "flow" });

// $FlowExpectedError[incompatible-type] (Same as above, but with explicit annotation)
const badOptions: Options = { parser: "flo" };
const goodOptions: Options = { parser: "flow" };

// $FlowExpectedError[incompatible-call] (Must pass in some source code)
prettier.check();
prettier.check(code);

// $FlowExpectedError[prop-missing] (Can't use unsupported options)
prettier.check(code, { sem: true });
prettier.check(code, { semi: true });

// $FlowExpectedError[incompatible-call] (Options should have proper types)
prettier.check(code, { singleQuote: "true" });
prettier.check(code, { singleQuote: true });

// $FlowExpectedError[incompatible-call] (Must include CursorOptions)
prettier.formatWithCursor(code);
// $FlowExpectedError[prop-missing] (CursorOptions must have cursorOffset)
prettier.formatWithCursor(code, {});
// $FlowExpectedError[prop-missing] (CursorOptions cannot have rangeStart or rangeEnd)
prettier.formatWithCursor(code, { cursorOffset: 10, rangeStart: 1 });
prettier.formatWithCursor(code, { cursorOffset: 10 });

// $FlowExpectedError[incompatible-call] (CursorOptions should have proper types)
prettier.formatWithCursor(code, { cursorOffset: 10, printWidth: "80" });
prettier.formatWithCursor(code, { cursorOffset: 10, printWidth: 80 });

// $FlowExpectedError[incompatible-call] (Must include filePath)
prettier.resolveConfig();
prettier.resolveConfig("/path");

const asyncConfig = prettier.resolveConfig("/path");
if (asyncConfig != null) {
  // $FlowExpectedError[prop-missing] (Returns promise)
  (asyncConfig.printWidth: number);
}
(prettier.resolveConfig("/path"): Promise<?{ printWidth?: number, ... }>);

// $FlowExpectedError[incompatible-call] (Options should have proper types)
prettier.resolveConfig("/path", { useCache: "true" });
prettier.resolveConfig("/path", { useCache: true });

// $FlowExpectedError[incompatible-call] (Must include filePath)
prettier.resolveConfig.sync();
prettier.resolveConfig.sync("/path");

const syncConfig = prettier.resolveConfig.sync("/path");
if (syncConfig != null) {
  (syncConfig.printWidth: void | number);
}
// $FlowExpectedError[incompatible-cast] (Does not return promise)
(syncConfig: Promise<?{ printWidth?: number, ... }>);

// $FlowExpectedError[incompatible-call] (Options should have proper types)
prettier.resolveConfig.sync("/path", { useCache: "true" });
prettier.resolveConfig.sync("/path", { useCache: true });

// $FlowExpectedError[prop-missing] (Must use correct name)
prettier.clearConfigCash();
prettier.clearConfigCache();

// $FlowExpectedError[incompatible-call] (Version should be a string)
prettier.getSupportInfo(0.1);
prettier.getSupportInfo("0.1");

prettier.format(code, {
  // $FlowExpectedError[incompatible-call] (Custom parser should return an ast)
  parser() {
    return null;
  }
});

prettier.format(code, {
  parser(text, { babylon }) {
    const ast = babylon(text);
    return ast;
  }
});

/**
 * Test return types
 */

const formatted = prettier.format(code);
(formatted: string);

const isFormatted = prettier.check(code);
(isFormatted: boolean);

const cursorResult = prettier.formatWithCursor(code, { cursorOffset: 1 });
(cursorResult.formatted: string);
(cursorResult.cursorOffset: number);

const resolvedConfig = prettier.resolveConfig("/");
(resolvedConfig: Promise<?Options>);

const cleared = prettier.clearConfigCache();
(cleared: void);

const supportInfo = prettier.getSupportInfo("1.0");
(supportInfo.languages: Array<any>);
(supportInfo.options: Array<any>);
