'use client';
/** 전자상거래 고지 v2.0 — 본문 src/content/ecommerce-notice-v2.js(ADR-0001, 2026-12-16 공고·2027-02-01 시행, v1.1 철회), 공용 렌더러(LegalDocument)·버전 게이트(L-01). 시행된 종전 버전이 없어 시행 전에도 v1.1 을 보이고 적용 규범을 안내한다. */
import { ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import LegalDocument from '@/components/LegalDocument';
import LegalVersionGate from '@/components/LegalVersionGate';
import { ADR0001_WITHDRAWN_SENTENCE, adr0001AnnouncementSentence } from '@/content/legal-meta-adr0001';
import { COMPANY_LINE, ECOMMERCE_CHAPTERS, ECOMMERCE_HISTORY, ECOMMERCE_META } from '@/content/ecommerce-notice-v2';

export default function EcommerceNoticePage() {
  return (
    <LegalVersionGate noun="고지" meta={ECOMMERCE_META}
      interimNote={<>시행일({ECOMMERCE_META.effectiveAt}) 전까지 거래 조건은 현행 <Link href="/terms" className="underline font-semibold">「서비스 이용약관」</Link>(v1.0)과 개별 거래 화면의 표시사항에 따릅니다.</>}
      current={{ render: (notice) => <EcommerceNoticeDoc notice={notice} /> }} />
  );
}

function EcommerceNoticeDoc({ notice }) {
  return (
    <LegalDocument icon={ShoppingBag} title="전자상거래 고지" subtitle={`통신판매업자 고지 · 청약철회 · 환불 · 사업자 표시 (전자상거래법) v${ECOMMERCE_META.version}`}
      notice={notice} meta={ECOMMERCE_META}
      banner={{ tone: 'amber', title: '개정 고지 공고', body: `AI CareLink 가 판매하는 것은 유료 멤버십(월 이용료)뿐입니다. 간병·병원동행, 입원·입소, 요양용품 거래의 당사자가 아니며 그 대금을 받거나 보관하거나 지급하지 않습니다. ${adr0001AnnouncementSentence('고지', '는')} ${ADR0001_WITHDRAWN_SENTENCE}` }}
      chapters={ECOMMERCE_CHAPTERS} history={ECOMMERCE_HISTORY} footerLine={COMPANY_LINE}
      related={[{ href: '/terms', label: '이용약관' }, { href: '/terms-caregiver', label: '간병인 이용약관' }, { href: '/privacy', label: '개인정보처리방침' }, { href: 'https://app.ai-carelink.co.kr/refund-policy', label: '환불·취소 정책 전문' }]} />
  );
}
