import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const tmp = path.join(root, '.tmp')
fs.mkdirSync(tmp, { recursive: true })

function descriptionFor(name) {
  const contract = JSON.parse(
    fs.readFileSync(path.join(root, 'src/contracts', `${name}.contract.json`), 'utf8'),
  )
  const d = contract.docs
  return [
    d.summary,
    '',
    'When to use:',
    ...d.whenToUse.map((x) => `- ${x}`),
    '',
    'When not to:',
    ...d.whenNotToUse.map((x) => `- ${x}`),
    '',
    'A11y:',
    ...d.a11y.map((x) => `- ${x}`),
    '',
    'Do:',
    ...d.do.map((x) => `- ${x}`),
    '',
    "Don't:",
    ...d.dont.map((x) => `- ${x}`),
  ].join('\n')
}

for (const name of ['Button', 'InputField', 'Header']) {
  const text = descriptionFor(name)
  fs.writeFileSync(path.join(tmp, `figma-desc-${name}.txt`), `${text}\n`, 'utf8')
  console.log(name, text.length)
}
