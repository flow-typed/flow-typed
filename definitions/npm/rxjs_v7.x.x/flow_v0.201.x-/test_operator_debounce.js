// @flow

import { it } from "flow-typed-test";
import { Observable, of, timer } from "rxjs";
import { debounce } from "rxjs/operators";

it("should infer correctly", () => {
  const o = of(1, 2, 3).pipe(debounce<number>(() => timer(47)));
});

it("should accept a selector returning an observable of another type", () => {
  const o: Observable<string> = of("a", "b").pipe(debounce<string>(() => timer(1000)));
});

it("should infer correctly with a Promise", () => {
  const o = of(1, 2, 3).pipe(debounce<number>(() => new Promise<boolean>(() => {})));
});

it("should enforce types", () => {
  // $FlowExpectedError[incompatible-call]
  const o = of(1, 2, 3).pipe(debounce());
  // $FlowExpectedError[incompatible-call]
  const p = of(1, 2, 3).pipe(debounce(() => {}));
});

it("should keep the value type of the source", () => {
  const o = of("a", "b").pipe(debounce<string>(() => timer(1000)));
  const p: Observable<string> = o;
  // $FlowExpectedError[incompatible-type-arg]
  const q: Observable<number> = o;
});
