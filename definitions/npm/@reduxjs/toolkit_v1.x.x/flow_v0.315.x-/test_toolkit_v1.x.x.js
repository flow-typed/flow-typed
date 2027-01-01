// @flow
import { describe, it, test } from 'flow-typed-test';
import {
  createAction,
  createReducer,
  configureStore,
  type Middleware,
  type Store,
  type GetDefaultMiddleware,
  type PayloadAction,
} from '@reduxjs/toolkit';
import type { Action } from 'redux';

describe('@redux/toolkit', () => {
  describe('createAction', () => {
    it('supports being called with an action type string', () => {
      const increment = createAction('increment');

      const type: string = increment().type;
      // $FlowExpectedError[incompatible-type] there is no payload
      const payload: string = increment().payload;
    });

    it('supports being called with an action type string and a payload type', () => {
      type Payload = { readonly someData: string, ... };

      const injectData = createAction<Payload>('injectData');

      const someData: string = injectData({ someData: 'a' }).payload.someData;
      // $FlowExpectedError[incompatible-type] someData is a string
      injectData({ someData: 1 });
    });

    it('takes a string type argument as the type of the payload', () => {
      const setName = createAction<string>('SET_NAME');

      const name: string = setName('Pelle').payload;
      // $FlowExpectedError[incompatible-type] the payload is a string
      setName(1);
    });
  });

  describe('createReducer', () => {
    it('supports being called with an object map', () => {
      const state = {
        name: 'Pelle',
      };

      const SET_NAME = 'SET_NAME';

      const reducer = createReducer(state, {
        [SET_NAME]: (state, action) => {
          state.name = action.payload.name;
        }
      });

      const name: string = reducer(undefined, { type: SET_NAME, payload: { name: 'a' } }).name;

      createReducer(state, {
        'a': (state) => { state.name; return state },
      });

      createReducer(state, {
        'a': (state) => {
          // $FlowExpectedError[prop-missing] not in the state
          state.foo;
        },
      });
    });

    it('accepts case reducers that annotate their action', () => {
      createReducer({ name: 'Pelle' }, {
        'a': (state: { name: string, ... }, action: PayloadAction<string>) => {
          state.name = action.payload;
        },
      });
    });

    it('accepts an object map that is declared beforehand', () => {
      type State = { name: string, ... };
      const initialState: State = { name: 'Pelle' };
      const caseReducers = {
        'a': (state: State, action: PayloadAction<string>): State => state,
      };
      declare var readOnlyCaseReducers: {
        readonly [key: string]: (state: State, action: any) => State,
        ...
      };

      createReducer(initialState, caseReducers);
      createReducer(initialState, readOnlyCaseReducers);
    });

    it('takes the type of the actions as the second type argument', () => {
      type State = { name: string, ... };
      type SetName = { type: 'SET_NAME', payload: string, ... };
      const initialState: State = { name: 'Pelle' };

      const reducer = createReducer<State, SetName>(initialState, builder => {});

      reducer(undefined, { type: 'SET_NAME', payload: 'a' });
      // $FlowExpectedError[incompatible-type] not one of the actions
      reducer(undefined, { type: 'OTHER', payload: 'a' });
    });

    it('supports being called with an builder callback', () => {
      const state = {
        name: 'Pelle',
      };

      const setName = createAction<string>('SET_NAME');
      const reset = createAction('RESET');

      createReducer(state, builder => {
        builder
          .addCase(setName, (state, action) => {
            state.name = action.payload;
          })
          .addCase(reset, () => state);
      });

      createReducer(state, builder => {
        builder.addCase(setName, (state, action) => {
          // $FlowExpectedError[incompatible-type] the payload is a string
          const payload: number = action.payload;
          // $FlowExpectedError[prop-missing] the action only has a type and a payload
          action.meta;
        });
      });
    });
  });

  describe('createStore', () => {
    const reducer = createReducer({ name: 'test' }, {
      'a': (state, action) => {
        state.name = action.payload.name;
      },
    });

    test('with basic reducer', () => {
      configureStore({
        reducer,
      });

      const store: Store<{
        test: { ... },
        test2: number,
        ...
      }, Action<{ ... }>> = configureStore({
        reducer: {
          test: (a: any) => ({}),
          test2: (a: any) => 2,
        },
      });

      store.getState().test2.toFixed(2);
      // $FlowExpectedError[prop-missing]
      store.getState().foo;

      const failedStore: Store<{
        test: { ... },
        test2: number,
      }, Action<{ ... }>> = configureStore({
        // $FlowExpectedError[incompatible-type] foo is missing
        reducer: {
          test: (a: any) => ({}),
          test2: (a: any) => 2,
          foo: () => 'bar',
        },
      });

      const failedStore2: Store<{
        test: { ... },
        test2: string,
        ...
      }, Action<{ ... }>> = configureStore({
        // $FlowExpectedError[incompatible-type] test2 is a number
        reducer: {
          test: (a: any) => ({}),
          test2: (a: any) => 2,
        },
      });
    });

    test('full example', () => {
      declare var isDevelopment: boolean;
      const reduxBatch: any = {};

      configureStore({
        reducer,
        devTools: isDevelopment,
        preloadedState: { name: 'a' },
        enhancers: [reduxBatch],
      })
    });

    test('middleware', () => {
      declare var logger: Middleware<any, any>;

      configureStore({
        reducer,
        middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
      })

      configureStore({
        reducer,
        middleware: (getDefaultMiddleware: GetDefaultMiddleware) => getDefaultMiddleware().concat(logger),
      })

      configureStore({
        reducer,
        middleware: [logger],
      })
    });

    test('errors', () => {
      // $FlowExpectedError[incompatible-type]
      configureStore();
    })
  });
});
