'use client';

/**
 * AI CareLink 서비스 이용약관 — 개정 v2.0 본문은 src/content/terms-v3.js(ADR-0001, 2026-12-16 공고·2027-02-01 시행).
 * 시행일 전 기본 뷰는 현행 v1.0(TermsV1Page), ?version=2.0 또는 고정 주소 /terms/v2.0 으로 개정 약관. 시행일부터 v2.0 이 기본, v1.0 은 ?version=1.0.
 * 2026-11-30 재공고한 v1.1(terms-v2.js)은 철회 — 파일은 이력 보존용으로 남긴다.
 * 목차는 "제n조" 헤딩에서 자동 생성한다(T2). 자리표시자·NOTE·미확정 문구는 빌드 검사로 차단한다(T3·T4·L-01).
 */
import LegalVersionGate from '@/components/LegalVersionGate';
import TermsV2Document from '@/components/TermsV2Document';
import { TERMS_META } from '@/content/terms-v3';
import TermsV1Page from './v1.0/page';

export default function TermsPage() {
  return (
    <LegalVersionGate
      noun="약관"
      meta={TERMS_META}
      previous={{ version: TERMS_META.previousVersion, effectiveAt: TERMS_META.previousEffectiveAt, render: (notice) => <TermsV1Page embedded notice={notice} /> }}
      current={{ render: (notice) => <TermsV2Document notice={notice} />, href: '/terms/v2.0' }}
    />
  );
}
