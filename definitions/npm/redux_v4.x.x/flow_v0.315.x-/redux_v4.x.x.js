declare module 'redux' {
  /*

    S = State
    A = Action
    D = Dispatch

  */

  declare export type Action<T> = { type: T, ... }

  declare export type DispatchAPI<A> = (action: A) => A;

  declare export type Dispatch<A extends { readonly type: any, ... }> = DispatchAPI<A>;

  declare export type MiddlewareAPI<S, A, D = DispatchAPI<A>> = {
    dispatch: D,
    getState(): S,
    ...
  };

  declare export type Store<S, A, D = DispatchAPI<A>> = {
    // rewrite MiddlewareAPI members in order to get nicer error messages (intersections produce long messages)
    dispatch: D,
    getState(): S,
    subscribe(listener: () => void): () => void,
    replaceReducer(nextReducer: Reducer<S, A>): void,
    ...
  };

  declare export type Reducer<S, A> = (state: S, action: A) => S;

  declare export type Middleware<S, A, D = DispatchAPI<A>> = (
    api: MiddlewareAPI<S, A, D>
  ) => (next: D) => D;

  declare export type StoreCreator<S, A, D = DispatchAPI<A>> = {
    (reducer: Reducer<S, A>, enhancer?: StoreEnhancer<S, A, D>): Store<S, A, D>,
    (
      reducer: Reducer<S, A>,
      preloadedState: S,
      enhancer?: StoreEnhancer<S, A, D>
    ): Store<S, A, D>,
    ...
  };

  declare export type StoreEnhancer<S, A, D = DispatchAPI<A>> = (
    next: StoreCreator<S, A, D>
  ) => StoreCreator<S, A, D>;

  declare export function createStore<S, A, D>(
    reducer: Reducer<S, A>,
    enhancer?: StoreEnhancer<S, A, D>
  ): Store<S, A, D>;
  declare export function createStore<S, A, D>(
    reducer: Reducer<S, A>,
    preloadedState?: S,
    enhancer?: StoreEnhancer<S, A, D>
  ): Store<S, A, D>;

  declare export function legacy_createStore<S, A, D>(
    reducer: Reducer<S, A>,
    enhancer?: StoreEnhancer<S, A, D>
  ): Store<S, A, D>;
  declare export function legacy_createStore<S, A, D>(
    reducer: Reducer<S, A>,
    preloadedState?: S,
    enhancer?: StoreEnhancer<S, A, D>
  ): Store<S, A, D>;

  declare export function applyMiddleware<S, A, D>(
    ...middlewares: Array<Middleware<S, A, D>>
  ): StoreEnhancer<S, A, D>;

  declare export type ActionCreator<A, B> = (...args: Array<B>) => A;
  declare export type ActionCreators<K, A> = { [key: K]: ActionCreator<A, any>, ... };

  declare export function bindActionCreators<
    A,
    C extends ActionCreator<A, any>,
    D extends DispatchAPI<A>
  >(
    actionCreator: C,
    dispatch: D
  ): C;
  declare export function bindActionCreators<
    A,
    K,
    C extends ActionCreators<K, A>,
    D extends DispatchAPI<A>
  >(
    actionCreators: C,
    dispatch: D
  ): C;

  declare export function combineReducers<RootState extends {...}, A>(
    reducers: { readonly [K in keyof RootState]: Reducer<RootState[K], A> },
  ): Reducer<RootState, A>;

  // `$Compose` isn't available in Flow anymore. With more than six functions,
  // only the type that the composed function returns is known.
  declare export function compose(): <R>(value: R) => R;
  declare export function compose<F extends (...args: any) => unknown>(f1: F): F;
  declare export function compose<Args extends ReadonlyArray<unknown>, A, R>(
    f1: (a: A) => R,
    f2: (...args: Args) => A
  ): (...args: Args) => R;
  declare export function compose<Args extends ReadonlyArray<unknown>, A, B, R>(
    f1: (b: B) => R,
    f2: (a: A) => B,
    f3: (...args: Args) => A
  ): (...args: Args) => R;
  declare export function compose<Args extends ReadonlyArray<unknown>, A, B, C, R>(
    f1: (c: C) => R,
    f2: (b: B) => C,
    f3: (a: A) => B,
    f4: (...args: Args) => A
  ): (...args: Args) => R;
  declare export function compose<Args extends ReadonlyArray<unknown>, A, B, C, D, R>(
    f1: (d: D) => R,
    f2: (c: C) => D,
    f3: (b: B) => C,
    f4: (a: A) => B,
    f5: (...args: Args) => A
  ): (...args: Args) => R;
  declare export function compose<Args extends ReadonlyArray<unknown>, A, B, C, D, E, R>(
    f1: (e: E) => R,
    f2: (d: D) => E,
    f3: (c: C) => D,
    f4: (b: B) => C,
    f5: (a: A) => B,
    f6: (...args: Args) => A
  ): (...args: Args) => R;
  declare export function compose<R>(
    f1: (a: any) => R,
    f2: (a: any) => unknown,
    f3: (a: any) => unknown,
    f4: (a: any) => unknown,
    f5: (a: any) => unknown,
    f6: (a: any) => unknown,
    f7: (...args: any) => unknown,
    ...funcs: Array<(...args: any) => unknown>
  ): (...args: any) => R;
}
