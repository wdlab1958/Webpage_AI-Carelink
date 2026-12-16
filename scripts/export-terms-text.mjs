#!/usr/bin/env node
/**
 * 약관 본문을 평문으로 내보내 앱(backend/legal, docs/legal)과 동기화한다.
 *   node scripts/export-terms-text.mjs [앱 저장소 경로]             → 현행 v1.1(terms-v2.js) → terms_of_service_v1.1.txt
 *   node scripts/export-terms-text.mjs [앱 저장소 경로] --adr0001   → v2.0 초안(terms-v3.js) → terms_of_service_v2.0.txt
 *     (ADR-0001 초안. 파일만 만든다 — 앱 DB 활성화는 G1 후 seed_legal_terms.py 에서)
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadContent } from './lib/load-content.mjs';
const here = path.dirname(new URL(import.meta.url).pathname);
const args = process.argv.slice(2);
const adr0001 = args.includes('--adr0001');
const [modName, fileName] = adr0001 ? ['terms-v3', 'terms_of_service_v2.0.txt'] : ['terms-v2', 'terms_of_service_v1.1.txt'];
const mod = await loadContent(modName);
const text = mod.toPlainText();
if (/\{\{|NOTE:/.test(text)) { console.error('자리표시자 잔존'); process.exit(1); }
const app = args.find((a) => !a.startsWith('--')) || path.join(here, '../../AiCarelink');
for (const rel of [`backend/legal/${fileName}`, `docs/legal/${fileName}`]) {
  const out = path.join(app, rel); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, text + '\n');
  console.log('→', out, text.length, 'chars');
}
