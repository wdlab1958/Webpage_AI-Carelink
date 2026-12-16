/**
 * ADR-0001(B2C 월정액 정보 제공 모델 전환) 법적 문서 v2.0 초안 공통 메타 — 2026-12-15 작성.
 *  • 대상 4종: 이용약관(terms-v3.js), 간병인 이용약관(terms-caregiver-v2.js), 간병인 개인정보처리방침(privacy-caregiver-v2.js),
 *    전자상거래 고지(ecommerce-notice-v2.js), 통합 개인정보처리방침(privacy-v3.js — v1.1 개정안 privacy-v2.js 기반, 2026-12-16 추가).
 *    현행 파일(terms-v2.js·privacy-v2.js 등)은 그대로 둔다(공고본·개정안 보존).
 *  • 2026-12-16 공고(사용자 지시): 공고일 2026-12-16 · 시행일 2027-02-01(사전공지 47일). 2026-11-30 재공고한 v1.1(용역 모델)은 시행하지 않고 철회.
 *    공고한 4종은 /terms · /terms-caregiver · /privacy-caregiver · /ecommerce-notice 가 import 한다. 통합 개인정보처리방침(privacy-v3.js)은 draft.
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
/** 공고 상태 — 2026-12-16 사용자 지시로 공고(이용약관·간병인 이용약관·간병인 개인정보처리방침·전자상거래 고지 4종).
 *  통합 개인정보처리방침(privacy-v3.js)은 v1.1 의 {{ }} 사실관계 자리표시가 남아 있어 draft 로 둔다(meta 에서 개별 지정). */
export const ADR0001_STATUS_CODE = 'announced';
export const ADR0001_ANNOUNCED_AT = '2026-12-16';
export const ADR0001_EFFECTIVE_AT = '2027-02-01';
export const ADR0001_MIN_NOTICE_DAYS = 30;
/** 지금 시행 중인 종전 버전 — 이용약관·통합 개인정보처리방침 v1.0. (간병인 약관·간병인 방침·전자상거래 고지는 시행된 종전 버전이 없다) */
export const ADR0001_PREVIOUS = { version: '1.0', announcedAt: '2025-12-25', effectiveAt: '2026-01-01' };
/** 시행하지 않고 철회한 개정안(용역 모델 재공고본) */
export const ADR0001_WITHDRAWN = { version: '1.1', announcedAt: '2026-11-30', effectiveAt: '2027-01-01', withdrawnAt: '2026-12-16' };
export const ADR0001_WITHDRAWN_SENTENCE = `${ADR0001_WITHDRAWN.announcedAt}에 공고한 개정안(v${ADR0001_WITHDRAWN.version})은 시행하지 않고 ${ADR0001_WITHDRAWN.withdrawnAt}에 철회합니다.`;
export const ADR0001_WITHDRAWN_SUMMARY = `공고(재공고 ${ADR0001_WITHDRAWN.announcedAt}) 후 시행하지 않고 ${ADR0001_WITHDRAWN.withdrawnAt} 철회 — v2.0 으로 대체`;

export const ADR0001_STATUS_LINE = `공고 완료 — ${ADR0001_EFFECTIVE_AT}부터 시행됩니다.`;
export const ADR0001_DRAFT_LINE = '초안(v2.0) — 공고 전입니다. 공고 전까지는 현행 문서가 적용됩니다.';

/** v2.0 문서 META (status 등은 extra 로 덮어쓸 수 있다) */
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

/** 공고 배너 문장 */
export const adr0001AnnouncementSentence = (noun = '약관', particle = '은') =>
  `이 ${noun}(v${ADR0001_VERSION})${particle} ${ADR0001_ANNOUNCED_AT}에 공고되었고 ${ADR0001_EFFECTIVE_AT}부터 시행됩니다.`;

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

const DAY = 86400000;
const daysBetween = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / DAY);

/** v2.0 문서 검사 — draft|announced, 금칙어 0건. announced 이면 공고일·시행일 공통값·사전공지 30일 이상·결정 대기 표시 0건. 위반 시 throw(빌드 실패). */
export function assertAdr0001Draft(label, meta, texts = []) {
  const problems = [];
  if (!['draft', 'announced'].includes(meta.status)) problems.push(`status=${meta.status} (draft|announced 만 허용)`);
  if (meta.version !== ADR0001_VERSION) problems.push(`version=${meta.version} ≠ ${ADR0001_VERSION}`);
  const blob = texts.map(flatten).join('\n');
  const hits = [...new Set(blob.match(FORBIDDEN_RE) || [])];
  if (hits.length) problems.push(`금칙어 잔존: ${hits.join(', ')}`);
  if (meta.status === 'announced') {
    if (meta.announcedAt !== ADR0001_ANNOUNCED_AT || meta.effectiveAt !== ADR0001_EFFECTIVE_AT) problems.push(`공고일·시행일이 공통값(${ADR0001_ANNOUNCED_AT}·${ADR0001_EFFECTIVE_AT})과 다름`);
    const notice = daysBetween(meta.announcedAt, meta.effectiveAt);
    if (!(notice >= ADR0001_MIN_NOTICE_DAYS)) problems.push(`사전공지 ${notice}일 < ${ADR0001_MIN_NOTICE_DAYS}일`);
    const pending = adr0001Pending(texts);
    if (pending.length) problems.push(`결정 대기 표시 잔존: ${pending.join(', ')}`);
  }
  if (problems.length) throw new Error(`[ADR-0001] ${label} v${meta.version} 검증 실패: ${problems.join('; ')}`);
  return true;
}

/** 본문에 남은 결정 대기 표시(TODO(ADR-0001:Gn) 와 [… — G1 이후 기재] 류) 목록 */
export function adr0001Pending(texts = []) {
  const blob = texts.map(flatten).join('\n');
  return [...new Set(blob.match(/TODO\(ADR-0001:G\d\)|\[[^\]]*— G\d (?:이후|확정 후) 기재\]/g) || [])];
}
