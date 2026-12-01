import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const tmp = path.join(root, '.tmp')

function writeExec(name, batch) {
  const slim = batch.map((e) => ({
    nodeId: e.nodeId,
    name: e.name,
    description: e.description,
  }))
  const code = `const items = ${JSON.stringify(slim)};
const results = [];
for (const item of items) {
  const n = await figma.getNodeByIdAsync(item.nodeId);
  if (!n || !('description' in n)) {
    results.push({ nodeId: item.nodeId, name: item.name, ok: false });
    continue;
  }
  n.description = item.description;
  results.push({ nodeId: item.nodeId, name: item.name, ok: true, descLen: (n.description || '').length });
}
return { updated: results.filter((r) => r.ok).length, failed: results.filter((r) => !r.ok), results };
`
  fs.writeFileSync(path.join(tmp, name), code)
  console.log(`wrote ${name} (${code.length} chars)`)
}

for (const i of [0, 1, 2]) {
  const batch = JSON.parse(fs.readFileSync(path.join(tmp, `figma-docs-c${i}.json`), 'utf8'))
  writeExec(`figma-exec-c${i}.js`, batch)
}

const compositions = JSON.parse(
  fs.readFileSync(path.join(tmp, 'figma-docs-compositions.json'), 'utf8'),
)
writeExec('figma-exec-compositions.js', compositions)
