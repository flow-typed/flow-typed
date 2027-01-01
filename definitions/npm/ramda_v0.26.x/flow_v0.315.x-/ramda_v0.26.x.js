/* eslint-disable no-unused-vars, no-redeclare */

type $npm$ramda$Transformer<A, B> = {
  "@@transducer/step": <I, R>(r: A, a: any) => R,
  "@@transducer/init": () => A,
  "@@transducer/result": (result: any) => B,
  ...
};

declare type $npm$ramda$Placeholder = { "@@functional/placeholder": true, ... };

declare opaque type $npm$ramda$Reduced<T>;

declare module ramda {
  declare type FunctorObj<A> = { map: (<B>(x: (x: A) => B) => FunctorObj<B>), ... }
  declare type FunctorFantasyLand<A> = { 'fantasy-land/map': (<B>(x: (x: A) => B) => FunctorFantasyLand<B>), ... }
  declare type UnaryFn<A, R> = (a: A) => R;
  declare type UnaryPromiseFn<A, R> = UnaryFn<A, Promise<R>>;
  declare type BinaryFn<A, B, R> = ((a: A, b: B) => R) &
    ((a: A) => (b: B) => R);
  declare type UnarySameTypeFn<T> = UnaryFn<T, T>;
  declare type BinarySameTypeFn<T> = BinaryFn<T, T, T>;
  declare type NestedObject<T> = { [k: string]: T | NestedObject<T>, ... };
  declare type UnaryPredicateFn<T> = (x: T) => boolean;
  declare type MapUnaryPredicateFn = <V>(x: V) => (x: V) => boolean;
  declare type BinaryPredicateFn<T> = (x: T, y: T) => boolean;
  declare type BinaryPredicateFn2<T, S> = (x: T, y: S) => boolean;

  declare interface ObjPredicate {
    (value: unknown, key: string): boolean;
  }

  declare type __CurriedFunction1<A, R, AA extends A> = (...r: [AA]) => R;
  declare type CurriedFunction1<A, R> = __CurriedFunction1<A, R, A>;

  // When one of these is passed to another function, Flow before 0.349 uses the
  // first matching signature and later versions the last. The call with all the
  // arguments is listed at both ends so that it is the one that gets used.
  declare type __CurriedFunction2<A, B, R, AA extends A, BB extends B> = (
    ((...r: [AA, BB]) => R) &
    ((...r: [AA]) => CurriedFunction1<BB, R>) &
    ((...r: [$npm$ramda$Placeholder, BB]) => CurriedFunction1<AA, R>) &
    ((...r: [AA, BB]) => R)
  );
  declare type CurriedFunction2<A, B, R> = __CurriedFunction2<A, B, R, A, B>;

  declare type __CurriedFunction3<A, B, C, R, AA extends A, BB extends B, CC extends C> = (
    ((...r: [AA, BB, CC]) => R) &
    ((...r: [AA]) => CurriedFunction2<BB, CC, R>) &
    ((...r: [$npm$ramda$Placeholder, BB]) => CurriedFunction2<AA, CC, R>) &
    ((...r: [AA, BB]) => CurriedFunction1<CC, R>) &
    ((...r: [$npm$ramda$Placeholder, BB, CC]) => CurriedFunction1<AA, R>) &
    ((...r: [AA, $npm$ramda$Placeholder, CC]) => CurriedFunction1<BB, R>) &
    ((...r: [AA, BB, CC]) => R)
  );
  declare type CurriedFunction3<A, B, C, R> = __CurriedFunction3<A, B, C, R, A, B, C>;

  declare type __CurriedFunction4<
    A,
    B,
    C,
    D,
    R,
    AA extends A,
    BB extends B,
    CC extends C,
    DD extends D
  > = ((...r: [AA, BB, CC, DD]) => R) &
    ((...r: [AA]) => CurriedFunction3<BB, CC, DD, R>) &
    ((...r: [$npm$ramda$Placeholder, BB]) => CurriedFunction3<AA, CC, DD, R>) &
    ((...r: [AA, BB]) => CurriedFunction2<CC, DD, R>) &
    ((...r: [$npm$ramda$Placeholder, BB, CC]) => CurriedFunction2<AA, DD, R>) &
    ((...r: [AA, $npm$ramda$Placeholder, CC]) => CurriedFunction2<BB, DD, R>) &
    ((...r: [AA, BB, CC]) => CurriedFunction1<DD, R>) &
    ((...r: [$npm$ramda$Placeholder, BB, CC, DD]) => CurriedFunction1<AA, R>) &
    ((...r: [AA, $npm$ramda$Placeholder, CC, DD]) => CurriedFunction1<BB, R>) &
    ((...r: [AA, BB, $npm$ramda$Placeholder, DD]) => CurriedFunction1<CC, R>) &
    ((...r: [AA, BB, CC, DD]) => R);
  declare type CurriedFunction4<A, B, C, D, R> = __CurriedFunction4<A, B, C, D, R, A, B, C, D>;

  declare type __CurriedFunction5<
    A,
    B,
    C,
    D,
    E,
    R,
    AA extends A,
    BB extends B,
    CC extends C,
    DD extends D,
    EE extends E
  > = ((...r: [AA, BB, CC, DD, EE]) => R) &
    ((...r: [AA]) => CurriedFunction4<BB, CC, DD, EE, R>) &
    ((...r: [$npm$ramda$Placeholder, BB]) => CurriedFunction4<AA, CC, DD, EE, R>) &
    ((...r: [AA, BB]) => CurriedFunction3<CC, DD, EE, R>) &
    ((...r: [$npm$ramda$Placeholder, BB, CC]) => CurriedFunction3<AA, DD, EE, R>) &
    ((...r: [AA, $npm$ramda$Placeholder, CC]) => CurriedFunction3<BB, DD, EE, R>) &
    ((...r: [AA, BB, CC]) => CurriedFunction2<DD, EE, R>) &
    ((...r: [$npm$ramda$Placeholder, BB, CC, DD]) => CurriedFunction2<AA, EE, R>) &
    ((...r: [AA, $npm$ramda$Placeholder, CC, DD]) => CurriedFunction2<BB, EE, R>) &
    ((...r: [AA, BB, $npm$ramda$Placeholder, DD]) => CurriedFunction2<CC, EE, R>) &
    ((...r: [AA, BB, CC, DD]) => CurriedFunction1<EE, R>) &
    ((...r: [$npm$ramda$Placeholder, BB, CC, DD, EE]) => CurriedFunction1<AA, R>) &
    ((...r: [AA, $npm$ramda$Placeholder, CC, DD, EE]) => CurriedFunction1<BB, R>) &
    ((...r: [AA, BB, $npm$ramda$Placeholder, DD, EE]) => CurriedFunction1<CC, R>) &
    ((...r: [AA, BB, CC, $npm$ramda$Placeholder, EE]) => CurriedFunction1<DD, R>) &
    ((...r: [AA, BB, CC, DD, EE]) => R);
  declare type CurriedFunction5<A, B, C, D, E, R> = __CurriedFunction5<A, B, C, D, E, R, A, B, C, D, E>;

  declare type __CurriedFunction6<
    A,
    B,
    C,
    D,
    E,
    F,
    R,
    AA extends A,
    BB extends B,
    CC extends C,
    DD extends D,
    EE extends E,
    FF extends F
  > = ((...r: [AA, BB, CC, DD, EE, FF]) => R) &
    ((...r: [AA]) => CurriedFunction5<BB, CC, DD, EE, FF, R>) &
    ((...r: [$npm$ramda$Placeholder, BB]) => CurriedFunction5<AA, CC, DD, EE, FF, R>) &
    ((...r: [AA, BB]) => CurriedFunction4<CC, DD, EE, FF, R>) &
    ((...r: [$npm$ramda$Placeholder, BB, CC]) => CurriedFunction4<AA, DD, EE, FF, R>) &
    ((...r: [AA, $npm$ramda$Placeholder, CC]) => CurriedFunction4<BB, DD, EE, FF, R>) &
    ((...r: [AA, BB, CC]) => CurriedFunction3<DD, EE, FF, R>) &
    ((...r: [$npm$ramda$Placeholder, BB, CC, DD]) => CurriedFunction3<AA, EE, FF, R>) &
    ((...r: [AA, $npm$ramda$Placeholder, CC, DD]) => CurriedFunction3<BB, EE, FF, R>) &
    ((...r: [AA, BB, $npm$ramda$Placeholder, DD]) => CurriedFunction3<CC, EE, FF, R>) &
    ((...r: [AA, BB, CC, DD]) => CurriedFunction2<EE, FF, R>) &
    ((...r: [$npm$ramda$Placeholder, BB, CC, DD, EE]) => CurriedFunction2<AA, FF, R>) &
    ((...r: [AA, $npm$ramda$Placeholder, CC, DD, EE]) => CurriedFunction2<BB, FF, R>) &
    ((...r: [AA, BB, $npm$ramda$Placeholder, DD, EE]) => CurriedFunction2<CC, FF, R>) &
    ((...r: [AA, BB, CC, $npm$ramda$Placeholder, EE]) => CurriedFunction2<DD, FF, R>) &
    ((...r: [AA, BB, CC, DD, EE]) => CurriedFunction1<FF, R>) &
    ((...r: [$npm$ramda$Placeholder, BB, CC, DD, EE, FF]) => CurriedFunction1<AA, R>) &
    ((...r: [AA, $npm$ramda$Placeholder, CC, DD, EE, FF]) => CurriedFunction1<BB, R>) &
    ((...r: [AA, BB, $npm$ramda$Placeholder, DD, EE, FF]) => CurriedFunction1<CC, R>) &
    ((...r: [AA, BB, CC, $npm$ramda$Placeholder, EE, FF]) => CurriedFunction1<DD, R>) &
    ((...r: [AA, BB, CC, DD, $npm$ramda$Placeholder, FF]) => CurriedFunction1<EE, R>) &
    ((...r: [AA, BB, CC, DD, EE, FF]) => R);
  declare type CurriedFunction6<A, B, C, D, E, F, R> = __CurriedFunction6<A, B, C, D, E, F, R, A, B, C, D, E, F>;

  declare type Curry = (<A, R>(x: (...r: [A]) => R) => CurriedFunction1<A, R>) &
    (<A, B, R>(x: (...r: [A, B]) => R) => CurriedFunction2<A, B, R>) &
    (<A, B, C, R>(x: (...r: [A, B, C]) => R) => CurriedFunction3<A, B, C, R>) &
    (<A, B, C, D, R>(
      x: (...r: [A, B, C, D]) => R
    ) => CurriedFunction4<A, B, C, D, R>) &
    (<A, B, C, D, E, R>(
      x: (...r: [A, B, C, D, E]) => R
    ) => CurriedFunction5<A, B, C, D, E, R>) &
    (<A, B, C, D, E, F, R>(
      x: (...r: [A, B, C, D, E, F]) => R
    ) => CurriedFunction6<A, B, C, D, E, F, R>);

  declare type PartialFn = (<A, R>(a: (...r: [A]) => R, args: [A]) => () => R) &
    (<A, B, R>(a: (...r: [A, B]) => R, args: [A]) => (x: B) => R) &
    (<A, B, R>(a: (...r: [A, B]) => R, args: [A, B]) => () => R) &
    (<A, B, C, R>(a: (...r: [A, B, C]) => R, args: [A]) => (a: B, b: C) => R) &
    (<A, B, C, R>(a: (...r: [A, B, C]) => R, args: [A, B]) => (x: C) => R) &
    (<A, B, C, R>(a: (...r: [A, B, C]) => R, args: [A, B, C]) => () => R) &
    (<A, B, C, D, R>(a: (...r: [A, B, C, D]) => R, args: [A]) => (a: B, b: C, c: D) => R) &
    (<A, B, C, D, R>(a: (...r: [A, B, C, D]) => R, args: [A, B]) => (a: C, b: D) => R) &
    (<A, B, C, D, R>(a: (...r: [A, B, C, D]) => R, args: [A, B, C]) => (x: D) => R) &
    (<A, B, C, D, R>(
      a: (...r: [A, B, C, D]) => R,
      args: [A, B, C, D]
    ) => () => R) &
    (<A, B, C, D, E, R>(
      a: (...r: [A, B, C, D, E]) => R,
      args: [A]
    ) => (a: B, b: C, c: D, d: E) => R) &
    (<A, B, C, D, E, R>(
      a: (...r: [A, B, C, D, E]) => R,
      args: [A, B]
    ) => (a: C, b: D, c: E) => R) &
    (<A, B, C, D, E, R>(
      a: (...r: [A, B, C, D, E]) => R,
      args: [A, B, C]
    ) => (a: D, b: E) => R) &
    (<A, B, C, D, E, R>(
      a: (...r: [A, B, C, D, E]) => R,
      args: [A, B, C, D]
    ) => (x: E) => R) &
    (<A, B, C, D, E, R>(
      a: (...r: [A, B, C, D, E]) => R,
      args: [A, B, C, D, E]
    ) => () => R) &
    (<A, B, C, D, E, F, R>(
      a: (...r: [A, B, C, D, E, F]) => R,
      args: [A]
    ) => (a: B, b: C, c: D, d: E, e: F) => R) &
    (<A, B, C, D, E, F, R>(
      a: (...r: [A, B, C, D, E, F]) => R,
      args: [A, B]
    ) => (a: C, b: D, c: E, d: F) => R) &
    (<A, B, C, D, E, F, R>(
      a: (...r: [A, B, C, D, E, F]) => R,
      args: [A, B, C]
    ) => (a: D, b: E, c: F) => R) &
    (<A, B, C, D, E, F, R>(
      a: (...r: [A, B, C, D, E, F]) => R,
      args: [A, B, C, D]
    ) => (a: E, b: F) => R) &
    (<A, B, C, D, E, F, R>(
      a: (...r: [A, B, C, D, E, F]) => R,
      args: [A, B, C, D, E]
    ) => (x: F) => R) &
    (<A, B, C, D, E, F, R>(
      a: (...r: [A, B, C, D, E, F]) => R,
      args: [A, B, C, D, E, F]
    ) => () => R) &
    (<A, B, C, D, E, F, G, R>(
      a: (...r: [A, B, C, D, E, F, G]) => R,
      args: [A]
    ) => (a: B, b: C, c: D, d: E, e: F, f: G) => R) &
    (<A, B, C, D, E, F, G, R>(
      a: (...r: [A, B, C, D, E, F, G]) => R,
      args: [A, B]
    ) => (a: C, b: D, c: E, d: F, e: G) => R) &
    (<A, B, C, D, E, F, G, R>(
      a: (...r: [A, B, C, D, E, F, G]) => R,
      args: [A, B, C]
    ) => (a: D, b: E, c: F, d: G) => R) &
    (<A, B, C, D, E, F, G, R>(
      a: (...r: [A, B, C, D, E, F, G]) => R,
      args: [A, B, C, D]
    ) => (a: E, b: F, c: G) => R) &
    (<A, B, C, D, E, F, G, R>(
      a: (...r: [A, B, C, D, E, F, G]) => R,
      args: [A, B, C, D, E]
    ) => (a: F, b: G) => R) &
    (<A, B, C, D, E, F, G, R>(
      a: (...r: [A, B, C, D, E, F, G]) => R,
      args: [A, B, C, D, E, F]
    ) => (x: G) => R) &
    (<A, B, C, D, E, F, G, R>(
      a: (...r: [A, B, C, D, E, F, G]) => R,
      args: [A, B, C, D, E, F, G]
    ) => () => R) &
    (<A, B, C, D, E, F, G, H, R>(
      a: (...r: [A, B, C, D, E, F, G, H]) => R,
      args: [A]
    ) => (a: B, b: C, c: D, d: E, e: F, f: G, g: H) => R) &
    (<A, B, C, D, E, F, G, H, R>(
      a: (...r: [A, B, C, D, E, F, G, H]) => R,
      args: [A, B]
    ) => (a: C, b: D, c: E, d: F, e: G, f: H) => R) &
    (<A, B, C, D, E, F, G, H, R>(
      a: (...r: [A, B, C, D, E, F, G, H]) => R,
      args: [A, B, C]
    ) => (a: D, b: E, c: F, d: G, e: H) => R) &
    (<A, B, C, D, E, F, G, H, R>(
      a: (...r: [A, B, C, D, E, F, G, H]) => R,
      args: [A, B, C, D]
    ) => (a: E, b: F, c: G, d: H) => R) &
    (<A, B, C, D, E, F, G, H, R>(
      a: (...r: [A, B, C, D, E, F, G, H]) => R,
      args: [A, B, C, D, E]
    ) => (a: F, b: G, c: H) => R) &
    (<A, B, C, D, E, F, G, H, R>(
      a: (...r: [A, B, C, D, E, F, G, H]) => R,
      args: [A, B, C, D, E, F]
    ) => (a: G, b: H) => R) &
    (<A, B, C, D, E, F, G, H, R>(
      a: (...r: [A, B, C, D, E, F, G, H]) => R,
      args: [A, B, C, D, E, F, G]
    ) => (x: H) => R) &
    (<A, B, C, D, E, F, G, H, R>(
      a: (...r: [A, B, C, D, E, F, G, H]) => R,
      args: [A, B, C, D, E, F, G, H]
    ) => () => R) &
    (<A, B, C, D, E, F, G, H, I, R>(
      a: (...r: [A, B, C, D, E, F, G, H, I]) => R,
      args: [A]
    ) => (a: B, b: C, c: D, d: E, e: F, f: G, g: H, h: I) => R) &
    (<A, B, C, D, E, F, G, H, I, R>(
      a: (...r: [A, B, C, D, E, F, G, H, I]) => R,
      args: [A, B]
    ) => (a: C, b: D, c: E, d: F, e: G, f: H, g: I) => R) &
    (<A, B, C, D, E, F, G, H, I, R>(
      a: (...r: [A, B, C, D, E, F, G, H, I]) => R,
      args: [A, B, C]
    ) => (a: D, b: E, c: F, d: G, e: H, f: I) => R) &
    (<A, B, C, D, E, F, G, H, I, R>(
      a: (...r: [A, B, C, D, E, F, G, H, I]) => R,
      args: [A, B, C, D]
    ) => (a: E, b: F, c: G, d: H, e: I) => R) &
    (<A, B, C, D, E, F, G, H, I, R>(
      a: (...r: [A, B, C, D, E, F, G, H, I]) => R,
      args: [A, B, C, D, E]
    ) => (a: F, b: G, c: H, d: I) => R) &
    (<A, B, C, D, E, F, G, H, I, R>(
      a: (...r: [A, B, C, D, E, F, G, H, I]) => R,
      args: [A, B, C, D, E, F]
    ) => (a: G, b: H, c: I) => R) &
    (<A, B, C, D, E, F, G, H, I, R>(
      a: (...r: [A, B, C, D, E, F, G, H, I]) => R,
      args: [A, B, C, D, E, F, G]
    ) => (a: H, b: I) => R) &
    (<A, B, C, D, E, F, G, H, I, R>(
      a: (...r: [A, B, C, D, E, F, G, H, I]) => R,
      args: [A, B, C, D, E, F, G, H]
    ) => (x: I) => R) &
    (<A, B, C, D, E, F, G, H, I, R>(
      a: (...r: [A, B, C, D, E, F, G, H, I]) => R,
      args: [A, B, C, D, E, F, G, H, I]
    ) => () => R);

  declare var pipe: {
    <Args, Return, B, C, D, E, F>(
      ab: (...a: Args) => B,
      bc: UnaryFn<B, C>,
      cd: UnaryFn<C, D>,
      de: UnaryFn<D, E>,
      ef: UnaryFn<E, F>,
      fg: UnaryFn<F, Return>,
    ): (...a: Args) => Return,
    <Args, Return, B, C, D, E,>(
      ab: (...a: Args) => B,
      bc: UnaryFn<B, C>,
      cd: UnaryFn<C, D>,
      de: UnaryFn<D, E>,
      ef: UnaryFn<E, Return>,
    ): (...a: Args) => Return,
    <Args, Return, B, C, D,>(
      ab: (...a: Args) => B,
      bc: UnaryFn<B, C>,
      cd: UnaryFn<C, D>,
      de: UnaryFn<D, Return>,
    ): (...a: Args) => Return,
    <Args, Return, B, C,>(
      ab: (...a: Args) => B,
      bc: UnaryFn<B, C>,
      cd: UnaryFn<C, Return>,
    ): (...a: Args) => Return,
    <Args, Return, B,>(
      ab: (...a: Args) => B,
      bc: UnaryFn<B, Return>,
    ): (...a: Args) => Return,
    <A, B>(ab: UnaryFn<A, B>): UnaryFn<A, B>,
    ...
  };

  declare type Pipe = typeof pipe;

  declare type PipeP = (<A, B, C, D, E, F, G>(
    ab: UnaryPromiseFn<A, B>,
    bc: UnaryPromiseFn<B, C>,
    cd: UnaryPromiseFn<C, D>,
    de: UnaryPromiseFn<D, E>,
    ef: UnaryPromiseFn<E, F>,
    fg: UnaryPromiseFn<F, G>,
  ) => UnaryPromiseFn<A, G>) &
    (<A, B, C, D, E, F>(
      ab: UnaryPromiseFn<A, B>,
      bc: UnaryPromiseFn<B, C>,
      cd: UnaryPromiseFn<C, D>,
      de: UnaryPromiseFn<D, E>,
      ef: UnaryPromiseFn<E, F>,
    ) => UnaryPromiseFn<A, F>) &
    (<A, B, C, D, E>(
      ab: UnaryPromiseFn<A, B>,
      bc: UnaryPromiseFn<B, C>,
      cd: UnaryPromiseFn<C, D>,
      de: UnaryPromiseFn<D, E>,
    ) => UnaryPromiseFn<A, E>) &
    (<A, B, C, D>(
      ab: UnaryPromiseFn<A, B>,
      bc: UnaryPromiseFn<B, C>,
      cd: UnaryPromiseFn<C, D>,
    ) => UnaryPromiseFn<A, D>) &
    (<A, B, C>(
      ab: UnaryPromiseFn<A, B>,
      bc: UnaryPromiseFn<B, C>,
    ) => UnaryPromiseFn<A, C>) &
    (<A, B>(
      ab: UnaryPromiseFn<A, B>,
    ) => UnaryPromiseFn<A, B>);

  declare type Compose = (<A, B, C, D, E, F, G, H, I, J, K>(
    jk: UnaryFn<J, K>,
    ij: UnaryFn<I, J>,
    hi: UnaryFn<H, I>,
    gh: UnaryFn<G, H>,
    fg: UnaryFn<F, G>,
    ef: UnaryFn<E, F>,
    de: UnaryFn<D, E>,
    cd: UnaryFn<C, D>,
    bc: UnaryFn<B, C>,
    ab: UnaryFn<A, B>
  ) => UnaryFn<A, K>) &
    (<A, B, C, D, E, F, G, H, I, J>(
      ij: UnaryFn<I, J>,
      hi: UnaryFn<H, I>,
      gh: UnaryFn<G, H>,
      fg: UnaryFn<F, G>,
      ef: UnaryFn<E, F>,
      de: UnaryFn<D, E>,
      cd: UnaryFn<C, D>,
      bc: UnaryFn<B, C>,
      ab: UnaryFn<A, B>
    ) => UnaryFn<A, J>) &
    (<A, B, C, D, E, F, G, H, I>(
      hi: UnaryFn<H, I>,
      gh: UnaryFn<G, H>,
      fg: UnaryFn<F, G>,
      ef: UnaryFn<E, F>,
      de: UnaryFn<D, E>,
      cd: UnaryFn<C, D>,
      bc: UnaryFn<B, C>,
      ab: UnaryFn<A, B>
    ) => UnaryFn<A, I>) &
    (<A, B, C, D, E, F, G, H>(
      gh: UnaryFn<G, H>,
      fg: UnaryFn<F, G>,
      ef: UnaryFn<E, F>,
      de: UnaryFn<D, E>,
      cd: UnaryFn<C, D>,
      bc: UnaryFn<B, C>,
      ab: UnaryFn<A, B>
    ) => UnaryFn<A, H>) &
    (<A, B, C, D, E, F, G>(
      fg: UnaryFn<F, G>,
      ef: UnaryFn<E, F>,
      de: UnaryFn<D, E>,
      cd: UnaryFn<C, D>,
      bc: UnaryFn<B, C>,
      ab: UnaryFn<A, B>
    ) => UnaryFn<A, G>) &
    (<A, B, C, D, E, F>(
      ef: UnaryFn<E, F>,
      de: UnaryFn<D, E>,
      cd: UnaryFn<C, D>,
      bc: UnaryFn<B, C>,
      ab: UnaryFn<A, B>,
    ) => UnaryFn<A, F>) &
    (<A, B, C, D, E>(
      de: UnaryFn<D, E>,
      cd: UnaryFn<C, D>,
      bc: UnaryFn<B, C>,
      ab: UnaryFn<A, B>,
    ) => UnaryFn<A, E>) &
    (<A, B, C, D>(
      cd: UnaryFn<C, D>,
      bc: UnaryFn<B, C>,
      ab: UnaryFn<A, B>,
    ) => UnaryFn<A, D>) &
    (<A, B, C>(
      bc: UnaryFn<B, C>,
      ab: UnaryFn<A, B>,
    ) => UnaryFn<A, C>) &
    (<A, B>(ab: UnaryFn<A, B>) => UnaryFn<A, B>);

  // This kind of filter allows us to do type refinement on the result, but we
  // still need Filter so that non-refining predicates still pass a type check.
  declare type RefineFilter =
    & (<V, R extends V>(fn: (x: V) => implies x is R, xs: ReadonlyArray<V>) => Array<R>)
    & (<V, R extends V>(fn: (x: V) => implies x is R) => (xs: ReadonlyArray<V>) => Array<R>);

  declare type Filter =
    & (<V, T extends ReadonlyArray<V> | { readonly [key: string]: V, ... }>(fn: UnaryPredicateFn<V>, xs: T) => T)
    & (<V>(fn: UnaryPredicateFn<V>) => <T extends ReadonlyArray<V> | { readonly [key: string]: V, ... }>(xs: T) => T);

  declare interface Monad<A> {
    chain<B>(f: (x: A) => Monad<B>): Monad<B>;
  }

  declare class Semigroup<T> {}

  declare class Chain {
    chain<T, V extends Monad<T> | ReadonlyArray<T>>(fn: (a: T) => V, x: V): V;
    chain<T, V extends Monad<T> | ReadonlyArray<T>>(fn: (a: T) => V): (x: V) => V;
  }

  declare class GenericContructor<T> {
    constructor(x: T): GenericContructor<T>;
  }

  declare class GenericContructorMulti<T> {
    constructor(...args: Array<T>): GenericContructor<T>;
  }

  /**
   * DONE:
   * Function*
   * List*
   * Logic
   * Math
   * Object*
   * Relation
   * String
   * Type
   */

  declare var compose: Compose;
  declare var pipeK: PipeK;
  declare var pipeP: PipeP;
  declare function then<A, R>(onSuccess: UnaryFn<A, R> | UnaryPromiseFn<A, R>): CurriedFunction1<Promise<A>, Promise<R>>
  declare function then<A, R>(onSuccess: UnaryFn<A, R> | UnaryPromiseFn<A, R>, p: Promise<A>): Promise<R>;
  declare var curry: Curry;
  declare function curryN<A, R>(
    length: number,
    fn: (...args: Array<A>) => R
  ): (...args: any) => any;

  // *Math
  declare var add: CurriedFunction2<number, number, number>;
  declare var inc: UnaryFn<number, number>;
  declare var dec: UnaryFn<number, number>;
  declare var mean: UnaryFn<Array<number>, number>;
  declare var divide: CurriedFunction2<number, number, number>;
  declare var mathMod: CurriedFunction2<number, number, number>;
  declare var median: UnaryFn<Array<number>, number>;
  declare var modulo: CurriedFunction2<number, number, number>;
  declare var multiply: CurriedFunction2<number, number, number>;
  declare var negate: UnaryFn<number, number>;
  declare var product: UnaryFn<Array<number>, number>;
  declare var subtract:
    & CurriedFunction2<number, number, number>
    & CurriedFunction2<Date, Date, number>
    & CurriedFunction2<Date, number, number>
    & CurriedFunction2<number, Date, number>;
  declare var sum: UnaryFn<Array<number>, number>;

  // Filter
  // To refine with filter, be sure to import the RefineFilter type, and cast
  // filter to a RefineFilter.
  // ex:
  // import { type RefineFilter, filter } from 'ramda'
  // const notNull = (x: number | null): x is number => x != null
  // const ns: Array<number> = (filter as RefineFilter)(notNull, [1, 2, null])
  declare var filter: RefineFilter & Filter;
  // reject doesn't get RefineFilter since it performs the opposite work of
  // filter, and we don't have a kind of $NotPred type.
  declare var reject: Filter;

  // *String
  declare var match: CurriedFunction2<RegExp, string, Array<string | void>>;
  declare type ReplacementFn = (substring: string, ...args: Array<string>) => string;
  declare function replace(pattern: RegExp | string): CurriedFunction2<string | ReplacementFn, string, string>;
  declare function replace(pattern: RegExp | string, replacement: string | ReplacementFn): (str: string) => string;
  declare function replace(pattern: RegExp | string, replacement: string | ReplacementFn, str: string): string;
  declare var split: CurriedFunction2<RegExp | string, string, Array<string>>;
  declare var test: CurriedFunction2<RegExp, string, boolean>;

  declare function startsWith<A>(prefix: ReadonlyArray<A>): (x: ReadonlyArray<A>) => boolean;
  declare function startsWith(prefix: string): (x: string) => boolean;
  declare function startsWith<A>(prefix: ReadonlyArray<A>, list: ReadonlyArray<A>): boolean;
  declare function startsWith(prefix: string, list: string): boolean;

  declare function endsWith<A>(prefix: ReadonlyArray<A>): (x: ReadonlyArray<A>) => boolean;
  declare function endsWith(prefix: string): (x: string) => boolean;
  declare function endsWith<A>(prefix: ReadonlyArray<A>, list: ReadonlyArray<A>): boolean;
  declare function endsWith(prefix: string, list: string): boolean;

  declare function toLower(a: string): string;
  declare function toString(x: unknown): string;
  declare function toUpper(a: string): string;
  declare function trim(a: string): string;

  // *Type

  declare function is<T>(t: T): (x: unknown) => boolean;
  declare function is<T>(t: T, v: unknown): boolean;
  declare function propIs(type: unknown, name: string): (obj: interface {}) => boolean;
  declare function propIs(type: unknown): ((name: string) => (obj: interface {}) => boolean) & (<O>(name: keyof O, obj: O) => boolean);
  declare function propIs<O>(type: unknown, name: keyof O, obj: O): boolean;
  declare function type(x: unknown): string;

  declare function isNil(x: unknown): x is null | void;

  // *List
  declare function adjust(index: number): (<T>(fn: (a: T) => T) => (src: ReadonlyArray<T>) => Array<T>) &
    (<T>(fn: (a: T) => T, src: ReadonlyArray<T>) => Array<T>);
  declare function adjust<T>(index: number, fn: (a: T) => T): CurriedFunction1<ReadonlyArray<T>, Array<T>>;
  declare function adjust<T>(index: number, fn: (a: T) => T, src: ReadonlyArray<T>): Array<T>;

  declare function all<T>(fn: UnaryPredicateFn<T>): (xs: ReadonlyArray<T>) => boolean;
  declare function all<T>(fn: UnaryPredicateFn<T>, xs: ReadonlyArray<T>): boolean;

  declare function any<T>(fn: UnaryPredicateFn<T>): CurriedFunction1<ReadonlyArray<T>, boolean>;
  declare function any<T>(fn: UnaryPredicateFn<T>, xs: ReadonlyArray<T>): boolean;

  declare function aperture(n: number): <T>(xs: ReadonlyArray<T>) => Array<Array<T>>;
  declare function aperture<T>(n: number, xs: ReadonlyArray<T>): Array<Array<T>>;

  declare function append<A, E>(a: A, b: ReadonlyArray<E>): Array<E|A>;
  declare function append<A>(x: A): <E>(xs: ReadonlyArray<E>) => Array<E|A>;

  declare function prepend<E>(x: E, xs: ReadonlyArray<E>): Array<E>;
  declare function prepend<E>(x: E): (xs: ReadonlyArray<E>) => Array<E>;

  declare function chain<A, B>(f: (x: A) => B[], xs: ReadonlyArray<A>): B[]
  declare function chain<A, B>(f: (x: A) => B[]): (xs: ReadonlyArray<A>) => B[]

  // Additional chain functionality documented at https://ramdajs.com/docs/#chain:
  //
  // Dispatches to the chain method of the second argument, if present, according to the FantasyLand Chain spec (https://github.com/fantasyland/fantasy-land#chain).
  //
  // If second argument is a function, chain(f, g)(x) is equivalent to f(g(x), x).
  //
  // Acts as a transducer if a transformer is given in list position.
  declare function chain<A, B, R>(f: (x: A, y: B) => R, g: (y: B) => A):(y: B) => R;

  declare function concat<A, B>(x: ReadonlyArray<A>, y: ReadonlyArray<B>): Array<A | B>;
  declare function concat<A>(x: ReadonlyArray<A>): <B>(y: ReadonlyArray<B>) => Array<A | B>;

  declare function concat(x: string, y: string): string;
  declare function concat(x: string): CurriedFunction1<string, string>;

  declare type Includes =
    & ((a: string, b: string) => boolean)
    & ((x: string) => (((x: string) => boolean)))
    & (<A>(a: A) => (b: ReadonlyArray<A>) => boolean)
    & (<A>(a: A, b: ReadonlyArray<A>) => boolean)

  // Contains is deprecated, and is a synonym for includes.
  declare var contains: Includes;
  declare var includes: Includes;

  declare function drop(n: number): (xs: string) => string;
  declare function drop(n: number, xs: string): string;
  declare function drop<V, T extends ReadonlyArray<V>>(n: number): (xs: T) => V[];
  declare function drop<V, T extends ReadonlyArray<V>>(n: number, xs: T): V[];

  declare function dropLast(n: number): (xs: string) => string;
  declare function dropLast(n: number, xs: string): string;
  declare function dropLast<V, T extends ReadonlyArray<V>>(n: number): (xs: T) => V[];
  declare function dropLast<V, T extends ReadonlyArray<V>>(n: number, xs: T): V[];

  declare function dropLastWhile(fn: UnaryPredicateFn<string>): (xs: string) => string;
  declare function dropLastWhile(fn: UnaryPredicateFn<string>, xs: string): string;
  declare function dropLastWhile<V, T extends ReadonlyArray<V>>(fn: UnaryPredicateFn<V>): (xs: T) => V[];
  declare function dropLastWhile<V, T extends ReadonlyArray<V>>(fn: UnaryPredicateFn<V>, xs: T): V[];

  declare function dropWhile(fn: UnaryPredicateFn<string>): (xs: string) => string;
  declare function dropWhile(fn: UnaryPredicateFn<string>, xs: string): string;
  declare function dropWhile<V, T extends ReadonlyArray<V>>(fn: UnaryPredicateFn<V>): (xs: T) => V[];
  declare function dropWhile<V, T extends ReadonlyArray<V>>(fn: UnaryPredicateFn<V>, xs: T): V[];

  declare function dropRepeats<V>(xs: ReadonlyArray<V>): V[];

  declare function dropRepeatsWith<V>(fn: BinaryPredicateFn<V>): (xs: ReadonlyArray<V>) => V[];
  declare function dropRepeatsWith<V>(fn: BinaryPredicateFn<V>, xs: ReadonlyArray<V>): V[];

  declare function groupBy<T>(fn: (x: T) => string, xs: ReadonlyArray<T>): { [key: string]: Array<T>, ... };
  declare function groupBy<T>(fn: (x: T) => string): <U extends T>(xs: ReadonlyArray<U>) => { [key: string]: Array<U>, ... };

  declare function groupWith<V>(fn: BinaryPredicateFn<V>): (xs: ReadonlyArray<V>) => V[][];
  declare function groupWith<V>(fn: BinaryPredicateFn<V>, xs: ReadonlyArray<V>): V[][];
  declare function groupWith(fn: BinaryPredicateFn<string>): (xs: ReadonlyArray<string>) => string[];
  declare function groupWith(fn: BinaryPredicateFn<string>, xs: ReadonlyArray<string>): string[];

  declare function head<T, V extends ReadonlyArray<T>>(xs: V): V[0];
  declare function head(xs: string): string;

  declare function into<I, T, A extends ReadonlyArray<T>, R>(
    accum: R,
    xf: (a: A) => I,
    input: A
  ): R;
  declare function into<I, T, A extends ReadonlyArray<T>, R>(
    accum: $npm$ramda$Transformer<I, R>,
    xf: (a: A) => R,
    input: A
  ): R;

  declare function indexOf<E>(x: ?E, xs: ReadonlyArray<E>): number;
  declare function indexOf(x: unknown): (xs: ReadonlyArray<unknown>) => number;

  declare function indexBy<V>(fn: (x: V) => string): (xs: ReadonlyArray<V>) => { [key: string]: V, ... };
  declare function indexBy<V>(fn: (x: V) => string, xs: ReadonlyArray<V>): { [key: string]: V, ... };

  declare function insert<T>(index: number): (
    & ((elem: T) => (src: ReadonlyArray<T>) => Array<T>)
    & ((elem: T, src: ReadonlyArray<T>) => Array<T>)
  );
  declare function insert<T>(index: number, elem: T): (src: ReadonlyArray<T>) => Array<T>;
  declare function insert<T>(index: number, elem: T, src: ReadonlyArray<T>): Array<T>;

  declare function insertAll<T, S>(index: number): (
    & ((elem: ReadonlyArray<S>) => (src: ReadonlyArray<T>) => Array<S | T>)
    & ((elem: ReadonlyArray<S>, src: ReadonlyArray<T>) => Array<S | T>)
  );
  declare function insertAll<T, S>(index: number, elems: ReadonlyArray<S>): (src: ReadonlyArray<T>) => Array<S | T>;
  declare function insertAll<T, S>(index: number, elems: ReadonlyArray<S>, src: ReadonlyArray<T>): Array<S | T>;

  declare function join(x: string, xs: ReadonlyArray<string | number>): string;
  declare function join(x: string): (xs: ReadonlyArray<string | number>) => string;

  declare function last<T>(xs: ReadonlyArray<T>): ?T;
  declare function last(xs: string): string;

  declare function none<T>(fn: UnaryPredicateFn<T>, xs: ReadonlyArray<T>): boolean;
  declare function none<T>(fn: UnaryPredicateFn<T>): (xs: ReadonlyArray<T>) => boolean;

  declare function nth<V>(i: number, xs: ReadonlyArray<V>): ?V;
  declare function nth(i: number, xs: string): string;
  declare function nth(i: number): (
    & ((xs: string) => string)
    & (<V>(xs: ReadonlyArray<V>) => ?V)
  );

  declare type Find = (
    & (<V>(fn: UnaryPredicateFn<V>) => <T extends V>(xs: ReadonlyArray<T>) => ?T)
    & (<V>(fn: UnaryPredicateFn<V>, xs: ReadonlyArray<V>) => ?V)
  );

  declare var find: Find;

  declare function findLast<V>(fn: UnaryPredicateFn<V>): <T extends V>(xs: ReadonlyArray<T>) => ?T;
  declare function findLast<V>(fn: UnaryPredicateFn<V>, xs: ReadonlyArray<V>): ?V;

  declare function findIndex<V>(
    fn: UnaryPredicateFn<V>,
  ): (xs: ReadonlyArray<V> | { readonly [key: string]: V, ... }) => number;
  declare function findIndex<V>(
    fn: UnaryPredicateFn<V>,
    xs: ReadonlyArray<V> | { readonly [key: string]: V, ... }
  ): number;

  declare function findLastIndex<K, V>(fn: UnaryPredicateFn<V>): (xs: ReadonlyArray<V>) => number;
  declare function findLastIndex<K, V>(fn: UnaryPredicateFn<V>, xs: ReadonlyArray<V>): number;

  declare function forEach<T, V>(fn: (x: T) => unknown, xs: ReadonlyArray<T>): Array<T>;
  declare function forEach<T, V>(fn: (x: T) => unknown): (xs: ReadonlyArray<T>) => Array<T>;

  declare function forEachObjIndexed<O>(
    fn: (val: Values<O>, key: keyof O, o: O) => unknown,
    o: O
  ): O;
  declare function forEachObjIndexed<O>(
    fn: (val: Values<O>, key: keyof O, o: O) => unknown,
  ): (x: O) => O;

  declare function lastIndexOf<E>(x: E, xs: ReadonlyArray<E>): number;
  declare function lastIndexOf<E>(x: E): (xs: ReadonlyArray<E>) => number;

  declare var map: {
    <T, R>(fn: (x: T) => R, xs: ReadonlyArray<T>): Array<R>,
    <T, R>(fn: (x: T) => R, xs: { readonly [key: string]: T, ... }): { [key: string]: R, ... },
    // Dispatches to the map method of the second argument, if present.
    <T, R, SR>(fn: (x: T) => R, xs: interface { map(fn: (x: T) => R): SR }): SR,
    <T, R>(fn: (x: T) => R): (
      & ((xs: ReadonlyArray<T>) => Array<R>)
      & ((xs: { readonly [key: string]: T, ... }) => { [key: string]: R, ... })
      & (<SR>(xs: interface { map(fn: (x: T) => R): SR }) => SR)
    ),
    ...
  };

  declare type AccumIterator<A, B, R> = (acc: R, x: A) => [R, B];
  declare function mapAccum<A, B, R>(
    fn: AccumIterator<A, B, R>,
    acc: R,
    xs: ReadonlyArray<A>
  ): [R, Array<B>];
  declare function mapAccum<A, B, R>(
    fn: AccumIterator<A, B, R>,
  ): (acc: R, xs: ReadonlyArray<A>) => [R, Array<B>];

  declare function mapAccumRight<A, B, R>(
    fn: AccumIterator<A, B, R>,
    acc: R,
    xs: ReadonlyArray<A>
  ): [R, Array<B>];
  declare function mapAccumRight<A, B, R>(
    fn: AccumIterator<A, B, R>,
  ): (acc: R, xs: ReadonlyArray<A>) => [R, Array<B>];

  declare function intersperse<E>(x: E, xs: ReadonlyArray<E>): Array<E>;
  declare function intersperse<E>(
    x: E,
  ): (xs: ReadonlyArray<E>) => Array<E>;

  declare function pair<A, B>(a: A, b: B): [A, B];
  declare function pair<A, B>(a: A): (b: B) => [A, B];

  declare function partition<V>(fn: UnaryPredicateFn<V>, xs: ReadonlyArray<V>): [V[], V[]];
  declare function partition<V>(fn: UnaryPredicateFn<V>, xs: { readonly [key: string]: V, ... }): [{ [key: string]: V, ... }, { [key: string]: V, ... }];
  declare function partition<V>(fn: UnaryPredicateFn<V>): ((xs: ReadonlyArray<V>) => [V[], V[]]);
  declare function partition<V>(fn: UnaryPredicateFn<V>): ((xs: { readonly [key: string]: V, ... }) => [{ [key: string]: V, ... }, { [key: string]: V, ... }]);

  declare function pluck<V, K extends keyof V>(key: K, list: ReadonlyArray<V>): Array<V[K]>;
  declare function pluck<K extends string>(key: K): <V>(list: ReadonlyArray<V>) => Array<V[K]>;
  declare function pluck<T>(key: number, list: ReadonlyArray<ReadonlyArray<T>>): Array<T>;
  declare function pluck(key: number): <T>(list: ReadonlyArray<ReadonlyArray<T>>) => Array<T>;

  declare var range: CurriedFunction2<number, number, Array<number>>;

  declare function reduced<T>(x: T): $npm$ramda$Reduced<T>;

  declare function remove(
    from: number,
  ): ((to: number) => <T>(src: ReadonlyArray<T>) => Array<T>) &
    (<T>(to: number, src: ReadonlyArray<T>) => Array<T>);
  declare function remove(from: number, to: number): <T>(src: ReadonlyArray<T>) => Array<T>;
  declare function remove<T>(from: number, to: number, src: ReadonlyArray<T>): Array<T>;

  declare function repeat<T>(x: T, times: number): Array<T>;
  declare function repeat<T>(x: T): (times: number) => Array<T>;

  declare function slice(from: number): (
    & ((to: number) => (
        & (<V>(src: ReadonlyArray<V>) => V[])
        & ((src: string) => string)
    ))
    & (<V>(to: number, src: ReadonlyArray<V>) => V[])
    & ((to: number, src: string) => string)
  );
  declare function slice(from: number, to: number): (
    & (<V>(src: ReadonlyArray<V>) => V[])
    & ((src: string) => string)
  );
  declare function slice<V>(
    from: number,
    to: number,
    src: ReadonlyArray<V>,
  ): V[];
  declare function slice(
    from: number,
    to: number,
    src: string,
  ): string;

  declare function sort<V>(fn: (a: V, b: V) => number, xs: ReadonlyArray<V>): Array<V>;
  declare function sort<V>(fn: (a: V, b: V) => number): (xs: ReadonlyArray<V>) => Array<V>;

  declare function sortWith<V>(
    fns: ReadonlyArray<(a: V, b: V) => number>,
    xs: ReadonlyArray<V>
  ): Array<V>;
  declare function sortWith<V>(
    fns: ReadonlyArray<(a: V, b: V) => number>,
  ): (xs: ReadonlyArray<V>) => Array<V>;

  /**
   * In the examples for ascend and descend, its result is plugged into sort.
   * In order for this to function properly ascend and descend need to yield a
   * function that can take two arguments. In our case we'll declare the result
   * function as curried, which matches the ramda behavior.
   */
  declare type MakeComparator = <A, B>(x: (x: A) => B) => CurriedFunction2<A, A, number>

  declare var descend: MakeComparator
  declare var ascend: MakeComparator

  declare function times<T>(fn: (i: number) => T, n: number): Array<T>;
  declare function times<T>(
    fn: (i: number) => T,
  ): (n: number) => Array<T>;

  declare function take<V>(n: number, xs: ReadonlyArray<V>): Array<V>;
  declare function take(n: number, xs: string): string;
  declare function take(n: number): (<V>(xs: ReadonlyArray<V>) => Array<V>) & ((xs: string) => string);

  declare function takeLast<V>(n: number, xs: ReadonlyArray<V>): Array<V>;
  declare function takeLast(n: number, xs: string): string;
  declare function takeLast(n: number): (<V>(xs: ReadonlyArray<V>) => Array<V>) & ((xs: string) => string);

  declare function takeLastWhile<V, T extends Array<V>>(
    fn: UnaryPredicateFn<V>,
    xs: ReadonlyArray<V>
  ): T;
  declare function takeLastWhile<V, T extends Array<V>>(
    fn: UnaryPredicateFn<V>
  ): (xs: ReadonlyArray<V>) => T;

  declare function takeWhile<V, T extends Array<V>>(fn: UnaryPredicateFn<V>, xs: ReadonlyArray<V>): T;
  declare function takeWhile<V, T extends Array<V>>(
    fn: UnaryPredicateFn<V>
  ): (xs: ReadonlyArray<V>) => T;

  declare function unfold<T, R>(
    fn: (seed: T) => [R, T] | boolean,
  ): (seed: T) => Array<R>;
  declare function unfold<T, R>(
    fn: (seed: T) => [R, T] | boolean,
    seed: T
  ): Array<R>;

  declare function uniqBy<T, V>(
    fn: (x: T) => V,
  ): (xs: ReadonlyArray<T>) => Array<T>;
  declare function uniqBy<T, V>(fn: (x: T) => V, xs: ReadonlyArray<T>): Array<T>;

  declare function uniqWith<T>(
    fn: BinaryPredicateFn<T>,
  ): (xs: ReadonlyArray<T>) => Array<T>;
  declare function uniqWith<T>(
    fn: BinaryPredicateFn<T>,
    xs: ReadonlyArray<T>
  ): Array<T>;

  declare function update<T>(
    index: number,
  ): ((elem: T) => (src: ReadonlyArray<T>) => Array<T>) &
    ((elem: T, src: ReadonlyArray<T>) => Array<T>);
  declare function update<T>(
    index: number,
    elem: T,
  ): (src: ReadonlyArray<T>) => Array<T>;
  declare function update<T>(index: number, elem: T, src: ReadonlyArray<T>): Array<T>;

  // TODO `without` as a transducer
  declare function without<T, E>(a: ReadonlyArray<E>, b: ReadonlyArray<E|T>): Array<E|T>;
  declare function without<E>(x: ReadonlyArray<E>): <T>(xs: ReadonlyArray<E|T>) => Array<E|T>;

  declare function xprod<T, S>(xs: ReadonlyArray<T>, ys: ReadonlyArray<S>): Array<[T, S]>;
  declare function xprod<T>(
    xs: ReadonlyArray<T>,
  ): <S>(ys: ReadonlyArray<S>) => Array<[T, S]>;

  declare function zip<T, S>(xs: ReadonlyArray<T>, ys: ReadonlyArray<S>): Array<[T, S]>;
  declare function zip<T>(
    xs: ReadonlyArray<T>,
  ): <S>(ys: ReadonlyArray<S>) => Array<[T, S]>;

  declare function zipObj<T extends string, S>(
    xs: ReadonlyArray<T>,
    ys: ReadonlyArray<S>
  ): { [key: T]: S, ... };
  declare function zipObj<T extends string, S>(
    xs: ReadonlyArray<T>,
  ): (ys: ReadonlyArray<S>) => { [key: T]: S, ... };

  declare type NestedArray<T> = ReadonlyArray<T | NestedArray<T>>;
  declare function flatten<T>(xs: NestedArray<T>): Array<T>;

  declare function fromPairs<T, V>(pairs: ReadonlyArray<[T, V]>): { [key: string]: V, ... };

  declare function init<T>(xs: ReadonlyArray<T>): T[];
  declare function init(xs: string): string;

  declare function length<T>(xs: ReadonlyArray<T> | string | { length: number, ... }): number;

  declare function reverse<T, V extends Array<T> | string>(xs: ReadonlyArray<T>): V;

  declare type Reduce = (
    & (
      <A, B, I = A>(fn: (acc: A | I, elm: B) => $npm$ramda$Reduced<A> | A) => (
        & ((init: I) => (xs: ReadonlyArray<B>) => (A | I))
        & ((init: I, xs: ReadonlyArray<B>) => (A | I))
      )
    )
    & (
      <A, B, I = A>(fn: (acc: A | I, elm: B) => $npm$ramda$Reduced<A> | A, init: I) => (xs: ReadonlyArray<B>) => (A | I)
    )
    & (
      <A, B, I = A>(fn: (acc: A | I, elm: B) => $npm$ramda$Reduced<A> | A, init: I, xs: ReadonlyArray<B>) => (A | I)
    )
  );

  declare var reduce: Reduce;

  declare function reduceBy<A, B>(
    fn: (acc: B, elem: A) => B,
  ): ((acc: B) => ((
    keyFn: (elem: A) => string,
  ) => (xs: ReadonlyArray<A>) => { [key: string]: B, ... }) &
    ((keyFn: (elem: A) => string, xs: ReadonlyArray<A>) => { [key: string]: B, ... })) &
    ((
      acc: B,
      keyFn: (elem: A) => string,
    ) => (xs: ReadonlyArray<A>) => { [key: string]: B, ... }) &
    ((
      acc: B,
      keyFn: (elem: A) => string,
      xs: ReadonlyArray<A>
    ) => { [key: string]: B, ... });
  declare function reduceBy<A, B>(
    fn: (acc: B, elem: A) => B,
    acc: B,
  ): ((
    keyFn: (elem: A) => string,
  ) => (xs: ReadonlyArray<A>) => { [key: string]: B, ... }) &
    ((keyFn: (elem: A) => string, xs: ReadonlyArray<A>) => { [key: string]: B, ... });
  declare function reduceBy<A, B>(
    fn: (acc: B, elem: A) => B,
    acc: B,
    keyFn: (elem: A) => string
  ): (xs: ReadonlyArray<A>) => { [key: string]: B, ... };
  declare function reduceBy<A, B>(
    fn: (acc: B, elem: A) => B,
    acc: B,
    keyFn: (elem: A) => string,
    xs: ReadonlyArray<A>
  ): { [key: string]: B, ... };

  declare function reduceRight<A, B>(
    fn: (elem: B, acc: A) => A,
  ): ((init: A, xs: ReadonlyArray<B>) => A) &
    ((init: A) => (xs: ReadonlyArray<B>) => A);
  declare function reduceRight<A, B>(
    fn: (elem: B, acc: A) => A,
    init: A,
  ): (xs: ReadonlyArray<B>) => A;
  declare function reduceRight<A, B>(
    fn: (elem: B, acc: A) => A,
    init: A,
    xs: ReadonlyArray<B>
  ): A;

  declare function reduceWhile<A, B>(pred: (acc: A, curr: B) => boolean): ((
    fn: (a: A, b: B) => A,
  ) => (init: A) => (
    xs: ReadonlyArray<B>
  ) => A &
    ((
      fn: (a: A, b: B) => A,
    ) => (init: A, xs: ReadonlyArray<B>) => A)) &
    ((
      fn: (a: A, b: B) => A,
      init: A,
    ) => (xs: ReadonlyArray<B>) => A) &
    ((fn: (a: A, b: B) => A, init: A, xs: ReadonlyArray<B>) => A);

  declare function reduceWhile<A, B>(
    pred: (acc: A, curr: B) => boolean,
    fn: (a: A, b: B) => A,
  ): ((init: A) => (xs: ReadonlyArray<B>) => A) &
    ((init: A, xs: ReadonlyArray<B>) => A);

  declare function reduceWhile<A, B>(
    pred: (acc: A, curr: B) => boolean,
    fn: (a: A, b: B) => A,
    init: A,
    xs: ReadonlyArray<B>
  ): A;

  declare function scan<A, B>(
    fn: (acc: A, elem: B) => A,
  ): ((init: A, xs: ReadonlyArray<B>) => Array<A>) &
    ((init: A) => (xs: ReadonlyArray<B>) => Array<A>);
  declare function scan<A, B>(
    fn: (acc: A, elem: B) => A,
    init: A,
  ): (xs: ReadonlyArray<B>) => Array<A>;
  declare function scan<A, B>(
    fn: (acc: A, elem: B) => A,
    init: A,
    xs: ReadonlyArray<B>
  ): Array<A>;

  declare function splitAt<V>(i: number, xs: ReadonlyArray<V>): [V[], V[]];
  declare function splitAt(i: number, xs: string): [string, string];
  declare function splitAt(i: number): (
    & ((x: string) => [string, string])
    & (<V>(x: ReadonlyArray<V>) => [V[], V[]])
  );

  declare function splitEvery<V>(i: number, xs: ReadonlyArray<V>): V[][];
  declare function splitEvery(i: number, xs: string): string[];
  declare function splitEvery(i: number): (
    & ((x: string) => string[])
    & (<V>(x: ReadonlyArray<V>) => V[][])
  );

  declare function splitWhen<V>(fn: UnaryPredicateFn<V>, xs: ReadonlyArray<V>): [V[], V[]];
  declare function splitWhen(fn: UnaryPredicateFn<string>, xs: string): [string, string];
  declare function splitWhen<V>(fn: (x: V) => boolean): (
    & ((x: ReadonlyArray<V>) => [V[], V[]])
    & ((x: V & string) => [string, string])
  );

  declare function tail<V>(xs: ReadonlyArray<V>): V[];
  declare function tail<V>(xs: string): string;

  declare function transpose<T>(xs: ReadonlyArray<ReadonlyArray<T>>): Array<Array<T>>;

  declare function uniq<T>(xs: ReadonlyArray<T>): Array<T>;

  declare function unnest<T>(xs: ReadonlyArray<T | ReadonlyArray<T>>): ReadonlyArray<T>;

  declare function zipWith<T, S, R>(
    fn: (a: T, b: S) => R,
  ): ((xs: ReadonlyArray<T>, ys: ReadonlyArray<S>) => Array<R>) &
    ((xs: ReadonlyArray<T>) => (ys: ReadonlyArray<S>) => Array<R>);
  declare function zipWith<T, S, R>(
    fn: (a: T, b: S) => R,
    xs: ReadonlyArray<T>,
  ): (ys: ReadonlyArray<S>) => Array<R>;
  declare function zipWith<T, S, R>(
    fn: (a: T, b: S) => R,
    xs: ReadonlyArray<T>,
    ys: ReadonlyArray<S>
  ): Array<R>;

  // *Relation
  declare function equals<T>(x: T): (y: T) => boolean;
  declare function equals<T>(x: T, y: T): boolean;

  declare function eqBy<A, B>(
    fn: (x: A) => B,
      ): ((x: A, y: A) => boolean) &
    ((x: A) => (y: A) => boolean);
  declare function eqBy<A, B>(
    fn: (x: A) => B,
    x: A,
      ): (y: A) => boolean;
  declare function eqBy<A, B>(fn: (x: A) => B, x: A, y: A): boolean;

  // The curried forms can't relate the property name to an object they have not
  // seen yet, so only the uncurried form checks that the property exists.
  declare type PropEq = (
    & ((prop: string) => (
      & ((val: unknown) => (obj: interface {}) => boolean)
      & ((val: unknown, obj: interface {}) => boolean)
    ))
    & ((prop: string, val: unknown) => (obj: interface {}) => boolean)
    & (<T>(prop: keyof T, val: unknown, obj: T) => boolean)
    // Array variants.
    & ((prop: number) => (
      & ((val: unknown) => (obj: ReadonlyArray<unknown>) => boolean)
      & ((val: unknown, obj: ReadonlyArray<unknown>) => boolean)
    ))
    & ((prop: number, val: unknown) => (obj: ReadonlyArray<unknown>) => boolean)
    & ((prop: number, val: unknown, obj: ReadonlyArray<unknown>) => boolean)
  );
  declare var propEq: PropEq;

  declare function pathEq(path: ReadonlyArray<string | number>): (
    & ((val: unknown) => (o: { ... } | ReadonlyArray<unknown>) => boolean)
    & ((val: unknown, o: { ... } | ReadonlyArray<unknown>) => boolean)
  );
  declare function pathEq(
    path: ReadonlyArray<string | number>,
    val: unknown,
  ): (o: { ... } | ReadonlyArray<unknown>) => boolean;
  declare function pathEq(
    path: ReadonlyArray<string | number>,
    val: unknown,
    o: { ... } | ReadonlyArray<unknown>
  ): boolean;

  declare function clamp<T extends number | string | Date>(
    min: T,
  ): ((max: T) => (v: T) => T) & ((max: T, v: T) => T);
  declare function clamp<T extends number | string | Date>(
    min: T,
    max: T,
  ): (v: T) => T;
  declare function clamp<T extends number | string | Date>(min: T, max: T, v: T): T;

  declare function countBy<T>(
    fn: (x: T) => string,
  ): (list: ReadonlyArray<T>) => { [key: string]: number, ... };
  declare function countBy<T>(
    fn: (x: T) => string,
    list: ReadonlyArray<T>
  ): { [key: string]: number, ... };

  declare function difference<T>(
    xs1: ReadonlyArray<T>,
  ): (xs2: ReadonlyArray<T>) => Array<T>;
  declare function difference<T>(xs1: ReadonlyArray<T>, xs2: ReadonlyArray<T>): Array<T>;

  declare function differenceWith<T>(
    fn: BinaryPredicateFn<T>,
  ): ((xs1: ReadonlyArray<T>) => (xs2: ReadonlyArray<T>) => Array<T>) &
    ((xs1: ReadonlyArray<T>, xs2: ReadonlyArray<T>) => Array<T>);
  declare function differenceWith<T>(
    fn: BinaryPredicateFn<T>,
    xs1: ReadonlyArray<T>,
  ): (xs2: ReadonlyArray<T>) => Array<T>;
  declare function differenceWith<T>(
    fn: BinaryPredicateFn<T>,
    xs1: ReadonlyArray<T>,
    xs2: ReadonlyArray<T>
  ): Array<T>;

  declare function eqBy<T>(fn: (x: T) => T, x: T, y: T): boolean;
  declare function eqBy<T>(fn: (x: T) => T): (x: T, y: T) => boolean;
  declare function eqBy<T>(fn: (x: T) => T, x: T): (y: T) => boolean;
  declare function eqBy<T>(fn: (x: T) => T): (x: T) => (y: T) => boolean;

  declare type RelationCompare =
    & ((x: number) => (y: number) => boolean)
    & ((x: number, y: number) => boolean)
    & ((x: string) => (y: string) => boolean)
    & ((x: string, y: string) => boolean)

  declare var gt: RelationCompare
  declare var gte: RelationCompare
  declare var lt: RelationCompare
  declare var lte: RelationCompare

  declare function identical<T>(x: T): (y: T) => boolean;
  declare function identical<T>(x: T, y: T): boolean;

  declare function innerJoin<A, B>(
    pred: (a: A, b: B) => boolean,
  ): (
    a: ReadonlyArray<A>,
  ) => (b: ReadonlyArray<B>) => Array<A> & ((a: ReadonlyArray<A>, b: ReadonlyArray<B>) => Array<A>);
  declare function innerJoin<A, B>(
    pred: (a: A, b: B) => boolean,
    a: ReadonlyArray<A>,
  ): (b: ReadonlyArray<B>) => Array<A>;
  declare function innerJoin<A, B>(
    pred: (a: A, b: B) => boolean,
    a: ReadonlyArray<A>,
    b: ReadonlyArray<B>
  ): Array<A>;

  declare function intersection<T>(x: ReadonlyArray<T>, y: ReadonlyArray<T>): Array<T>;
  declare function intersection<T>(x: ReadonlyArray<T>): (y: ReadonlyArray<T>) => Array<T>;

  declare function max<T>(x: T): (y: T) => T;
  declare function max<T>(x: T, y: T): T;

  declare function maxBy<T, V>(
    fn: (x: T) => V,
  ): ((x: T, y: T) => T) & ((x: T) => (y: T) => T);
  declare function maxBy<T, V>(
    fn: (x: T) => V,
    x: T,
  ): (y: T) => T;
  declare function maxBy<T, V>(fn: (x: T) => V, x: T, y: T): T;

  declare function min<T>(x: T): (y: T) => T;
  declare function min<T>(x: T, y: T): T;

  declare function minBy<T, V>(
    fn: (x: T) => V,
  ): ((x: T, y: T) => T) & ((x: T) => (y: T) => T);
  declare function minBy<T, V>(fn: (x: T) => V, x: T): (y: T) => T;
  declare function minBy<T, V>(fn: (x: T) => V, x: T, y: T): T;

  declare function sortBy<T, V>(
    fn: (x: T) => V,
  ): (x: ReadonlyArray<T>) => Array<T>;
  declare function sortBy<T, V>(fn: (x: T) => V, x: ReadonlyArray<T>): Array<T>;

  declare function symmetricDifference<T>(
    x: ReadonlyArray<T>,
  ): (y: ReadonlyArray<T>) => Array<T>;
  declare function symmetricDifference<T>(x: ReadonlyArray<T>, y: ReadonlyArray<T>): Array<T>;

  declare function symmetricDifferenceWith<T>(
    fn: BinaryPredicateFn<T>,
  ): ((x: ReadonlyArray<T>) => (y: Array<T>) => Array<T>) &
    ((x: ReadonlyArray<T>, y: ReadonlyArray<T>) => Array<T>);
  declare function symmetricDifferenceWith<T>(
    fn: BinaryPredicateFn<T>,
    x: ReadonlyArray<T>,
  ): (y: ReadonlyArray<T>) => Array<T>;
  declare function symmetricDifferenceWith<T>(
    fn: BinaryPredicateFn<T>,
    x: ReadonlyArray<T>,
    y: ReadonlyArray<T>
  ): Array<T>;

  declare function union<T>(
    x: ReadonlyArray<T>,
  ): (y: ReadonlyArray<T>) => Array<T>;
  declare function union<T>(x: ReadonlyArray<T>, y: ReadonlyArray<T>): Array<T>;

  declare function unionWith<T>(
    fn: BinaryPredicateFn<T>,
  ): ((x: ReadonlyArray<T>) => (y: Array<T>) => Array<T>) &
    ((x: ReadonlyArray<T>, y: ReadonlyArray<T>) => Array<T>);
  declare function unionWith<T>(
    fn: BinaryPredicateFn<T>,
    x: ReadonlyArray<T>,
  ): (y: ReadonlyArray<T>) => Array<T>;
  declare function unionWith<T>(
    fn: BinaryPredicateFn<T>,
    x: ReadonlyArray<T>,
    y: ReadonlyArray<T>
  ): Array<T>;

  // *Object
  declare var assoc: {
    <T, S>(
      key: string,
      ...args: Array<void>
    ):
      & ((val: T) => (src: S) => ({ [k: string]: T, ... }))
      & ((val: T, src: S) => ({ [k: string]: T, ... } & S)),
    <T, S>(
      key: string,
      val: T,
      ...args: Array<void>
    ): (src: S) => ({ [k: string]: T, ... } & S),
    <T, S extends { ... }, K extends keyof S> (key: K, val: T, src: S):      ({ [k: string]: T, ... } & S),
    <T, S extends { ... }>              (key: string, val: T, src: S): ({
      [k: string]: T,
      ...$Exact<S>,
      ...
    }),
    ...
  };

  declare function assocPath<T extends string | number, S, V>(
    key: ReadonlyArray<T>,
    ...args: Array<void>
  ): ((val: V) => (src: S) => { [k: string]: V, ... }) &
    ((val: V) => (src: S) => { [k: string]: V, ... } & S);
  declare function assocPath<T extends string | number, S, V>(
    key: ReadonlyArray<T>,
    val: V,
    ...args: Array<void>
  ): (src: S) => { [k: string]: V, ... } & S;
  declare function assocPath<T extends string | number, S, V>(
    key: ReadonlyArray<T>,
    val: V,
    src: S
  ): { [k: string]: V, ... } & S;

  declare function clone<T>(src: T): T;

  declare function dissoc(
    key: string,
    ...args: Array<void>
  ): <T>(src: { [k: string]: T, ... }) => { [k: string]: T, ... };
  declare function dissoc<T>(
    key: string,
    src: { [k: string]: T, ... }
  ): { [k: string]: T, ... };

  declare function dissocPath(
    key: ReadonlyArray<string | number>,
  ): <U>(src: { [k: string]: U, ... }) => { [k: string]: U, ... };
  declare function dissocPath<T extends string | number, U>(
    key: ReadonlyArray<T>,
    src: { [k: string]: U, ... }
  ): { [k: string]: U, ... };

  declare function evolve(x: NestedObject<(...args: any) => any>): (x: { ... }) => { ... };
  declare function evolve(a: NestedObject<(...args: any) => any>, b: { ... }): { ... };

  declare function eqProps(
    key: string,
    ...args: Array<void>
  ): ((o1: { ... }) => (o2: { ... }) => boolean) &
    ((o1: { ... }, o2: { ... }) => boolean);
  declare function eqProps(
    key: string,
    o1: { ... },
    ...args: Array<void>
  ): (o2: { ... }) => boolean;
  declare function eqProps(key: string, o1: { ... }, o2: { ... }): boolean;

  declare function has(key: string): (o: ?{ ... }) => boolean;
  declare function has(key: string, o: ?{ ... }): boolean;

  declare function hasPath<T extends string | number>(path: ReadonlyArray<T>): (o: { ... }) => boolean;
  declare function hasPath<T extends string | number>(path: ReadonlyArray<T>, o: { ... }): boolean;

  declare function hasIn(key: string, o: interface {}): boolean;
  declare function hasIn(key: string): (o: interface {}) => boolean;

  declare function invert(o: { ... }): { [k: string]: Array<string>, ... };
  declare function invertObj(o: { ... }): { [k: string]: string, ... };

  declare function keys(o: ?{ ... }): Array<string>;

  declare type Lens<A, B, Fa extends Functor<A>, Fb extends Functor<B>> = (x: (x: A) => Fb) => Fb;
  /**
   * Because it is difficult to treat objects as if they are Functors, let's
   * just have a lens type that works with objects, since Ramda supports objects
   * as Functors in this context.
   */
  declare type LensObj<F, A, O> = (x: (x: A) => O) => O;

  // Lenses that remember what they focus on, so that over, set and view can
  // look the focused type up once they are given the object or array.
  declare interface LensProp<K> {
    <O>(x: (x: any) => O): O;
    readonly '@@lens/prop': K;
  }
  declare interface LensIndex {
    <O>(x: (x: any) => O): O;
    readonly '@@lens/index': number;
  }
  declare interface LensPath {
    <O>(x: (x: any) => O): O;
    readonly '@@lens/path': ReadonlyArray<string | number>;
  }
  declare type AssocProp<S, K, B> = { [P in keyof S]: P extends K ? B : S[P] };

  // Focuses on an A in an S. Setting a B gives back a T.
  declare interface LensGetSet<S, A, B, T> {
    <O>(x: (x: any) => O): O;
    readonly '@@lens/get': (s: S) => A;
    readonly '@@lens/set': (b: B, s: S) => T;
  }

  declare function lens<S, A, B, T>(getter: (s: S) => A): (setter: (b: B, s: S) => T) => LensGetSet<S, A, B, T>;
  declare function lens<S, A, B, T>(getter: (s: S) => A, setter: (b: B, s: S) => T): LensGetSet<S, A, B, T>;

  declare function lensIndex(index: number): LensIndex;

  // The type at the end of the path is not tracked, view returns any.
  declare function lensPath(path: ReadonlyArray<string | number>): LensPath;

  declare function lensProp<const K extends string>(key: K): LensProp<K>;

  declare function mapObjIndexed<A, B>(
    fn: (val: A, key: string, o: { ... }) => B,
    o: { [key: string]: A, ... }
  ): { [key: string]: B, ... };
  declare function mapObjIndexed<A, B>(
    fn: (val: A, key: string, o: { ... }) => B,
    ...args: Array<void>
  ): (o: { [key: string]: A, ... }) => { [key: string]: B, ... };

  declare type MergeLeft =
    (<A extends { ... }>(a: A) => <B extends { ... }>(b: B) => { ...B, ...A }) &
    (<A extends { ... }, B extends { ... }>(a: A, b: B) => { ...B, ...A });
  declare type MergeRight =
    (<A extends { ... }>(a: A) => <B extends { ... }>(b: B) => { ...A, ...B }) &
    (<A extends { ... }, B extends { ... }>(a: A, b: B) => { ...A, ...B });

  declare var merge: MergeRight;
  declare var mergeLeft: MergeLeft;
  declare var mergeRight: MergeRight;
  declare var mergeDeepLeft: (<A, B>(a: A, b: B) => A & B) &
    (<A>(a: A) => <B>(b: B) => A & B);

  declare function mergeAll<T>(
    os: ReadonlyArray<{ [k: string]: T, ... }>
  ): { [k: string]: T, ... };

  declare var mergeDeepRight: (<A, B>(a: A, b: B) => B & A) &
    (<A>(a: A) => <B>(b: B) => B & A);

  declare type MergeWith = (<A, B>(fn: (a: any, b: any) => unknown, a: A, b: B) => A & B) &
    ((fn: (a: any, b: any) => unknown) => (
      & (<A>(a: A) => <B>(b: B) => A & B)
      & (<A, B>(a: A, b: B) => A & B)
    )) &
    (<A>(fn: (a: any, b: any) => unknown, a: A) => <B>(b: B) => A & B);

  declare type MergeWithKey = (<A, B>(fn: (key: string, a: any, b: any) => unknown, a: A, b: B) => A & B) &
    ((fn: (key: string, a: any, b: any) => unknown) => (
      & (<A>(a: A) => <B>(b: B) => A & B)
      & (<A, B>(a: A, b: B) => A & B)
    )) &
    (<A>(fn: (key: string, a: any, b: any) => unknown, a: A) => <B>(b: B) => A & B);

  declare var mergeDeepWith: MergeWith;

  declare var mergeDeepWithKey: MergeWithKey;

  declare var mergeWith: MergeWith;

  declare var mergeWithKey: MergeWithKey;

  declare function objOf<T>(
    key: string,
  ): (val: T) => { [key: string]: T, ... };
  declare function objOf<T>(key: string, val: T): { [key: string]: T, ... };

  declare function omit(
    keys: ReadonlyArray<string>,
  ): <T extends { ... }>(val: T) => Partial<T>;
  declare function omit<T extends { ... }>(keys: ReadonlyArray<string>, val: T): Partial<T>;

  declare type Functor<A> =
    | { [Symbol.iterator](): Iterator<A>, ... }
    | FunctorObj<A>
    | FunctorFantasyLand<A>
    | Array<A>
    | ReadonlyArray<A>

  declare var over:
    & (<K extends string, S extends { ... }>(lens: LensProp<K>, fn: (x: S[K]) => S[K], obj: S) => S)
    & (<K extends string, S extends { ... }, B>(lens: LensProp<K>, fn: (x: S[K]) => B, obj: S) => AssocProp<S, K, B>)
    & (<K extends string, B>(lens: LensProp<K>, fn: (x: any) => B) => <S extends { ... }>(obj: S) => AssocProp<S, K, B>)
    & (<K extends string>(lens: LensProp<K>) => (
      & (<B>(fn: (x: any) => B) => <S extends { ... }>(obj: S) => AssocProp<S, K, B>)
      & (<S extends { ... }>(fn: (x: S[K]) => S[K], obj: S) => S)
      & (<S extends { ... }, B>(fn: (x: S[K]) => B, obj: S) => AssocProp<S, K, B>)
    ))
    & (<A, B>(lens: LensIndex, fn: (x: A) => B, xs: ReadonlyArray<A>) => Array<A | B>)
    & (<A, B>(lens: LensIndex, fn: (x: A) => B) => (xs: ReadonlyArray<A>) => Array<A | B>)
    & (<S>(lens: LensPath, fn: (x: any) => unknown, obj: S) => S)
    & ((lens: LensPath, fn: (x: any) => unknown) => <S>(obj: S) => S)
    & (<S, A, B, T>(lens: LensGetSet<S, A, B, T>, fn: (x: A) => B, obj: S) => T)
    & (<S, A, B, T>(lens: LensGetSet<S, A, B, T>, fn: (x: A) => B) => (obj: S) => T);

  declare function path<T extends string | number, V>(
    p: ReadonlyArray<T>,
  ): (o: NestedObject<V>) => V;
  declare function path<T extends string | number, V>(
    p: ReadonlyArray<T>,
  ): (o: null | void) => void;
  declare function path<T extends string | number, V>(
    p: ReadonlyArray<T>,
  ): (o: unknown) => ?V;
  declare function path<T extends string | number, V, A extends NestedObject<V>>(p: ReadonlyArray<T>, o: A): V;
  declare function path<T extends string | number, V, A extends null | void>(p: ReadonlyArray<T>, o: A): void;
  declare function path<T extends string | number, V, A>(p: ReadonlyArray<T>, o: A): ?V;

  declare function path<V>(
    p: ReadonlyArray<string>,
  ): (o: NestedObject<V>) => V;
  declare function path<V>(
    p: ReadonlyArray<string>,
  ): (o: null | void) => void;
  declare function path<V>(
    p: ReadonlyArray<string>,
  ): (o: unknown) => ?V;
  declare function path<V, A extends NestedObject<V>>(p: ReadonlyArray<string>, o: A): V;
  declare function path<V, A extends null | void>(p: ReadonlyArray<string>, o: A): void;
  declare function path<V, A extends unknown>(p: ReadonlyArray<string>, o: A): ?V;

  declare function pathOr<T, U extends string | number, V, A extends NestedObject<V>>(
    or: T,
  ): ((p: ReadonlyArray<U>) => (o: ?A) => V | T) &
    ((p: ReadonlyArray<U>, o: ?A) => V | T);
  declare function pathOr<T, U extends string | number, V, A extends NestedObject<V>>(
    or: T,
    p: ReadonlyArray<U>,
  ): (o: ?A) => V | T;
  declare function pathOr<T, U extends string | number, V, A extends NestedObject<V>>(
    or: T,
    p: ReadonlyArray<U>,
    o: ?A
  ): V | T;

  declare function pick<O, K extends ReadonlyArray<keyof O>>(
    keys: K,
  ): (val: O) => O;
  declare function pick<O, K extends ReadonlyArray<keyof O>>(
    keys: K,
    val: O
  ): O;

  declare function pickAll<A>(
    keys: ReadonlyArray<string>,
  ): (val: { [key: string]: A, ... }) => { [key: string]: ?A, ... };
  declare function pickAll<A>(
    keys: ReadonlyArray<string>,
    val: { [key: string]: A, ... }
  ): { [key: string]: ?A, ... };

  declare function pickBy<A>(
    fn: BinaryPredicateFn2<A, string>,
  ): (val: { [key: string]: A, ... }) => { [key: string]: A, ... };
  declare function pickBy<A>(
    fn: BinaryPredicateFn2<A, string>,
    val: { [key: string]: A, ... }
  ): { [key: string]: A, ... };

  declare function project<T>(
    keys: ReadonlyArray<string>,
  ): (val: ReadonlyArray<{ [key: string]: T, ... }>) => Array<{ [key: string]: T, ... }>;
  declare function project<T>(
    keys: ReadonlyArray<string>,
    val: ReadonlyArray<{ [key: string]: T, ... }>
  ): Array<{ [key: string]: T, ... }>;

  // The second signature is for passing prop to other functions, e.g.
  // map(prop('x')), where Flow doesn't know the object type yet.
  declare function prop<T extends string>(key: T): (<O>(o: O) => O[T]) & ((o: any) => any);
  declare function prop<O>(
    __: $npm$ramda$Placeholder,
    o: O
  ): <T extends keyof O>(key: T) => O[T];
  declare function prop<T extends string, O>(key: T, o: O): O[T];

  declare function propOr<T>(
    or: T,
  ): ((p: string) => <V>(o: { readonly [k: string]: V, ... }) => V | T) &
    (<V>(p: string, o: { readonly [k: string]: V, ... }) => V | T);
  declare function propOr<T>(
    or: T,
    p: string,
  ): <V>(o: { readonly [k: string]: V, ... }) => V | T;
  declare function propOr<T, V>(
    or: T,
    p: string,
    o: { readonly [k: string]: V, ... }
  ): V | T;

  declare function keysIn(o: interface {}): Array<string>;

  declare function props<T extends string>(
    keys: ReadonlyArray<T>,
  ): <O>(o: O) => Array<O[T]>;
  declare function props<T extends string, O>(
    keys: ReadonlyArray<T>,
    o: O
  ): Array<O[T]>;

  declare var set:
    & (<S extends { ... }, K extends keyof S>(lens: LensProp<K>, val: S[K], obj: S) => S)
    & (<S extends { ... }, K extends keyof S, B>(lens: LensProp<K>, val: B, obj: S) => AssocProp<S, K, B>)
    & (<K extends string, B>(lens: LensProp<K>, val: B) => <S extends { ... }>(obj: S) => AssocProp<S, K, B>)
    & (<A, B>(lens: LensIndex, val: B, xs: ReadonlyArray<A>) => Array<A | B>)
    & (<B>(lens: LensIndex, val: B) => <A>(xs: ReadonlyArray<A>) => Array<A | B>)
    & (<S>(lens: LensPath, val: unknown, obj: S) => S)
    & ((lens: LensPath, val: unknown) => <S>(obj: S) => S)
    & (<S, A, B, T>(lens: LensGetSet<S, A, B, T>, val: B, obj: S) => T)
    & (<S, A, B, T>(lens: LensGetSet<S, A, B, T>, val: B) => (obj: S) => T);

  declare function toPairs<T, O extends { [k: string]: T, ... }>(
    o: O
  ): Array<[keyof O, T]>;

  declare function toPairsIn<T>(o: { readonly [k: string]: T, ... }): Array<[string, T]>;
  declare function toPairsIn(o: interface {}): Array<[string, unknown]>;

  declare function values<T>(o: T): Array<Values<T>>;

  declare function valuesIn<T, O>(o: O): Array<Values<T> | unknown>;

  declare function where(
    predObj: { readonly [key: string]: (x: any) => boolean, ... },
    o: { ... }
  ): boolean;
  declare function where(
    predObj: { readonly [key: string]: (x: any) => boolean, ... },
  ): (o: { ... }) => boolean;

  declare function whereEq(predObj: { ... }): (o: { ... }) => boolean;
  declare function whereEq(predObj: { ... }, o: { ... }): boolean;

  declare var view:
    & (<S extends { ... }, K extends keyof S>(lens: LensProp<K>, obj: S) => S[K])
    & (<K extends string>(lens: LensProp<K>) => <S extends { ... }>(obj: S) => S[K])
    & (<A>(lens: LensIndex, xs: ReadonlyArray<A>) => A)
    & ((lens: LensIndex) => <A>(xs: ReadonlyArray<A>) => A)
    & ((lens: LensPath, obj: { ... }) => any)
    & ((lens: LensPath) => (obj: { ... }) => any)
    & (<S, A, B, T>(lens: LensGetSet<S, A, B, T>, obj: S) => A)
    & (<S, A, B, T>(lens: LensGetSet<S, A, B, T>) => (obj: S) => A);

  // *Function
  declare var __: $npm$ramda$Placeholder;

  declare var T: (_: unknown) => true;
  declare var F: (_: unknown) => false;

  declare function addIndex<A, B>(
    iterFn: (fn: (x: A) => B, xs: ReadonlyArray<A>) => Array<B>
  ): (fn: (x: A, idx: number, xs: ReadonlyArray<A>) => B, xs: ReadonlyArray<A>) => Array<B>;

  declare function always<T>(x: T): (x: unknown) => T;

  declare function ap<T, V>(
    fns: ReadonlyArray<(x: T) => V>,
  ): (xs: ReadonlyArray<T>) => Array<V>;
  declare function ap<T, V>(fns: ReadonlyArray<(x: T) => V>, xs: ReadonlyArray<T>): Array<V>;

  declare function apply<T, V>(
    fn: (...args: Array<T>) => V,
  ): (xs: ReadonlyArray<T>) => V;
  declare function apply<T, V>(fn: (...args: Array<T>) => V, xs: ReadonlyArray<T>): V;

  // Keeps the keys of the spec. The values are any because the final return
  // type can't be read out of the overloads of a curried function.
  declare type AppliedSpec<S> = { [K in keyof S]: any };
  declare function applySpec<S extends { ... }>(spec: S): (...args: any) => AppliedSpec<S>;

  declare function applyTo<A>(a: A): <B>(fn: (x: A) => B) => B;
  declare function applyTo<A, B>(a: A, fn: (x: A) => B): B;

  declare function binary<T, A, B>(
    fn: (a: A, b: B, ...args: Array<unknown>) => T
  ): (x: A, y: B) => T;

  declare function bind<T, A, R, F extends (...args: A) => R>(
    fn: F,
    thisObj: T
  ): F;

  declare function call<T, V>(
    fn: (...args: Array<V>) => T,
    ...args: Array<V>
  ): T;

  declare function comparator<T>(
    fn: BinaryPredicateFn<T>
  ): (x: T, y: T) => number;

  // TODO add tests
  declare function construct<T>(
    ctor: Class<GenericContructor<T>>
  ): (x: T) => GenericContructor<T>;

  // TODO add tests
  declare function constructN<T, E>(
    n: number,
    ctor: Class<GenericContructorMulti<T>>
  ): (...args: Array<T>) => GenericContructorMulti<T>;

  // TODO make less generic
  declare function converge(after: (...args: any) => any, fns: ReadonlyArray<(...args: any) => any>): (...args: any) => any;

  declare function empty<T>(x: T): T;

  declare function flip<A, B, TResult>(
    fn: (arg0: A, arg1: B) => TResult
  ): CurriedFunction2<B, A, TResult>;
  declare function flip<A, B, C, TResult>(
    fn: (arg0: A, arg1: B, arg2: C) => TResult
  ): ((arg0: B, arg1: A) => (arg2: C) => TResult) &
    ((arg0: B, arg1: A, arg2: C) => TResult);
  declare function flip<A, B, C, D, TResult>(
    fn: (arg0: A, arg1: B, arg2: C, arg3: D) => TResult
  ): ((
    arg1: B,
    arg0: A,
  ) => (arg2: C, arg3: D) => TResult) &
    ((arg1: B, arg0: A, arg2: C, arg3: D) => TResult);
  declare function flip<A, B, C, D, E, TResult>(
    fn: (arg0: A, arg1: B, arg2: C, arg3: D, arg4: E) => TResult
  ): ((
    arg1: B,
    arg0: A,
  ) => (arg2: C, arg3: D, arg4: E) => TResult) &
    ((arg1: B, arg0: A, arg2: C, arg3: D, arg4: E) => TResult);

  declare function identity<T>(x: T): T;

  declare function invoker<O, R>(arity: 0, name: keyof O): (obj: O) => R;
  declare function invoker<A, O, R>(arity: 1, name: keyof O): CurriedFunction2<A, O, R>;
  declare function invoker<A, B, O, R>(arity: 2, name: keyof O): CurriedFunction3<A, B, O, R>;
  declare function invoker<A, B, C, O, R>(arity: 3, name: keyof O): CurriedFunction4<A, B, C, O, R>;
  declare function invoker<A, B, C, D, O, R>(arity: 4, name: keyof O): CurriedFunction5<A, B, C, D, O, R>;
  declare function invoker<A, B, C, D, E, O, R>(arity: 5, name: keyof O): CurriedFunction6<A, B, C, D, E, O, R>;

  declare function juxt<T, S>(
    fns: ReadonlyArray<(...args: Array<S>) => T>
  ): (...args: Array<S>) => Array<T>;

  // TODO lift

  // TODO liftN

  declare function memoizeWith<A, B, C>(
    keyFn: (...args: ReadonlyArray<A>) => C
  ): (...args: Array<A>) => (...args: Array<A>) => B;
  declare function memoizeWith<A, B, C>(
    keyFn: (...args: ReadonlyArray<A>) => C,
    fn: (...args: Array<A>) => B
  ): (...args: Array<A>) => B;

  declare function nAry<T, V>(
    arity: number,
    fn: (...args: Array<V>) => T
  ): (...args: Array<V>) => T;

  declare function nthArg(n: number): (...args: any) => any;

  declare var o: (<A, B, C>(
    fn1: (b: B) => C,
    ...rest: void[]
  ) => ((fn2: (a: A) => B, ...rest: void[]) => (x: A) => C) &
    ((fn2: (a: A) => B, x: A) => C)) &
    (<A, B, C>(
      fn1: (b: B) => C,
      fn2: (a: A) => B,
      ...rest: void[]
    ) => (x: A) => C) &
    (<A, B, C>(fn1: (b: B) => C, fn2: (a: A) => B, x: A) => C);

  declare function of<T>(x: T): Array<T>;

  declare function once<A, B, T extends (...args: Array<A>) => B>(fn: T): T;

  declare var partial: PartialFn;
  // TODO partialRight

  declare type UnaryMonadFn<A, R> = UnaryFn<A, Monad<R>>;
  declare type PipeK = (<A, B, C, D, E, F, G, H, I, J, K, L extends Monad<K>>(
        ab: UnaryMonadFn<A, B>,
        bc: UnaryMonadFn<B, C>,
        cd: UnaryMonadFn<C, D>,
        de: UnaryMonadFn<D, E>,
        ef: UnaryMonadFn<E, F>,
        fg: UnaryMonadFn<F, G>,
        gh: UnaryMonadFn<G, H>,
        hi: UnaryMonadFn<H, I>,
        ij: UnaryMonadFn<I, J>,
        jk: (x: J) => L,
    ) => (x: A) => L) &
    (<A, B, C, D, E, F, G, H, I, J, K extends Monad<J>>(
        ab: UnaryMonadFn<A, B>,
        bc: UnaryMonadFn<B, C>,
        cd: UnaryMonadFn<C, D>,
        de: UnaryMonadFn<D, E>,
        ef: UnaryMonadFn<E, F>,
        fg: UnaryMonadFn<F, G>,
        gh: UnaryMonadFn<G, H>,
        hi: UnaryMonadFn<H, I>,
        ij: (x: I) => K,
    ) => (x: A) => K) &
    (<A, B, C, D, E, F, G, H, I, J extends Monad<I>>(
        ab: UnaryMonadFn<A, B>,
        bc: UnaryMonadFn<B, C>,
        cd: UnaryMonadFn<C, D>,
        de: UnaryMonadFn<D, E>,
        ef: UnaryMonadFn<E, F>,
        fg: UnaryMonadFn<F, G>,
        gh: UnaryMonadFn<G, H>,
        hi: (x: H) => J,
    ) => (x: A) => J) &
    (<A, B, C, D, E, F, G, H, I extends Monad<H>>(
        ab: UnaryMonadFn<A, B>,
        bc: UnaryMonadFn<B, C>,
        cd: UnaryMonadFn<C, D>,
        de: UnaryMonadFn<D, E>,
        ef: UnaryMonadFn<E, F>,
        fg: UnaryMonadFn<F, G>,
        gh: (x: G) => I,
    ) => (x: A) => I) &
    (<A, B, C, D, E, F, G, H extends Monad<G>>(
        ab: UnaryMonadFn<A, B>,
        bc: UnaryMonadFn<B, C>,
        cd: UnaryMonadFn<C, D>,
        de: UnaryMonadFn<D, E>,
        ef: UnaryMonadFn<E, F>,
        fg: (x: F) => H,
    ) => (x: A) => H) &
    (<A, B, C, D, E, F, G extends Monad<F>>(
        ab: UnaryMonadFn<A, B>,
        bc: UnaryMonadFn<B, C>,
        cd: UnaryMonadFn<C, D>,
        de: UnaryMonadFn<D, E>,
        ef: (x: E) => G,
    ) => (x: A) => G) &
    (<A, B, C, D, E, F extends Monad<E>>(
        ab: UnaryMonadFn<A, B>,
        bc: UnaryMonadFn<B, C>,
        cd: UnaryMonadFn<C, D>,
        de: (x: D) => F,
    ) => (x: A) => F) &
    (<A, B, C, D, E extends Monad<D>>(
        ab: UnaryMonadFn<A, B>,
        bc: UnaryMonadFn<B, C>,
        cd: (x: C) => E,
    ) => (x: A) => E) &
    (<A, B, C, D extends Monad<C>>(
        ab: UnaryMonadFn<A, B>,
        bc: (x: B) => D,
    ) => (x: A) => D) &
    (<A, B, C extends Monad<B>>(
        ab: (x: A) => C
    ) => (x: A) => C);

  declare function tap<T>(fn: (x: T) => unknown): (x: T) => T;
  declare function tap<T>(fn: (x: T) => unknown, x: T): T;

  declare function tryCatch<A, B>(
    tryer: (a: A) => B
  ): (<E>(catcher: (e: E, a: A) => B) => (a: A) => B) &
    (<E>(catcher: (e: E, a: A) => B, a: A) => B);
  declare function tryCatch<A, B, E>(
    tryer: (a: A) => B,
    catcher: (e: E, a: A) => B
  ): (a: A) => B;
  declare function tryCatch<A, B, E>(
    tryer: (a: A) => B,
    catcher: (e: E, a: A) => B,
    a: A
  ): B;

  declare function unapply<T, V>(
    fn: (xs: ReadonlyArray<T>) => V
  ): (...args: Array<T>) => V;

  declare function unary<T, A, V>(fn: (a: A, ...args: Array<V>) => T): (x: A) => T;

  declare var uncurryN: (<A, B, C>(a: 2, b: (x: A) => (x: B) => C) => (a: A, b: B) => C) &
    (<A, B, C, D>(a: 3, b: (x: A) => (x: B) => (x: C) => D) => (a: A, b: B, c: C) => D) &
    (<A, B, C, D, E>(a: 4, b: (x: A) => (x: B) => (x: C) => (x: D) => E) => (a: A, b: B, c: C, d: D) => E) &
    (<A, B, C, D, E, F>(
      a: 5,
      b: (x: A) => (x: B) => (x: C) => (x: D) => (x: E) => F
    ) => (a: A, b: B, c: C, d: D, e: E) => F) &
    (<A, B, C, D, E, F, G>(
      a: 6,
      b: (x: A) => (x: B) => (x: C) => (x: D) => (x: E) => (x: F) => G
    ) => (a: A, b: B, c: C, d: D, e: E, f: F) => G) &
    (<A, B, C, D, E, F, G, H>(
      a: 7,
      b: (x: A) => (x: B) => (x: C) => (x: D) => (x: E) => (x: F) => (x: G) => H
    ) => (a: A, b: B, c: C, d: D, e: E, f: F, g: G) => H) &
    (<A, B, C, D, E, F, G, H, I>(
      a: 8,
      b: (x: A) => (x: B) => (x: C) => (x: D) => (x: E) => (x: F) => (x: G) => (x: H) => I
    ) => (a: A, b: B, c: C, d: D, e: E, f: F, g: G, h: H) => I);

  //TODO useWith

  // *Logic

  declare function allPass<F extends (...args: any) => any>(fns: ReadonlyArray<F>): F;

  declare function and<X, Y>(x: X): (y: Y) => X | Y;
  declare function and<X, Y>(x: X, y: Y): X | Y;

  declare function anyPass<F extends (...args: any) => any>(fns: ReadonlyArray<F>): F;

  declare function both<T, F extends (...args: Array<T>) => boolean>(x: F): (y: F) => F;
  declare function both<T, F extends (...args: Array<T>) => boolean>(x: F, y: F): F;

  // The following code is generated from
  // https://github.com/LoganBarnett/typedef-gen due to Flow not being able to
  // preserve the input function's form as a return type.
  //
  // Begin generated complement declaration.

  declare function complement< Fn extends () => boolean>(
    f: Fn
  ): Fn;

  declare function complement<A, Fn extends (x: A) => boolean>(
    f: Fn
  ): Fn;

  declare function complement<A, B, Fn extends (a: A, b: B) => boolean>(
    f: Fn
  ): Fn;

  declare function complement<A, B, C, Fn extends (a: A, b: B, c: C) => boolean>(
    f: Fn
  ): Fn;

  declare function complement<A, B, C, D, Fn extends (a: A, b: B, c: C, d: D) => boolean>(
    f: Fn
  ): Fn;

  declare function complement<A, B, C, D, E, Fn extends (a: A, b: B, c: C, d: D, e: E) => boolean>(
    f: Fn
  ): Fn;

  declare function complement<A, B, C, D, E, F, Fn extends (a: A, b: B, c: C, d: D, e: E, f: F) => boolean>(
    f: Fn
  ): Fn;

  declare function complement<A, B, C, D, E, F, G, Fn extends (a: A, b: B, c: C, d: D, e: E, f: F, g: G) => boolean>(
    f: Fn
  ): Fn;

  declare function complement<A, B, C, D, E, F, G, H, Fn extends (a: A, b: B, c: C, d: D, e: E, f: F, g: G, h: H) => boolean>(
    f: Fn
  ): Fn;

  declare function complement<A, B, C, D, E, F, G, H, I, Fn extends (a: A, b: B, c: C, d: D, e: E, f: F, g: G, h: H, i: I) => boolean>(
    f: Fn
  ): Fn;

  declare function complement<A, B, C, D, E, F, G, H, I, J, Fn extends (a: A, b: B, c: C, d: D, e: E, f: F, g: G, h: H, i: I, j: J) => boolean>(
    f: Fn
  ): Fn;
  // End generated complement declaration.

  declare function cond<A, B>(
    fns: ReadonlyArray<[
      (...r: Array<A>) => boolean,
      (...r: Array<A>) => B
    ]>
  ): (...r: Array<A>) => B;

  declare function defaultTo<T>(d: T): <V>(x: ?V) => V | T;
  declare function defaultTo<T, V>(d: T, x: ?V): V | T;

  declare function either<A, F extends (...args: Array<A>) => boolean>(x: F): (y: F) => F;
  declare function either<A, F extends (...args: Array<A>) => boolean>(x: F, y: F): F;

  declare function ifElse<A, B, C>(
    cond: (a: A) => boolean,
    f1: (a: A) => B,
    f2: (a: A) => C
  ): (a: A) => B | C;
  declare function ifElse<Args extends ReadonlyArray<unknown>, B, C>(
    cond: (...args: Args) => boolean
  ): ((
    f1: (...args: Args) => B
  ) => (f2: (...args: Args) => C) => (...args: Args) => B | C) &
    ((
      f1: (...args: Args) => B,
      f2: (...args: Args) => C
    ) => (...args: Args) => B | C);
  declare function ifElse<Args extends ReadonlyArray<unknown>, B, C>(
    cond: (...args: Args) => boolean,
    f1: (...args: Args) => B,
    f2: (...args: Args) => C
  ): (...args: Args) => B | C;

  declare function isEmpty<A>(x: ?ReadonlyArray<A> | { ... } | string): boolean;

  declare function not(x: boolean): boolean;

  declare function or<X, Y>(x: X): (y: Y) => X | Y;
  declare function or<X, Y>(x: X, y: Y): X | Y;

  declare var pathSatisfies: CurriedFunction3<
    UnaryPredicateFn<unknown>,
    ReadonlyArray<string | number>,
    { ... },
    boolean
  >;

  declare type HasProp<K extends string, V> = Readonly<{ ...{ [P in K]: V }, ... }>;
  declare function propSatisfies<V>(
    cond: (x: V) => boolean,
  ): (<const K extends string>(prop: K) => (o: HasProp<K, V>) => boolean) &
    (<const K extends string>(prop: K, o: HasProp<K, V>) => boolean);
  declare function propSatisfies<V, const K extends string>(
    cond: (x: V) => boolean,
    prop: K,
  ): (o: HasProp<K, V>) => boolean;
  declare function propSatisfies<T, K extends keyof T>(
    cond: (x: T[K]) => boolean,
    prop: K,
    o: T
  ): boolean;

  declare function unless<S, V>(
    pred: UnaryPredicateFn<S>,
  ): ((fn: (x: S) => V) => (x: S) => S | V) &
    ((fn: (x: S) => V, x: S) => S | V);
  declare function unless<S, V>(pred: UnaryPredicateFn<S>, fn: (x: S) => V): (x: S) => S | V;
  declare function unless<S, V>(pred: UnaryPredicateFn<S>, fn: (x: S) => V, x: S): S | V;

  declare function until<T>(
    pred: UnaryPredicateFn<T>,
  ): ((fn: (x: T) => T) => (x: T) => T) &
    ((fn: (x: T) => T, x: T) => T);
  declare function until<T>(
    pred: UnaryPredicateFn<T>,
    fn: (x: T) => T,
  ): (x: T) => T;
  declare function until<T>(
    pred: UnaryPredicateFn<T>,
    fn: (x: T) => T,
    x: T
  ): T;

  declare function when<S, V>(
    pred: UnaryPredicateFn<S>,
  ): ((fn: (x: S) => V) => (x: S) => S | V) &
    ((fn: (x: S) => V, x: S) => S | V);
  declare function when<S, V>(pred: UnaryPredicateFn<S>, fn: (x: S) => V): (x: S) => S | V;
  declare function when<S, V>(pred: UnaryPredicateFn<S>, fn: (x: S) => V, x: S): S | V;
  declare function when<T, V, S>(
    pred: UnaryPredicateFn<T>,
    fn: (x: S) => V,
    x: T | S
  ): T | V;
}
