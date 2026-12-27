/**
 * decode-b64.mjs — 构建前资产解码
 *
 * 背景：本仓库通过 GitHub MCP 工具推送，该通道无法传输二进制文件，
 * 因此字体等二进制资产以 .b64（纯 base64 文本）形式入库。
 * 本脚本在 dev / build 之前自动把 *.b64 还原为原始二进制文件。
 *
 * 用法：node scripts/decode-b64.mjs
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'fs'
import { join } from 'path'

const ROOT = process.cwd()
// 只扫描这些目录，避免遍历 node_modules
const SCAN_DIRS = ['public', 'assets', 'docs']
const EXT = '.b64'

let count = 0

function decode(dir) {
  if (!existsSync(dir)) return
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) {
      decode(full)
    } else if (entry.endsWith(EXT)) {
      const target = full.slice(0, -EXT.length)
      const b64 = readFileSync(full, 'utf8').replace(/\s+/g, '')
      writeFileSync(target, Buffer.from(b64, 'base64'))
      console.log(`[decode-b64] ${target}`)
      count++
    }
  }
}

for (const d of SCAN_DIRS) decode(join(ROOT, d))

console.log(`[decode-b64] 完成，共解码 ${count} 个文件`)
if (count === 0) console.log('[decode-b64] 未发现 .b64 文件（可能已解码或无需字体）')
