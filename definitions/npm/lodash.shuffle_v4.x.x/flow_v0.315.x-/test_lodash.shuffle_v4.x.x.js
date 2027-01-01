// @flow
import { describe, it } from 'flow-typed-test';
import shuffle from 'lodash.shuffle';

describe('lodash.shuffle', () => {
  it('works', () => {
    shuffle<string>();
    (shuffle<string>(['']) as Array<string>);
  });

  it('fails', () => {
    // $FlowExpectedError[incompatible-type]
    shuffle<string>(123);
    // $FlowExpectedError[incompatible-type]
    (shuffle<string>() as Array<number>);
  });
});
