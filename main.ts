const { readdirSync, readFileSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')
const source = process.env.MAKEFUN_INPUT_DIR ?? '/input'
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
const name = readdirSync(source).find(item => item.endsWith('.in'))
const destination = join(target, name.slice(0, -3) + '.out')
const rows = readFileSync(join(source, name), 'utf8').replace(/\n$/, '').split('\n')

function check(row) {
  const expected = []
  for (const symbol of row) {
    if (symbol === '(') expected.push(')')
    else if (symbol === '[') expected.push(']')
    else if (symbol === '{') expected.push('}')
    else if (')]}'.includes(symbol) && symbol !== expected.pop()) return false
  }
  return expected.length === 0
}

writeFileSync(destination, rows.map(check).join('\n') + '\n')
