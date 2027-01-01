/* @flow */

import { Observable } from "rxjs";

const numbers: Observable<number> = Observable.of(1, 2, 3);

const merged: Observable<number> = Observable.of(numbers, numbers).mergeAll();
const mergedConcurrent: Observable<number> = Observable.of(numbers, numbers).mergeAll(2);
