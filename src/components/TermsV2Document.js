'use client';

/**
 * 이용약관 v2.0(ADR-0001, 2026-12-16 공고·2027-02-01 시행) 문서 렌더러.
 * /terms(버전 게이트의 개정안 뷰)와 고정 주소 /terms/v2.0 이 같은 본문을 쓴다.
 */
import { FileText } from 'lucide-react';
import LegalDocument from '@/components/LegalDocument';
import { CHAPTERS, COMPANY_LINE, REVISION_HISTORY, TERMS_META } from '@/content/terms-v3';
import { ADR0001_WITHDRAWN_SENTENCE, adr0001AnnouncementSentence } from '@/content/legal-meta-adr0001';

const HISTORY = REVISION_HISTORY.map((h) => (h.version === TERMS_META.previousVersion ? { ...h, href: TERMS_META.previousHref } : h));

export default function TermsV2Document({ notice = null }) {
  return (
    <LegalDocument
      icon={FileText}
      title="이용약관"
      subtitle={`AI CareLink 서비스 이용약관 v${TERMS_META.version}`}
      notice={notice}
      meta={TERMS_META}
      banner={{ tone: 'amber', title: '개정 약관 공고', body: `${adr0001AnnouncementSentence('약관', '은')} 시행일 전까지는 현행 약관(v${TERMS_META.previousVersion}, ${TERMS_META.previousEffectiveAt} 시행)이 적용됩니다. ${ADR0001_WITHDRAWN_SENTENCE} 주요 변경: 회사는 정보 제공 서비스를 운영하며 간병비·입원비·물품 대금을 받거나 보관하거나 지급하지 않습니다. 회사가 받는 돈은 유료회원 월 이용료뿐입니다. 회원에게 중요한 변경이 포함되어 시행 30일 이전에 공고하며, 회원에게는 이메일·앱 알림·문자로 개별 통지합니다. 시행일 전까지 거부 의사를 표시하지 않으면 변경 약관에 동의한 것으로 보며, 동의하지 않는 회원은 이용계약을 해지할 수 있습니다.` }}
      chapters={CHAPTERS}
      history={HISTORY}
      footerLine={COMPANY_LINE}
      related={[{ href: '/terms-caregiver', label: '간병인 이용약관' }, { href: '/ecommerce-notice', label: '전자상거래 고지' }, { href: '/privacy', label: '개인정보처리방침' }, { href: '/ai-ethics', label: 'AI 윤리·투명성' }]}
    />
  );
}
