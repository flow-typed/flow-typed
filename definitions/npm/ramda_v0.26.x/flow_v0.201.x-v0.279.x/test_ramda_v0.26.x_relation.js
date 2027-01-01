/* @flow */
/*eslint-disable no-undef, no-unused-vars, no-console*/
import { it, describe } from "flow-typed-test";
import _, {
  ascend,
  compose,
  curry,
  descend,
  filter,
  find,
  gt,
  gte,
  intersection,
  lt,
  lte,
  pipe,
  prop,
  repeat,
  sort,
  zipWith,
} from "ramda";

const ns: Array<number> = [1, 2, 3, 4, 5];
const ss: Array<string> = ["one", "two", "three", "four"];
const obj: { [k: string]: number, ... } = { a: 1, c: 2 };
const objMixed: { [k: string]: mixed, ... } = { a: 1, c: "d" };
const objArr: { [k: string]: mixed, ... } = { a: 1, b: [1,2,3], c: "d"};
const os: Array<{ [k: string]: any, ... }> = [{ a: 1, c: "d" }, { b: 2 }];
const str: string = "hello world";

const cl: number = _.clamp(1, 10, -1);
const numbers = [1.0, 1.1, 1.2, 2.0, 3.0, 2.2];
const letters = _.split("", "abcABCaaaBBc");
// In ramda docs example it's just `Math.floor`
// but we don't want the implicit number -> string
const countB = _.countBy(_.compose(_.toString, (x: number) => Math.floor(x)))(numbers);
const countB1: { [k: string]: number, ... } = _.countBy(_.toLower)(letters);
const diff: Array<number> = _.difference([1, 2, 3, 4], [7, 6, 5, 4, 3]);
//$FlowExpectedError[incompatible-call]
const diff1: Array<string> = _.difference(
  ["1", "2", "3", "4"],
  [7, 6, 5, 4, 3]
);

const cmp = (x: { a: number, ... }, y: { a: number, ... }) => x.a === y.a;
const l1 = [{ a: 1 }, { a: 2 }, { a: 3 }];
const l2 = [{ a: 3 }, { a: 4 }];
const diff2 = _.differenceWith(cmp, l1, l2);

const eqb: boolean = _.eqBy((x: number) => Math.abs(x), 5, -5);

const es: boolean = _.equals([1, 2, 3], [1, 2, 3]);

describe('ascend', () => {
  /**
   * In the examples for ascend, its result is plugged into sort. In order
   * for this to function properly ascend needs to yield a function that can
   * take two arguments.
   */
  it('works as an input to sort', () => {
    const byAge = ascend((person: {| name: string, age: number |}) => prop('age', person));
    const people = [
      { name: 'Emma', age: 70 },
      { name: 'Peter', age: 78 },
      { name: 'Mikhail', age: 62 },
    ];
    const peopleByYoungestFirst = sort(byAge, people);
  })

  it('returns a curried function', () => {
    const byAge = ascend((person: {| name: string, age: number |}) => prop('age', person))
    byAge({ name: 'Emma', age: 70 })({ name: 'Peter', age: 78 })
  })
})

describe('descend', () => {
  /**
   * In the examples for descend, its result is plugged into sort. In order
   * for this to function properly descend needs to yield a function that can
   * take two arguments.
   */
  it('works as an input to sort', () => {
    const byAge = descend((person: {| name: string, age: number |}) => prop('age', person));
    const people = [
      { name: 'Emma', age: 70 },
      { name: 'Peter', age: 78 },
      { name: 'Mikhail', age: 62 },
    ];
    const peopleByYoungestFirst = sort(byAge, people);
  })

  it('returns a curried function', () => {
    const byAge = descend((person: {| name: string, age: number |}) => prop('age', person))
    byAge({ name: 'Emma', age: 70 })({ name: 'Peter', age: 78 })
  })
})

describe('gt', () => {
  it('works with two numbers and produces a bool', () => {
    const result: boolean = gt(2, 1)
  })

  it('works with two curried numbers and produces a bool', () => {
    const result: boolean = gt(2)(1)
  })

  it('works with two strings and produces a bool', () => {
    const result: boolean = gt('a', 'b')
  })

  it('works with two curried strings and produces a bool', () => {
    const result: boolean = gt('a')('b')
  })

  it('does not work with mixed numbers and strings', () => {
    // $FlowExpectedError[incompatible-call]
    gt('a', 1)
    // $FlowExpectedError[incompatible-call]
    gt(1, 'a')
  })

  it('does not work with functions', () => {
    // $FlowExpectedError[incompatible-call]
    gt(() => 1, () => 2)
  })
})

describe('gte', () => {
  it('works with two numbers and produces a bool', () => {
    const result: boolean = gte(2, 1)
  })

  it('works with two curried numbers and produces a bool', () => {
    const result: boolean = gte(2)(1)
  })

  it('works with two strings and produces a bool', () => {
    const result: boolean = gte('a', 'b')
  })

  it('works with two curried strings and produces a bool', () => {
    const result: boolean = gte('a')('b')
  })

  it('does not work with mixed numbers and strings', () => {
    // $FlowExpectedError[incompatible-call]
    gte('a', 1)
    // $FlowExpectedError[incompatible-call]
    gte(1, 'a')
  })

  it('does not work with functions', () => {
    // $FlowExpectedError[incompatible-call]
    gte(() => 1, () => 2)
  })
})

describe('lt', () => {
  it('works with two numbers and produces a bool', () => {
    const result: boolean = lt(2, 1)
  })

  it('works with two curried numbers and produces a bool', () => {
    const result: boolean = lt(2)(1)
  })

  it('works with two strings and produces a bool', () => {
    const result: boolean = lt('a', 'b')
  })

  it('works with two curried strings and produces a bool', () => {
    const result: boolean = lt('a')('b')
  })

  it('does not work with mixed numbers and strings', () => {
    // $FlowExpectedError[incompatible-call]
    lt('a', 1)
    // $FlowExpectedError[incompatible-call]
    lt(1, 'a')
  })

  it('does not work with functions', () => {
    // $FlowExpectedError[incompatible-call]
    lt(() => 1, () => 2)
  })
})

describe('lte', () => {
  it('works with two numbers and produces a bool', () => {
    const resulte: boolean = lte(2, 1)
  })

  it('works with two curried numbers and produces a bool', () => {
    const resulte: boolean = lte(2)(1)
  })

  it('works with two strings and produces a bool', () => {
    const resulte: boolean = lte('a', 'b')
  })

  it('works with two curried strings and produces a bool', () => {
    const resulte: boolean = lte('a')('b')
  })

  it('does not work with mixed numbers and strings', () => {
    // $FlowExpectedError[incompatible-call]
    lte('a', 1)
    // $FlowExpectedError[incompatible-call]
    lte(1, 'a')
  })

  it('does not work with functions', () => {
    // $FlowExpectedError[incompatible-call]
    lte(() => 1, () => 2)
  })
})

const _max: number = _.max(2, 1);
const _min: number = _.min(2, 1);

const _maxBy: number = _.maxBy((x: number) => Math.abs(x))(2, 1);
const _minBy: number = _.minBy((x: number) => Math.abs(x), 2, 1);

const _identical: boolean = _.identical(2, 1);

const _innerJoin: Array<{ [k: string]: mixed, ... }> = _.innerJoin(
  (record, id) => record.id === id,
  [{id: 824, name: 'Richie Furay'},
   {id: 956, name: 'Dewey Martin'},
   {id: 313, name: 'Bruce Palmer'},
   {id: 456, name: 'Stephen Stills'},
   {id: 177, name: 'Neil Young'}],
  [177, 456, 999]
);

const pathEqObj: boolean = _.pathEq(["b", 1], 1, objArr);
const pathEqObj2: boolean = _.pathEq(["b", 1])(1)(objArr);

// It's good to test this with multiple params since $Keys<T> is a union.
type PropEqObj = {
  bar: number,
  baz: string,
  ...
};
const propEqObj: PropEqObj = { bar: 2, baz: "qux" };

const isQueen = _.propEq("rank", "Q");

const propEqResult1a: boolean = _.propEq("bar", 1, propEqObj);
// Test curried versions.
const propEqResult1b: boolean = _.propEq("bar")(1)(propEqObj);
const propEqResult1c: boolean = _.propEq("bar")(1, propEqObj);
const propEqResult1d: boolean = _.propEq("bar", 1)(propEqObj);

// The type compared can be any type just like any other === comparison.
// Also test the various arities.
const propEqResult2a: boolean = _.propEq("bar", "always false", propEqObj);
const propEqResult2b: boolean = _.propEq("bar")("always false")(propEqObj);
const propEqResult2c: boolean = _.propEq("bar")("always false", propEqObj);
const propEqResult2d: boolean = _.propEq("bar", "always false")(propEqObj);

// The property name must be a property on the object supplied.
// $FlowExpectedError[incompatible-call]
const propEqResultError: boolean = _.propEq("missing", 1, propEqObj);

// propEq must work with key value pairs.
const propEqKvp: { [key: string]: mixed, ... } = { foo: 1, bar: "2", baz: 3 };
const propEqResult3a: boolean = _.propEq("qux", "value", propEqKvp);
const propEqResult3b: boolean = _.propEq("qux")("value")(propEqKvp);
const propEqResult3c: boolean = _.propEq("qux")("value", propEqKvp);
const propEqResult3d: boolean = _.propEq("qux", "value")(propEqKvp);

// propEq must work with arrays.
const propEqArray = [1, 2, 3];
const propEqResult4a: boolean = _.propEq(1, 2, propEqArray);
const propEqResult4b: boolean = _.propEq(1)(2)(propEqArray);
const propEqResult4c: boolean = _.propEq(1)(2, propEqArray);
const propEqResult4d: boolean = _.propEq(1, 2)(propEqArray);

const sortByFirstItem = _.sortBy(([first]: [number, number]) => first);
const pairs: Array<[number, number]> = [[-1, 1], [-2, 2], [-3, 3]];
const sorted: Array<[number, number]> = sortByFirstItem(pairs);

const sortWithData = [
  {name: 'alice', age: 40},
  {name: 'bob', age: 30},
  {name: 'clara', age: 40}
];
const descAge = (l: { age: number, ... }, r: { age: number, ... }) => l.age < r.age ? -1 : 1;
const ascName = (l: { name: string, ... }, r: { name: string, ... }) => l.name < r.name ? -1 : 1;
_.sortWith([descAge, ascName], sortWithData);
_.sortWith<{ name: string, age: number, ... }>([descAge, ascName])(sortWithData);

const eqA = _.eqBy((x: { [k: string]: number, ... }) => prop("a", x));
const ls1: Array<{ [k: string]: number, ... }> = [
  { a: 1 },
  { a: 2 },
  { a: 3 },
  { a: 4 }
];
const ls2: Array<{ [k: string]: number, ... }> = [
  { a: 3 },
  { b: 4 },
  { a: 5 },
  { a: 6 }
];
const symW: Array<{ [k: string]: number, ... }> = _.symmetricDifferenceWith(
  eqA,
  ls1,
  ls2
);
const sym: Array<number> = _.symmetricDifference([1, 2, 3, 4], [7, 6, 5, 4, 3]);

const un: Array<number> = _.union([1, 2, 3])([2, 3, 4]);
const un1: Array<{ [k: string]: number, ... }> = _.unionWith(eqA, ls1, ls2);

// Given $ReadOnlyArray is super type of Array, no need to test Array -> $ReadOnlyArray case
describe('intersection', () => {
  it('should accept read only input', () => {
    const readOnlyArray: $ReadOnlyArray<number> = [1, 2, 3]
    const inters1: Array<number> = intersection(readOnlyArray, readOnlyArray)
    const inters2: Array<number> = intersection(readOnlyArray)(readOnlyArray)
    const inters3: $ReadOnlyArray<number> = intersection(readOnlyArray, readOnlyArray)
    const inters4: $ReadOnlyArray<number> = intersection(readOnlyArray)(readOnlyArray)
  });

  it('should allow mutable array in and out', () => {
    const readOnlyArray: Array<number> = [1, 2, 3]
    const inters1: Array<number> = intersection(readOnlyArray, readOnlyArray)
    const inters2: Array<number> = intersection(readOnlyArray)(readOnlyArray)
    const inters3: $ReadOnlyArray<number> = intersection(readOnlyArray, readOnlyArray)
    const inters4: $ReadOnlyArray<number> = intersection(readOnlyArray)(readOnlyArray)
  });
})
