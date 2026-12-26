// @flow
import Parse from 'parse/node'

const parseObject = new Parse.Object('Test')
// $FlowExpectedError[incompatible-type]
parseObject.get(false)
