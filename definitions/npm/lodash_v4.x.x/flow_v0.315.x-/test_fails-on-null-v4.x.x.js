// @flow
import debounce from "lodash/debounce";
import memoize from "lodash/memoize";
import tap from "lodash/tap";
import thru from "lodash/thru";
import after from "lodash/after";
import ary from "lodash/ary";
import before from "lodash/before";
import bind from "lodash/bind";
import curry from "lodash/curry";
import curryRight from "lodash/curryRight";
import defer from "lodash/defer";
import delay from "lodash/delay";
import flip from "lodash/flip";
import negate from "lodash/negate";
import partial from "lodash/partial";
import once from "lodash/once";
import partialRight from "lodash/partialRight";
import rearg from "lodash/rearg";
import rest from "lodash/rest";
import spread from "lodash/spread";
import throttle from "lodash/throttle";
import unary from "lodash/unary";
// These tests are generated with modified script from this issue:
// https://github.com/flowtype/flow-typed/issues/1639

//$FlowExpectedError[incompatible-type]
after(null, null);
//$FlowExpectedError[extra-arg]
//$FlowExpectedError[incompatible-type]
ary(null, null, null);
//$FlowExpectedError[incompatible-type]
before(null, null);
//$FlowExpectedError[incompatible-type]
bind();
//$FlowExpectedError[incompatible-type]
curry(null, null, null);
//$FlowExpectedError[extra-arg]
//$FlowExpectedError[incompatible-type]
curryRight(null, null, null);
//$FlowExpectedError[incompatible-type]
debounce(null, null, null);
//$FlowExpectedError[incompatible-type]
defer();
//$FlowExpectedError[incompatible-type]
delay();
//$FlowExpectedError[incompatible-type]
flip(null);
//$FlowExpectedError[incompatible-type]
memoize(null, null);
//$FlowExpectedError[incompatible-type]
negate(null);
//$FlowExpectedError[incompatible-type]
once(null);
//$FlowExpectedError[incompatible-type]
partial(null, null);
//$FlowExpectedError[incompatible-type]
partialRight(null, null);
//$FlowExpectedError[incompatible-type]
rearg(null, null);
//$FlowExpectedError[incompatible-type]
rest(null, null);
//$FlowExpectedError[extra-arg]
spread(null, null);
//$FlowExpectedError[incompatible-type]
tap(null, null);
//$FlowExpectedError[incompatible-type]
throttle(null, null, null);
//$FlowExpectedError[incompatible-type]
thru(null, null);
//$FlowExpectedError[incompatible-type]
unary(null);
