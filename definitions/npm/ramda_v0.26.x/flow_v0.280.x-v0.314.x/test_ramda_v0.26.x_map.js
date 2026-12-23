// @flow
import * as R from "ramda";
import { it, describe } from "flow-typed-test";

const NumberToString = (v: number): string => `${v}`;

describe("R.map()", () => {
  describe("Not read only", () => {
    it("should return Array<string>", () => {
      const ArrNumbers = Object.freeze([1, 2, 3]);

      (R.map(NumberToString, ArrNumbers) as Array<string>);

      (R.map(NumberToString)(ArrNumbers) as Array<string>);
    });

    it("should return Object {key: number}", () => {
      const Obj = Object.freeze({
        a: { key: 1 },
        c: { key: 2 },
        d: { key: 3 }
      });

      (R.map((o: {| key: number |}) => R.prop("key", o), Obj) as { [key: string]: number, ... });

      (R.map((o: {| key: number |}) => R.prop("key", o))(Obj) as { [key: string]: number, ... });
    });

    describe("{}::map(fn)", () => {
      class Index {
        ids: Array<number>;

        map<T>(fn: (e: number) => T): Array<T> {
          return this.ids.map(e => fn(e));
        }
      }

      it("should return array string", () => {
        (R.map(NumberToString, new Index()) as Array<string>);

        (R.map(NumberToString)(new Index()) as Array<string>);
      });

      it("raises an error when passed fn incompatible with Index map function", () => {
        const fn = (s: string): string => "";

        // $FlowExpectedError[incompatible-type]
        (R.map(fn, new Index()) as Array<string>);
      });
    });
  });

  describe("Read Only", () => {
    it("should return +Array", () => {
      const readOnlyArrNumbers = Object.freeze([1, 2, 3]);

      (R.map(NumberToString, readOnlyArrNumbers) as $ReadOnlyArray<string>);

      (R.map(NumberToString)(readOnlyArrNumbers) as $ReadOnlyArray<string>);
    });

    it("should return +Object", () => {
      const readOnlyObj = Object.freeze({
        a: { key: 1 },
        c: { key: 2 },
        d: { key: 3 }
      });

      (R.map((o: {| key: number |}) => R.prop("key", o), readOnlyObj) as $ReadOnly<{ [key: string]: number, ... }>);

      (R.map((o: {| key: number |}) => R.prop("key", o))(readOnlyObj) as $ReadOnly<{ [key: string]: number, ... }>);
    });

    describe("{}::map(fn)", () => {
      class Index {
        ids: $ReadOnlyArray<number>;

        map<T>(fn: (e: number) => T): $ReadOnlyArray<T> {
          return this.ids.map(e => fn(e));
        }
      }

      it("should return read only Array<string>", () => {
        (R.map(NumberToString, new Index()) as $ReadOnlyArray<string>);

        (R.map(NumberToString)(new Index()) as $ReadOnlyArray<string>);
      });

      it("raises an error when passed fn incompatible with Index map function", () => {
        const fn = (s: string): string => "";

        // $FlowExpectedError[incompatible-type]
        (R.map(fn, new Index()) as $ReadOnlyArray<string>);
      });
    });
  });
});
