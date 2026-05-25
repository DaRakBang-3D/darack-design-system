#!/usr/bin/env node
/**
 * Lists all shadcn components in src/components/ui/ and shows whether
 * each one has a matching custom override in src/custom/.
 *
 * Usage: npm run list
 */
import { existsSync, readdirSync } from 'node:fs'
import { join, basename, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const PKG_ROOT   = join(dirname(fileURLToPath(import.meta.url)), '..')
const UI_DIR     = join(PKG_ROOT, 'src', 'components', 'ui')
const CUSTOM_DIR = join(PKG_ROOT, 'src', 'custom')

if (!existsSync(UI_DIR)) {
  console.log('No shadcn components found in src/components/ui/')
  process.exit(0)
}

const uiFiles = readdirSync(UI_DIR)
  .filter(f => f.endsWith('.tsx') || f.endsWith('.ts'))
  .map(f => basename(f, f.endsWith('.tsx') ? '.tsx' : '.ts'))
  .sort()

const customDirs = existsSync(CUSTOM_DIR)
  ? readdirSync(CUSTOM_DIR).filter(d => existsSync(join(CUSTOM_DIR, d, 'index.tsx')))
  : []

function toPascalCase(str) {
  return str.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('')
}

const COL = 28
console.log('\n  Component'.padEnd(COL) + 'shadcn  custom')
console.log('  ' + '─'.repeat(COL + 14))

for (const name of uiFiles) {
  const pascal     = toPascalCase(name)
  const hasCustom  = customDirs.includes(pascal)
  const shadcnMark = '  ✓      '
  const customMark = hasCustom ? '✓' : '·'
  console.log(`  ${name.padEnd(COL)}${shadcnMark}${customMark}`)
}

console.log()
console.log(`  ${uiFiles.length} shadcn component(s), ${customDirs.length} customized\n`)
