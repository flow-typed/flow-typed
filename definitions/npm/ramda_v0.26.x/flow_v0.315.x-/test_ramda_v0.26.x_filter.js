// @flow
import R, { filter, type RefineFilter } from "ramda";
import { it, describe } from "flow-typed-test";

describe("filter", () => {
  it("perserves the element type in the predicate and result array (number)", () => {
    const s: Array<number> = filter(x => x > 1, [1, 2]);
  });

  it("perserves the element type in the predicate and result array (number)", () => {
    const s: Array<string> = R.filter(x => x === "2", ["2", "3"]);
  });

  it("filters objects by passing the value to the predicate", () => {
    const s: { [key: string]: string, ... } = R.filter(x => x === "2", {
      a: "2",
      b: "3"
    });
  });

  it("refines the element type using the predicate", () => {
    const notNull = (x: unknown): implies x is number => typeof x === "number";
    const ns: Array<number> = (filter as RefineFilter)(notNull, [1, 2, null]);
  });

  it("fails when type refinement is incorrect", () => {
    const isString = (x: unknown): x is string => typeof x === "string";
    // $FlowExpectedError[incompatible-type]
    const ns: Array<number> = (filter as RefineFilter)(isString, ["1", 2]);
  });

  it("fails when attempting to refine from a non $Pred predicate", () => {
    const isNumber = (x: unknown): boolean => typeof x === "number";
    // $FlowExpectedError[incompatible-type]
    const ns: Array<number> = filter(isNumber, ["1", 2]);
  });

  it("does not accept predicates missing %checks when using RefineFilter", () => {
    const isNumber = (x: unknown): boolean => typeof x === "number";
    // $FlowExpectedError[incompatible-type]
    const ns: Array<number> = (filter as RefineFilter)(isNumber, ["1", 2]);
  });

  describe("read only", () => {
    it("should return readonly Array<number>", () => {
      const readOnlyArrNumbers: ReadonlyArray<number> = Object.freeze([1, 2, 3]);

      const result1 = filter(x => x > 1, readOnlyArrNumbers);
      (result1 as ReadonlyArray<number>);

      // $FlowExpectedError[incompatible-type]
      (result1 as { readonly [key: string]: number, ... });
      // $FlowExpectedError[incompatible-type]
      (result1 as { [key: string]: number, ... });
      // $FlowExpectedError[incompatible-type]
      (result1 as Array<number>);

      const result2 = filter((x: number) => x > 1)(readOnlyArrNumbers);

      (result2 as ReadonlyArray<number>);

      // $FlowExpectedError[incompatible-type]
      (result2 as { readonly [key: string]: number, ... });
      // $FlowExpectedError[incompatible-type]
      (result2 as { [key: string]: number, ... });
      // $FlowExpectedError[incompatible-type]
      (result2 as Array<number>);
    });

    it("should return readonly Object", () => {
      type O = { key: number };
      const readOnlyObj: { readonly [k: string]: O, ... } = Object.freeze({
        a: { key: 1 },
        c: { key: 2 },
        d: { key: 3 }
      });

      (filter(
        R.pipe(
          (o: O) => R.prop("key", o),
          (v: number) => v === 0
        ),
        readOnlyObj
      ) as Readonly<{ [k: string]: O, ... }>);

      (filter(
        R.pipe(
          (o: O) => R.prop("key", o),
          (v: number) => v === 0
        )
      )(readOnlyObj) as { readonly [k: string]: O, ... });
    });
  });
});
