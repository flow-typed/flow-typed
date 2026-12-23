/* @flow */
/*eslint-disable no-undef, no-unused-vars, no-console*/
import { partial } from "ramda";

// --- Partial ---
const method1 = (foo: string, bah: number, baz: boolean) => baz;

const partial1: (a: number, b: boolean) => boolean = partial(method1, ["foo"]);
const partial2: boolean = partial(method1, ["foo"])(4, true);
// $FlowExpectedError[incompatible-type]
const partial3 = partial(method1, [4]);
const partial4: boolean = partial(method1, ["foo", 4])(true);
const partial5: boolean = partial(method1, ["foo", 4, true])();

// Functions produced from partial are not curried.
// $FlowExpectedError[incompatible-type]
const partial6 = partial(method1, ["foo"])(4);
