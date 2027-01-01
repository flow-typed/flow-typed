// @flow
import type { Reducer } from 'redux'
import { combineReducers } from 'redux'

type Action = { type: 'A', ... } | { type: 'B', ... };
type AState = { foo: number, ... };
const initialAState: AState = { foo: 1 }
const reducerA: Reducer<AState, Action> = (state = initialAState, action) => {
  return state
}
type State = {
  a: AState,
  name: string,
  age: number,
  ...
};

//
// combineReducers API
//

const initialName = 'initialName'
function reducerName(name: string = initialName, action: Action): string {
  return name
}

const initialAge = 0
function reducerAge(age: number = initialAge, action: Action): number {
  return age
}

// ok
const reducer0: Reducer<State, Action> = combineReducers({
  a: reducerA,
  name: reducerName,
  age: reducerAge
})

// $FlowExpectedError[incompatible-call]
combineReducers() // wrong reducers argument
// $FlowExpectedError[incompatible-call]
combineReducers([]) // wrong reducers argument

const reducer1 = combineReducers({
  a: reducerA,
  name: reducerName
  // missing age reducer
})
const age: number = reducer0(undefined, { type: 'A' }).age;
// $FlowExpectedError[prop-missing]
const missingAge: number = reducer1(undefined, { type: 'A' }).age;
