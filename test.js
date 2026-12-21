const press = require('./calc')
const assert = require('node:assert/strict')
for (const [keys,result] of [
  ['.1+.2=', '0.3'], ['12/4=', '3'], ['8/0=', 'Error'],
  ['8/0=7','7'], ['3+4*2=', '14'], ['9+-2=', '7'],
  ['25%', '0.25'], ['5*±2=', '-10'], ['1..2','1.2'],
  [['1','2','Backspace'],'1'], ['2+3=4','4']
]) {
  press('AC')
  assert.equal([...keys].map(press).at(-1),result)
}
