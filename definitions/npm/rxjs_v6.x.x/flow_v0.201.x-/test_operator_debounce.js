// @flow

import { it } from "flow-typed-test";
import { Observable, of, timer } from "rxjs";
import { debounce, map } from "rxjs/operators";

it("should infer correctly", () => {
  const o = of(1, 2, 3).pipe(debounce(() => timer(47)));
});

it("should accept a selector returning an observable of another type", () => {
  const o: Observable<string> = of("a", "b").pipe(debounce(() => timer(1000)));
});

it("should infer correctly with a Promise", () => {
  const o = of(1, 2, 3).pipe(debounce(() => new Promise<boolean>(() => {})));
});

it("should enforce types", () => {
  // $FlowExpectedError[incompatible-call]
  const o = of(1, 2, 3).pipe(debounce());
  // $FlowExpectedError[incompatible-call]
  const p = of(1, 2, 3).pipe(debounce(() => {}));
});

it("should keep the value type of the source", () => {
  const source: Observable<string> = of("a", "b");
  const o = source.pipe(debounce(() => timer(1000)));
  const p: Observable<string> = o;
  // $FlowExpectedError[incompatible-type-arg]
  const q: Observable<number> = o;
});

it("should accept explicit type arguments", () => {
  const o: Observable<string> = of("a", "b").pipe(debounce<string>(() => timer(1000)));
  const p: Observable<string> = of("a", "b").pipe(debounce<string>(value => timer(value.length)));
});

it("should check the value passed to the selector", () => {
  const o: Observable<string> = of("a", "b").pipe(debounce((value: string) => timer(value.length)));
  // $FlowExpectedError[unsafe-arithmetic]
  const p = of("a", "b").pipe(debounce<string>(value => timer(value * 2)));
});

it("should pass the value type on to the next operator", () => {
  const o: Observable<number> = of("a", "b").pipe(
    debounce(() => timer(1000)),
    map((value: string) => value.length)
  );
});
