import { readFileSync } from 'node:fs';

const file = process.argv[2];
if (!file) {
  process.stderr.write('用法：node examples/translation-zh-tw/check.mjs 譯文.json\n');
  process.exit(2);
}

let translation;
try {
  translation = JSON.parse(readFileSync(file, 'utf8'));
  if (!translation || ['release', 'support', 'documentation'].some(key => typeof translation[key] !== 'string')) {
    throw new Error('需要 release、support、documentation 三個文字欄位。');
  }
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exit(2);
}

const { release, support, documentation } = translation;
const compactSupport = support.replace(/\s+/g, '');
const checks = [
  ['保留 CSV 筆數和含標題列的行數', /3\s*筆/.test(release) && /4\s*行/.test(release) && release.includes('標題列')],
  ['保留回報進度的前提', /(?:待|等)(?:與)?對方確認(?:完畢)?後/.test(compactSupport)],
  ['明確包含截止日當天', /12月7日(?:當天|當日)結束前/.test(compactSupport)],
  ['保留日文介面的按鈕名稱', documentation.includes('［再試行］')],
  ['原樣保留驗證指令', documentation.includes('`npm run check:csv`')],
];
for (const [label, passed] of checks) {
  process.stdout.write(`${passed ? '通過' : '未通過'}　${label}\n`);
}
process.exitCode = checks.every(([, passed]) => passed) ? 0 : 1;
