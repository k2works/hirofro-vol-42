import { watch, series } from 'gulp'
import shell from 'gulp-shell'

// 基本タスク
export const test = shell.task(['npm run test'])
export const coverage = shell.task(['npm run test:coverage'])
export const lint = shell.task(['npm run lint'])
export const lintFix = shell.task(['npm run lint:fix'])
export const format = shell.task(['npm run format'])
export const formatCheck = shell.task(['npm run format:check'])
export const build = shell.task(['npm run build'])
export const dev = shell.task(['npm run dev'])

// 複合タスク
export const checkAndFix = series(lintFix, format, test)

// ファイル監視タスク（Guard機能）
export function guard() {
  console.log('🔍 Guard is watching for file changes...')
  console.log('Files will be automatically linted, formatted, and tested on change.')
  watch('src/**/*.ts', series(lintFix, format, test))
  watch('**/*.test.ts', series(test))
}

// ファイル監視タスク
export function watchFiles() {
  watch('src/**/*.ts', series(formatCheck, lint, test))
  watch('**/*.test.ts', series(test))
}

// デフォルトタスク
export default series(checkAndFix, guard)

// ウォッチタスクのエイリアス
export { watchFiles as watch }
