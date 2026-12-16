#!/usr/bin/env node
/**
 * ADR-0001 v2.0 법적 문서 초안 검사 — `npm run check:adr0001`
 *  1) 5종(terms-v3 · terms-caregiver-v2 · privacy-caregiver-v2 · ecommerce-notice-v2 · privacy-v3)이 status=draft 이고 금칙어가 없는지
 *     (모듈 로드 시 assertAdr0001Draft 가 실행된다)
 *  2) 초안끼리의 조문 참조(「서비스 이용약관」 제N조, 간병인 이용약관 제N조, 같은 문서 안의 제N조)가 실제 조문을 가리키는지
 *  3) 어떤 페이지(src/app, src/components)도 초안 모듈을 import 하지 않는지 — G1 전 공개 방지
 *  4) 남은 결정 대기 표시(TODO(ADR-0001:Gn), [… — Gn 이후 기재]) 목록 출력(실패 아님)
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadContent } from './lib/load-content.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let fail = false;

const DRAFTS = {
  terms: { label: '이용약관 v2.0', mod: 'terms-v3', meta: 'TERMS_META' },
  termsCaregiver: { label: '간병인 이용약관 v2.0', mod: 'terms-caregiver-v2', meta: 'CAREGIVER_TERMS_META' },
  privacyCaregiver: { label: '간병인 개인정보처리방침 v2.0', mod: 'privacy-caregiver-v2', meta: 'CAREGIVER_PRIVACY_META', noSelf: true },
  ecommerce: { label: '전자상거래 고지 v2.0', mod: 'ecommerce-notice-v2', meta: 'ECOMMERCE_META' },
  privacy: { label: '개인정보처리방침(통합) v2.0', mod: 'privacy-v3', meta: 'PRIVACY_META' },
};

const articlesOf = (m) => {
  for (const v of Object.values(m)) if (Array.isArray(v) && v[0]?.articles) return v.flatMap((c) => c.articles);
  return [];
};
const textOf = (arts) => arts.map((a) => [a.body, a.bodyAfter, ...(a.table?.rows?.flat() || [])].filter(Boolean).join('\n')).join('\n');

// 1) 로드 + 상태
const meta = await loadContent('legal-meta-adr0001');
const loaded = {};
for (const [k, d] of Object.entries(DRAFTS)) {
  try {
    const m = await loadContent(d.mod);
    const md = m[d.meta];
    const arts = articlesOf(m);
    d.status = md.status;
    loaded[k] = { arts, text: textOf(arts), nums: new Set(arts.map((a) => (a.title.match(/^제(\d+)조/) || [])[1]).filter(Boolean).map(Number)) };
    console.log(`✓ ${d.label.padEnd(22)} status=${md.status} · 조문 ${arts.length}개 · 공고 ${md.announcedAt} · 시행 ${md.effectiveAt}`);
  } catch (e) { console.error(`✖ ${d.label}: ${e.message}`); fail = true; }
}

// 2) 조문 참조
const refs = [
  { re: /「?서비스 이용약관」?\s*제(\d+)조/g, target: 'terms' },
  { re: /간병인 이용약관\s*제(\d+)조/g, target: 'termsCaregiver' },
];
const bad = [];
for (const [k, d] of Object.entries(DRAFTS)) {
  const doc = loaded[k];
  if (!doc) continue;
  const external = [];
  for (const r of refs) {
    for (const hit of doc.text.matchAll(r.re)) {
      external.push(hit.index);
      if (!loaded[r.target]?.nums.has(Number(hit[1]))) bad.push(`${d.label}: "${hit[0]}" → ${DRAFTS[r.target].label} 에 없음`);
    }
  }
  if (d.noSelf || !doc.nums.size) continue;
  for (const hit of doc.text.matchAll(/(?<![「」\w])제(\d+)조(?!\s*\()/g)) {
    const before = doc.text.slice(Math.max(0, hit.index - 14), hit.index);
    if (/(약관|방침|고지|법|령|규칙)」?\s*$/.test(before) || /부칙|^제\d+조/.test(hit[0])) continue;   // 다른 문서·법령 조문
    if (external.some((i) => i <= hit.index && hit.index - i < 20)) continue;
    if (!doc.nums.has(Number(hit[1]))) bad.push(`${d.label}: 같은 문서 "${hit[0]}" 없음 (…${before}${hit[0]})`);
  }
}
if (bad.length) { console.error('✖ 조문 참조 오류:\n   ' + bad.join('\n   ')); fail = true; }
else console.log('✓ 초안 간 조문 참조 OK');

// 3) 페이지에서 import 금지
const walk = (p, out = []) => {
  if (!fs.existsSync(p)) return out;
  if (fs.statSync(p).isDirectory()) { fs.readdirSync(p).forEach((f) => walk(path.join(p, f), out)); return out; }
  if (/\.(js|jsx|mjs|ts|tsx)$/.test(p)) out.push(p);
  return out;
};
// draft 인 문서만 공개 금지(공고된 문서는 페이지가 import 한다)
const draftMods = Object.values(DRAFTS).filter((d) => d.status === 'draft').map((d) => d.mod);
const importRe = draftMods.length ? new RegExp(`content/(${draftMods.join('|')})['"]`) : /$^/;
const leaks = [...walk(path.join(root, 'src/app')), ...walk(path.join(root, 'src/components'))].filter((p) => importRe.test(fs.readFileSync(p, 'utf8')));
if (leaks.length) { console.error('✖ draft 문서를 페이지가 import 합니다(공고 전 공개 금지):\n   ' + leaks.map((p) => path.relative(root, p)).join('\n   ')); fail = true; }
else console.log(`✓ 공개 페이지에서 draft 문서 import 0건 (draft: ${draftMods.join(', ') || '없음'})`);

// 4) 결정 대기 목록
const pending = {};
for (const [k, d] of Object.entries(DRAFTS)) {
  if (!loaded[k]) continue;
  const src = fs.readFileSync(path.join(root, 'src/content', `${d.mod}.js`), 'utf8');
  pending[d.label] = [...new Set([...meta.adr0001Pending([loaded[k].text]), ...(src.match(/TODO\(ADR-0001:G\d\)/g) || [])])];
}
console.log('ℹ 결정 대기(G1~G6 — 사람이 정함):');
for (const [label, items] of Object.entries(pending)) console.log(`   - ${label}: ${items.join(', ') || '없음'}`);

process.exit(fail ? 1 : 0);
