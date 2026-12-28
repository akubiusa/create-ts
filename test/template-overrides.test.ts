import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const nodejsDir = path.join(import.meta.dirname, '..', 'templates', 'nodejs')
const variants = ['base', 'config-batch', 'discord-bot', 'fastify']

function readTemplateFile(dir: string, file: string): string {
  return readFileSync(path.join(nodejsDir, dir, file), 'utf8')
}

describe('dependency overrides in the templates', () => {
  it('are present and identical in every pnpm-workspace.yaml', () => {
    const blocks = ['common', ...variants].map(
      (dir) =>
        /^overrides:\n(?: {2}.*\n)+/m.exec(
          readTemplateFile(dir, 'pnpm-workspace.yaml')
        )?.[0]
    )

    expect(blocks[0]).toContain("'minimatch@")
    expect(blocks[0]).toContain("'glob@")
    expect(new Set(blocks).size).toBe(1)
  })

  it.each(variants)(
    'keeps minimatch 9 / 10 and glob 10 / 13 out of the %s lockfile',
    (dir) => {
      expect(readTemplateFile(dir, 'pnpm-lock.yaml')).not.toMatch(
        /(minimatch@(9|10)|glob@(10|13))\./
      )
    }
  )
})
