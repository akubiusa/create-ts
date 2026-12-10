import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const commonDir = path.join(import.meta.dirname, '..', 'templates', 'nodejs', 'common')

function readCommon(file: string): string {
  return readFileSync(path.join(commonDir, file), 'utf8')
}

describe('pnpm version pins in the common template', () => {
  it('uses the same pnpm version in the Dockerfile image tag and the devcontainer', () => {
    const imageTag = /^FROM ghcr\.io\/pnpm\/pnpm:(\d+\.\d+\.\d+)-alpine AS pnpm$/m.exec(
      readCommon('Dockerfile')
    )
    const devcontainer = /npm install -g pnpm@(\d+\.\d+\.\d+)/.exec(
      readCommon('.devcontainer/devcontainer.json')
    )

    expect(imageTag).not.toBeNull()
    expect(devcontainer).not.toBeNull()
    expect(imageTag?.[1]).toBe(devcontainer?.[1])
  })
})
