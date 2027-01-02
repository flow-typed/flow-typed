// @flow
import type { Dispatch } from 'redux';
import { describe, it } from 'flow-typed-test';

describe('Dispatch<A>', () => {
  it('accepts actions with a read-only type', () => {
    type Action =
      | { readonly type: 'fire', readonly payload: string }
      | { readonly type: 'forget', readonly id: number };
    const fire = (dispatch: Dispatch<Action>) => {
      dispatch({ type: 'fire', payload: 'a' });
      dispatch({ type: 'forget', id: 1 });
      // $FlowExpectedError[incompatible-type]
      dispatch({ type: 'wrong', payload: 'a' });
    };
  });

  it('rejects actions without a type', () => {
    type NotAnAction = { readonly payload: string };
    // $FlowExpectedError[incompatible-type]
    const fire = (dispatch: Dispatch<NotAnAction>) => {};
  });
});
