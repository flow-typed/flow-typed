/* @flow */
import { always, applySpec, curry, lensPath, lensProp, view } from "ramda";
import { describe, it } from "flow-typed-test";

type Size = "small" | "large";
type MyType = { id: string, ... };

describe("curry with an enum parameter", () => {
  const label = curry((size: Size, count: number): string => size + String(count));

  it("accepts the enum's values", () => {
    const a: string = label("small", 1);
    const b: string = label("large")(1);
  });

  it("rejects other values", () => {
    // $FlowExpectedError[incompatible-call]
    label("medium", 1);
    // $FlowExpectedError[incompatible-call]
    label("medium")(1);
  });
});

describe("applySpec", () => {
  it("can be assigned to a function returning the spec's shape", () => {
    const build: (x: any) => MyType = applySpec({ id: always("foo") });
    const built: MyType = build({});
  });
});

describe("view", () => {
  const ob = { prop: "34" };

  it("accepts lensProp and lensPath without type arguments", () => {
    const a: string = view(lensProp("prop"), ob);
    const b: string = view(lensPath(["prop"]), ob);
  });
});
