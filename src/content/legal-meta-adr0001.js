/**
 * ADR-0001(B2C 월정액 정보 제공 모델 전환) 법적 문서 v2.0 초안 공통 메타 — 2026-12-15 작성.
 *  • 대상 4종: 이용약관(terms-v3.js), 간병인 이용약관(terms-caregiver-v2.js), 간병인 개인정보처리방침(privacy-caregiver-v2.js),
 *    전자상거래 고지(ecommerce-notice-v2.js), 통합 개인정보처리방침(privacy-v3.js — v1.1 개정안 privacy-v2.js 기반, 2026-12-16 추가).
 *    현행 파일(terms-v2.js·privacy-v2.js 등)은 그대로 둔다(공고본·개정안 보존).
 *  • 상태는 항상 'draft'. 어떤 페이지도 이 파일들을 import 하지 않는다 → 공개 화면(www)과 앱 DB 에 노출되지 않는다.
 *  • 공고일·시행일은 내부 결재(G1) 전이므로 정하지 않는다. 아래 자리표시 문자열을 그대로 렌더링한다.
 *
 * ── 활성화 절차 (G1 결재 후 사람이 지시할 때만) ─────────────────────────────────────────────
 *  1. 아래 ADR0001_ANNOUNCED_AT·ADR0001_EFFECTIVE_AT 를 실제 날짜(YYYY-MM-DD)로 바꾸고, ADR0001_STATUS_CODE 를 'announced' 로.
 *     사전공지 기간: 회원에게 불리하거나 중요한 변경이므로 30일 이상(legal-meta LEGAL_MIN_NOTICE_DAYS) — 법무 확인.
 *  2. 본문의 TODO(ADR-0001:G2)·TODO(ADR-0001:G3)·TODO(ADR-0001:G4) 자리를 결정값으로 채운다
 *     (`grep -rn "ADR-0001:G" src/content` 가 0건이어야 한다. scripts/check-adr0001-drafts.mjs 가 목록을 출력).
 *  3. 각 페이지를 v1.1 → v2.0 게이트로 바꾼다. 기존 LegalVersionGate(previous/current) 를 그대로 쓴다:
 *       src/app/terms/page.js            previous = terms-v2.js(v1.1),            current = terms-v3.js(v2.0)
 *       src/app/terms-caregiver/page.js  previous = terms-caregiver.js(v1.1),     current = terms-caregiver-v2.js(v2.0)
 *       src/app/privacy-caregiver/page.js previous = privacy-caregiver.js(v1.1),  current = privacy-caregiver-v2.js(v2.0)
 *       src/app/ecommerce-notice/page.js previous = ecommerce-notice.js(v1.1),    current = ecommerce-notice-v2.js(v2.0)
 *       src/app/privacy/page.js          privacy-v2.js(v1.1 개정안) 대신 privacy-v3.js(v2.0) — v1.1 이 먼저 공고되지 않았다면 v1.0 → v2.0 으로 바로 개정
 *     (v1.1 화면은 /terms/v1.1 같은 보존 경로로 옮기고, 각 META 의 previousVersion/previousEffectiveAt/previousHref 를 채운다.)
 *  4. scripts/check-legal-placeholders.mjs·check-legal-xrefs.mjs 의 DOCS 목록에 v2.0 모듈을 추가한다.
 *  5. 앱 쪽: `node scripts/export-terms-text.mjs ../AiCarelink --adr0001` 로 backend/legal/terms_of_service_v2.0.txt 재생성 후
 *     backend/scripts/seed_legal_terms.py 에 v2.0 등록(ADR-0001 P4-6).
 */

export const ADR0001_VERSION = '2.0';
/** draft 만 허용(활성화 절차 1 전까지) */
export const ADR0001_STATUS_CODE = 'draft';
// TODO(ADR-0001:G1) 공고일·시행일 — 내부 결재 후 기재
export const ADR0001_ANNOUNCED_AT = '[공고일 — G1 이후 기재]';
export const ADR0001_EFFECTIVE_AT = '[시행일 — G1 이후 기재]';
/** 이 초안들이 대체하는 공고본 */
export const ADR0001_PREVIOUS = { version: '1.1', announcedAt: '2026-11-29', effectiveAt: '2027-01-01' };

export const ADR0001_STATUS_LINE = '초안(v2.0) — 내부 결재 전입니다. 공고 전까지는 현행 문서(v1.1)가 적용됩니다.';

/** v2.0 문서 META */
export const adr0001Meta = (extra = {}) => ({
  version: ADR0001_VERSION,
  status: ADR0001_STATUS_CODE,
  announcedAt: ADR0001_ANNOUNCED_AT,
  effectiveAt: ADR0001_EFFECTIVE_AT,
  statusLine: ADR0001_STATUS_LINE,
  previousVersion: ADR0001_PREVIOUS.version,
  previousAnnouncedAt: ADR0001_PREVIOUS.announcedAt,
  previousEffectiveAt: ADR0001_PREVIOUS.effectiveAt,
  ...extra,
});

/** 부칙·변경 조항용 문장 */
export const adr0001EffectiveClause = (noun = '약관', particle = '은') =>
  `이 ${noun}(v${ADR0001_VERSION})${particle} ${ADR0001_EFFECTIVE_AT}부터 시행합니다(공고일 ${ADR0001_ANNOUNCED_AT}).`;

/**
 * ADR-0001 §2 D2·§6.0-6: 새 모델 문서에는 대금 수납·보관·지급을 연상시키는 말을 쓰지 않는다.
 * (app 의 금칙어 P3-11 과 같은 목록 + '정산'·'받을 돈'·'에스크로')
 */
export const ADR0001_FORBIDDEN_WORDS = ['이용대금', '예치', '안심결제', '결제 보호', '플랫폼 이용료', '정산', '지급 예정', '받을 돈', '에스크로'];
const FORBIDDEN_RE = new RegExp(ADR0001_FORBIDDEN_WORDS.join('|'), 'g');

const flatten = (t) => (typeof t === 'string' ? t : JSON.stringify(t ?? ''));

/** 초안 검사 — 상태가 draft 이고 금칙어가 없는지. 위반 시 throw. */
export function assertAdr0001Draft(label, meta, texts = []) {
  const problems = [];
  if (meta.status !== 'draft') problems.push(`status=${meta.status} (G1 전에는 draft 만 허용)`);
  if (meta.version !== ADR0001_VERSION) problems.push(`version=${meta.version} ≠ ${ADR0001_VERSION}`);
  const blob = texts.map(flatten).join('\n');
  const hits = [...new Set(blob.match(FORBIDDEN_RE) || [])];
  if (hits.length) problems.push(`금칙어 잔존: ${hits.join(', ')}`);
  if (problems.length) throw new Error(`[ADR-0001] ${label} v${meta.version} 검증 실패: ${problems.join('; ')}`);
  return true;
}

/** 본문에 남은 결정 대기 표시(TODO(ADR-0001:Gn) 와 [… — G1 이후 기재] 류) 목록 */
export function adr0001Pending(texts = []) {
  const blob = texts.map(flatten).join('\n');
  return [...new Set(blob.match(/TODO\(ADR-0001:G\d\)|\[[^\]]*— G\d (?:이후|확정 후) 기재\]/g) || [])];
}
