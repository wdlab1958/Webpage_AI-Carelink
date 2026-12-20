'use client';

/**
 * 이용약관 v2.0 고정 주소 — 시행일과 관계없이 항상 v2.0 전문을 보인다(심사·통지 안내문에서 링크하는 주소).
 * /terms 는 열람 시각에 따라 현행본을 고르는 게이트이고, 개정안은 브라우저 실행 후에야 보이므로 정적 HTML 에도 본문이 담기는 이 주소를 둔다.
 */
import Link from 'next/link';
import { Megaphone } from 'lucide-react';
import TermsV2Document from '@/components/TermsV2Document';
import { TERMS_META } from '@/content/terms-v3';

const notice = (
  <div role="status" className="mb-4 flex items-start gap-3 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-100">
    <Megaphone className="mt-0.5 h-5 w-5 shrink-0" />
    <p className="break-keep">
      이용약관 v{TERMS_META.version} 전문입니다({TERMS_META.announcedAt} 공고 · {TERMS_META.effectiveAt} 시행). 시행일 전까지 적용되는 약관은{' '}
      <Link href="/terms/v1.0" className="underline font-semibold hover:opacity-80">현행 약관 v{TERMS_META.previousVersion}</Link>이며, 서비스는 2026년 12월 16일 개편으로 이 약관에 적힌 방식(정보 제공·월정액)으로 운영됩니다.
    </p>
  </div>
);

export default function TermsV2Page() {
  return <TermsV2Document notice={notice} />;
}
