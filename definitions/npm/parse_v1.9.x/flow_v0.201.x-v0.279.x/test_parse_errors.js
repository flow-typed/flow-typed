// @flow
import Parse from 'parse/node'

const parseObject = new Parse.Object('Test')
// $FlowExpectedError[incompatible-call]
parseObject.get(false)
