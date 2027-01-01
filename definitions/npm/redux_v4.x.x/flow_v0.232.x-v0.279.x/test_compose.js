// @flow
import { compose } from 'redux';
import { describe, it } from 'flow-typed-test';

describe('compose', () => {
  const length = (s: string): number => s.length;
  const isEven = (n: number): boolean => n % 2 === 0;
  const join = (a: string, b: string): string => a + b;

  it('returns the identity function without arguments', () => {
    const n: number = compose()(1);
    // $FlowExpectedError[incompatible-type]
    const s: string = compose()(1);
  });

  it('passes the result of each function to the one before it', () => {
    const composed = compose(isEven, length, join);

    const result: boolean = composed('a', 'b');
    // $FlowExpectedError[incompatible-type] returns a boolean
    const wrong: string = composed('a', 'b');
    // $FlowExpectedError[incompatible-call] the last function takes strings
    composed(1, 2);
  });

  it('rejects functions that do not fit together', () => {
    // $FlowExpectedError[incompatible-call]
    compose(length, isEven);
    // $FlowExpectedError[incompatible-call]
    compose(length, length, length, length, length, isEven);
  });

  it('accepts long chains', () => {
    const inc = (n: number): number => n + 1;

    const result: boolean = compose(isEven, inc, inc, inc, inc, inc, inc)(1);
    // $FlowExpectedError[incompatible-type] the first function returns a boolean
    const wrong: string = compose(isEven, inc, inc, inc, inc, inc, inc)(1);
  });
});
