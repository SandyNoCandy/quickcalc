let entry = '0', left = null, op = '', fresh = false
const operations = {
  '+': (a,b) => a+b,
  '-': (a,b) => a-b,
  '*': (a,b) => a*b,
  '/': (a,b) => a/b
}
const labels = {'*':'×','/':'÷','-':'−',Backspace:'⌫'}
const format = n => Number.isFinite(n) ? String(+n.toPrecision(12)) : 'Error'

function press(key) {
  if (key === 'AC' || entry === 'Error') {
    entry = '0'
    left = null
    op = ''
    fresh = false
    if (!/^[0-9.]$/.test(key)) return entry
  }
  if (/^[0-9.]$/.test(key)) {
    if (fresh) entry = '0'
    fresh = false
    if (key === '.') {
      if (!entry.includes('.') && !entry.includes('e')) entry += '.'
    } else if (entry.replace(/\D/g,'').length < 12 && !entry.includes('e')) {
      entry = entry.replace(/^(-?)0$/, '$1') + key
    }
  } else if (key === 'Backspace' && !fresh) {
    entry = entry.includes('e') ? '0' : entry.slice(0,-1)
    if (!entry || entry === '-') entry = '0'
  } else if (key === '±') {
    if (fresh && op) entry = '0'
    entry = entry.startsWith('-') ? entry.slice(1) : '-' + entry
    fresh = false
  } else if (key === '%') {
    if (!fresh || !op) {
      entry = format(+entry / 100)
      fresh = false
    }
  } else if (Object.hasOwn(operations,key) || key === '=') {
    if (op && fresh) {
      if (key !== '=') op = key
      return entry
    }
    if (op) entry = format(operations[op](left,+entry))
    op = key === '=' || entry === 'Error' ? '' : key
    left = op ? +entry : null
    fresh = true
  }
  return entry
}

if (typeof document === 'undefined') module.exports = press
else {
  const screen = document.querySelector('output')
  function render(key) {
    screen.textContent = press(key)
    screen.classList.toggle('short',entry.length <= 9)
    document.querySelector('small').textContent = op ? left + ' ' + (labels[op] || op) : ''
  }
  for (const key of ['AC','Backspace','%','/',...'789*456-123+','±','0','.','=']) {
    const button = document.createElement('button')
    button.textContent = labels[key] || key
    if (key === 'Backspace') button.ariaLabel = 'Backspace'
    button.onclick = () => render(key)
    document.querySelector('section').append(button)
  }
  document.addEventListener('keydown',event => {
    if (event.ctrlKey || event.altKey || event.metaKey) return
    const key = ({Enter:'=',Escape:'AC',Delete:'AC'})[event.key] || event.key
    if (/^[0-9.+*/%=-]$/.test(key) || ['AC','Backspace'].includes(key)) {
      event.preventDefault()
      render(key)
    }
  })
}
