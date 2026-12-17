// Exports the design tokens in src/app/globals.css (:root) to design-tokens.json,
// in the W3C Design Tokens format (importable in Figma via Tokens Studio).
// Run: bun run tokens

import { readFileSync, writeFileSync } from 'node:fs'

const css = readFileSync(new URL('../src/app/globals.css', import.meta.url), 'utf8')
const root = css.match(/:root\s*{([\s\S]*?)\n}/)?.[1]
if (!root) throw new Error(':root block not found in globals.css')

// name → [group, $type]
const GROUPS = [
  [/^color-/, 'color', 'color'],
  [/^font-family/, 'font-family', 'fontFamily'],
  [/^font-weight-/, 'font-weight', 'fontWeight'],
  [/^text-/, 'font-size', 'dimension'],
  [/^tracking-/, 'letter-spacing', 'dimension'],
  [/^leading-/, 'line-height', 'dimension'],
  [/^space-/, 'spacing', 'dimension'],
  [/^radius-/, 'radius', 'dimension'],
  [/^shadow-/, 'shadow', 'shadow'],
  [/^(page-|container-|grid-)/, 'layout', 'dimension'],
  [/^ease-/, 'motion', 'cubicBezier'],
  [/^duration-/, 'motion', 'duration'],
]

const tokens = {}
for (const m of root.matchAll(/--([a-z0-9-]+):\s*([^;]+);(?:\s*\/\*\s*(.*?)\s*\*\/)?/g)) {
  const [, name, rawValue, note] = m
  const group = GROUPS.find(([re]) => re.test(name))
  if (!group) continue
  const [, groupName, type] = group
  let value = rawValue.trim()
  if (type === 'fontFamily') value = value.includes('--font-inter') || value.includes('--font-family') ? 'Inter' : value
  if (type === 'fontWeight') value = Number(value)
  if (type === 'cubicBezier') value = value.match(/[\d.]+/g).map(Number)
  const token = { $type: type, $value: value }
  if (note) token.$description = note
  ;(tokens[groupName] ??= {})[name] = token
}

const out = {
  $description: 'rodrigoestevam.co design tokens. Generated from src/app/globals.css — do not edit by hand; run `bun run tokens`. See DESIGN_SYSTEM.md.',
  ...tokens,
}
writeFileSync(new URL('../design-tokens.json', import.meta.url), JSON.stringify(out, null, 2) + '\n')
console.log(`design-tokens.json: ${Object.values(tokens).reduce((n, g) => n + Object.keys(g).length, 0)} tokens`)
