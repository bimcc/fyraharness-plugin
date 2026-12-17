declare module 'node:crypto' {
  export function randomBytes(size: number): { toString(encoding?: 'hex' | 'base64'): string }
}

declare module 'node:fs' {
  export function existsSync(path: string): boolean
  export function mkdirSync(path: string, options?: { recursive?: boolean }): string | undefined
  export function readFileSync(path: string, encoding: 'utf8'): string
  export function renameSync(oldPath: string, newPath: string): void
  export function rmSync(path: string, options?: { force?: boolean; recursive?: boolean }): void
  export function writeFileSync(path: string, data: string, encoding?: 'utf8'): void
}

declare module 'node:path' {
  export function isAbsolute(path: string): boolean
  export function join(...paths: string[]): string
  export function relative(from: string, to: string): string
  export function resolve(...paths: string[]): string
}
