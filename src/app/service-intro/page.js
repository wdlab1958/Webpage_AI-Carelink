'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain, Heart, Shield, Activity, Users, Clock, ArrowRight,
  CheckCircle, Sparkles, Wallet, TrendingUp, BadgeCheck,
  FileCheck, Stethoscope, Smartphone, Building2, Zap, Globe, Lock
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import AppLink from '@/components/AppLink';
import { APP_PATHS } from '@/lib/hosts';

/* ═══════════════════════════════════════════════════════════════════════════
   Data
   ═══════════════════════════════════════════════════════════════════════════ */

// ADR-0001: 회사는 간병비·입원비·물품 대금을 받거나 보관하거나 지급하지 않는다. 회사가 받는 돈은 프리미엄 월정액뿐.
// 월정액 금액은 이 페이지에 쓰지 않고 앱 요금 안내(/pricing) 한 곳에서만 관리한다.
const freeItems = [
  ['요양병원·요양원 정보', '전국 시설 검색, 2027년 요양급여지원 시설 정보', '입원·입소 비용은 시설에 직접'],
  ['간병인 찾기 · 병원동행', '간병인이 등록한 지역·일정·시급 확인, 요청서 등록, AI 추천, 연락처 연결', '간병비는 보호자와 간병인이 직접'],
  ['요양용품 정보', '상품 정보 비교 (제휴 쇼핑몰 연결은 준비 중)', '회사는 판매하지 않음'],
];
const premiumBenefits = [
  '요양급여지원 시설 상세 정보와 시설 비교',
  '연결된 간병인·기관과 앱에서 메시지 주고받기 (연락처 안내와 전화는 무료)',
  '제휴 쇼핑몰 · 제휴 요양기관 할인 혜택 (제휴처 확보 후 제공, 현재 준비 중)',
  '그 밖의 등급별 혜택은 요금 안내에서 확인',
];

const personaDetails = [
  {
    id: 'patient',
    emoji: '👨‍👩‍👦',
    title: '환자 · 보호자',
    question: '내 가족에게 꼭 맞는 간병인을 찾고 계신가요?',
    intro: 'AI CareLink는 환자의 건강 상태, 필요 돌봄 수준, 위치, 예산을 AI로 분석해 조건에 맞는 간병인을 추천하고, 보호자가 직접 골라 연결됩니다. 연결은 무료입니다.',
    features: [
      { icon: <Brain size={20} />, title: 'AI 간병인 추천', desc: '환자의 ADL(일상생활 수행능력), 질환 이력, 희망 조건을 분석해 조건에 맞는 간병인 후보를 추천합니다. 최종 선택은 보호자가 합니다.' },
      { icon: <Activity size={20} />, title: '돌봄 기록 확인', desc: '간병인이 식사, 복약, 바이탈 등 돌봄 기록을 적으면 보호자가 앱에서 바로 확인할 수 있습니다.' },
      { icon: <Wallet size={20} />, title: '간병비 부담 경감', desc: '2027년 간병비 급여화 대상 병원에서는 본인부담이 30% 안팎으로 줄어듭니다. 대상 시설 정보와 예상 부담을 안내해 드립니다.' }
    ],
    steps: ['간단한 환자 정보 등록', '조건에 맞는 간병인 추천', '간병인 프로필 확인 후 선택', '돌봄 기록 확인'],
    color: 'rose',
    cta: '간병인 찾기',
    ctaTo: APP_PATHS.patientMobile
  },
  {
    id: 'caregiver',
    emoji: '🤲',
    title: '전문 간병인',
    question: '내 전문성에 맞는 환자와 연결되고 싶으신가요?',
    intro: '원하는 지역·일정·시급을 등록해 두면 조건에 맞는 일감을 추천받고, 보호자가 이 조건을 보고 간병을 의뢰합니다. 간병비는 보호자에게 직접 받고, 소개 요금은 없습니다.',
    features: [
      { icon: <Sparkles size={20} />, title: '조건 기반 공고 추천', desc: '희망 지역, 근무 가능 일정, 희망 시급, 잘하는 돌봄을 등록하면 AI가 조건에 맞는 공고를 추천합니다.' },
      { icon: <Wallet size={20} />, title: '간병비는 직접', desc: '금액과 지급 방법은 보호자와 직접 정합니다. AI케어링크는 간병비에서 수수료를 떼지 않고, 소개 요금도 받지 않습니다.' },
      { icon: <BadgeCheck size={20} />, title: '경력 관리 · 평판', desc: '케어 이력이 자동 기록되고, 환자/보호자의 리뷰가 프로필에 반영되어 보호자의 선택에 도움이 됩니다.' }
    ],
    steps: ['프로필 · 경력 등록', '지역 · 일정 · 시급 등록', '일감 지원 · 보호자와 연결', '케어 수행 · 간병비는 직접'],
    color: 'emerald',
    cta: '간병인 등록하기',
    ctaTo: APP_PATHS.caregiverMobile
  },
  {
    id: 'facility',
    emoji: '🏥',
    title: '요양기관 담당자',
    question: '병원·요양원의 간병 관리를 효율화하고 싶으신가요?',
    intro: '병동별 간병인 배치부터 근무 시간 관리, 증빙에 쓸 근무 기록까지 하나의 대시보드에서 관리합니다.',
    features: [
      { icon: <Building2 size={20} />, title: '통합 관제 대시보드', desc: '병동별·환자별 간병인 배치 현황, 근무 시간, 긴급 호출을 실시간으로 모니터링합니다.' },
      { icon: <FileCheck size={20} />, title: '증빙용 기록 정리', desc: '근무 일지, 서비스 제공 내역, 인력 현황을 문서로 정리합니다. 급여 지급과 요양급여 청구는 기관이 직접 합니다.' },
      { icon: <TrendingUp size={20} />, title: '인력 배치 최적화 AI', desc: '환자 중증도, 간병인 전문성, 근무 시간을 종합 분석해 병동별 최적 인력 배치를 추천합니다.' }
    ],
    steps: ['기관 정보 등록', '병동 · 환자 현황 입력', 'AI 배치 최적화 알림 수신', '근무 · 돌봄 기록 문서 정리'],
    color: 'blue',
    cta: '기관 등록 문의',
    ctaTo: APP_PATHS.hospital
  }
];

const complianceItems = [
  { icon: <Shield size={20} />, label: '인공지능 기본법 대응', desc: '2026.1.22 시행 · AI 사용 사전 고지 · 최종 선택은 사람' },
  { icon: <Lock size={20} />, label: '개인정보 보호', desc: '건강정보 AES-256 암호화 · 민감정보 별도 동의' },
  { icon: <Globe size={20} />, label: 'KWCAG 2.2 접근성', desc: '노인 친화적 UI · 고대비 모드 · 큰 글씨 옵션' },
  { icon: <BadgeCheck size={20} />, label: 'ISO 27001 추진', desc: '정보보안 관리체계 인증 준비' }
];

/* ═══════════════════════════════════════════════════════════════════════════ */

export default function ServiceIntro() {
  const [activeTab, setActiveTab] = useState('patient');

  return (
    <div className="relative overflow-hidden">
      {/* Background Ambient */}
      <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-nebula blur-3xl opacity-20 rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-cosmic blur-3xl opacity-20 rounded-full pointer-events-none z-0" />

      {/* ═══════════════════════════════════════════════════════════
         HERO
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative pt-32 pb-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="section-label">서비스 소개</div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tighter">
              기술이 사람을 이해할 때,<br />
              <span className="text-gradient">진정한 돌봄이 시작됩니다</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              AI CareLink는 환자·보호자, 간병인, 요양기관을 하나로 연결하는{' '}
              <span className="text-white font-semibold">AI 기반 요양·간병 정보 플랫폼</span>입니다.
              회사는 정보를 제공하고 연결할 뿐, 간병비·입원비·물품 대금에는 관여하지 않습니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
         STRUCTURE — 서비스 개념도 v2.1 (ADR-0001 정보 제공 모델, 약관 v2.0 2026-12-16 공고)
         원본: AiCarelink 저장소 docs/AI CareLink 서비스 개념도_v2.1.html
         ═══════════════════════════════════════════════════════════ */}
      <section className="section-sm" id="structure">
        <div className="container">
          <div className="section-header">
            <div className="section-label">서비스 구조</div>
            <h2>AI CareLink 서비스 개념도</h2>
            <p>요양 정보와 간병인 찾기를 제공하고, 간병비는 보호자와 간병인이 직접 주고받습니다. 회사가 받는 돈은 유료 멤버십 월 이용료뿐입니다.</p>
          </div>
          <motion.a
            href="/images/service-concept-v2.1.png"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="block rounded-2xl border border-white/10 overflow-hidden glass hover:border-white/30 transition-colors"
          >
            <Image
              src="/images/service-concept-v2.1.webp"
              alt="AI CareLink 서비스 개념도: 이용자 접점(보호자·간병인·기관 앱), 외부 연계망(멤버십 정기결제·알림·요양기관 정보·제휴 쇼핑몰(준비 중)·AI), 플랫폼 프로세스(시설·급여 정보, 요청서, AI 추천·지원, 선택·연결, 돌봄 수행, 보호자가 간병인에게 직접 지급), 결과 제공 채널"
              width={2576}
              height={1450}
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="w-full h-auto"
            />
          </motion.a>
          <p className="text-center text-sm text-gray-500 mt-3">
            이미지를 누르면 원본 크기로 볼 수 있습니다 · 2026-12-29 기준
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
         PERSONA TABS — 3대 고객 유형별 상세
         ═══════════════════════════════════════════════════════════ */}
      <section className="section-sm">
        <div className="container">
          {/* Tab Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {personaDetails.map(p => (
              <button
                key={p.id}
                onClick={() => setActiveTab(p.id)}
                className={`px-6 py-3 rounded-full font-semibold text-sm transition-all flex items-center gap-2 ${
                  activeTab === p.id
                    ? 'bg-white/10 border border-white/20 text-white'
                    : 'bg-white/[0.02] border border-white/5 text-gray-400 hover:text-gray-200'
                }`}
              >
                <span className="text-lg">{p.emoji}</span>
                {p.title}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {personaDetails.filter(p => p.id === activeTab).map(p => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Question + Intro */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">{p.question}</h2>
                  <p className="text-gray-400 text-lg leading-relaxed">{p.intro}</p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  {p.features.map((f, i) => (
                    <div key={i} className="glass-card p-6 rounded-2xl border border-white/10">
                      <div className={`w-10 h-10 rounded-xl bg-${p.color}-500/10 flex items-center justify-center mb-4`}>
                        <span className={p.color === 'rose' ? 'text-rose-400' : p.color === 'emerald' ? 'text-emerald-400' : 'text-blue-400'}>
                          {f.icon}
                        </span>
                      </div>
                      <h4 className="font-bold mb-2">{f.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Steps */}
                <div className="glass rounded-2xl border border-white/10 p-8 max-w-3xl mx-auto mb-10">
                  <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-6 text-center">이용 절차</h4>
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    {p.steps.map((step, i) => (
                      <div key={i} className="flex items-center gap-3 flex-1">
                        <div className={`w-8 h-8 rounded-full bg-${p.color}-500/20 border border-${p.color}-500/30 flex items-center justify-center shrink-0`}>
                          <span className={`text-sm font-bold ${p.color === 'rose' ? 'text-rose-400' : p.color === 'emerald' ? 'text-emerald-400' : 'text-blue-400'}`}>
                            {i + 1}
                          </span>
                        </div>
                        <span className="text-sm text-gray-300">{step}</span>
                        {i < p.steps.length - 1 && (
                          <ArrowRight size={16} className="text-gray-600 shrink-0 hidden md:block" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="text-center">
                  <AppLink to={p.ctaTo} className="btn btn-primary btn-lg">
                    {p.cta} <ArrowRight size={20} />
                  </AppLink>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
         PHILOSOPHY
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 glass border-y border-white/5">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="section-label">우리가 집중하는 가치</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">따뜻한 기술,<br />사람을 향한 마음</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                병원 밖에서도 안전하고 존엄한 삶을 영위하는 것.<br />
                그것이 AI CareLink가 존재하는 이유입니다.<br />
                우리는 차가운 데이터 너머에 있는 <span className="text-white font-semibold">&ldquo;사람&rdquo;</span>을 봅니다.
              </p>
              <ul className="space-y-4">
                {[
                  { label: '정서적 유대감', desc: '환자의 상태와 바라는 점을 요청서에 담아 맞는 분을 찾습니다' },
                  { label: '함께 보는 기록', desc: '돌봄 기록 공유와 긴급호출 알림' },
                  { label: '개인화된 존중', desc: '모든 환자는 다릅니다. 맞춤형 케어가 답입니다' }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-teal-400 w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-white font-semibold">{item.label}</span>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="aspect-square w-full max-w-sm rounded-[40px] glass border border-white/10 relative overflow-hidden group">
                <Image
                  src="/images/korean_senior_tablet_care.png"
                  alt="스마트 돌봄 케어"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
         PRICING — 요금·제공기간 (2026-11-29 PG 계약심사 보완, 앱 /pricing 과 같은 내용)
         ═══════════════════════════════════════════════════════════ */}
      <section className="section" id="pricing">
        <div className="container">
          <div className="section-header">
            <div className="section-label">요금 안내</div>
            <h2>요금과 서비스 제공기간</h2>
            <p>시설 찾기, 간병인 찾기, 요양용품 정보는 무료입니다. 돈을 내는 것은 원하시는 분만 가입하는 프리미엄 월정액 하나뿐입니다.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-2xl border border-white/10">
              <h3 className="text-xl font-bold mb-4">무료로 이용하는 것</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="text-gray-300 border-b border-white/10">
                      <th className="py-2 pr-3 font-semibold">서비스</th>
                      <th className="py-2 pr-3 font-semibold">할 수 있는 것</th>
                      <th className="py-2 font-semibold">돈은</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-400">
                    {freeItems.map((r) => (
                      <tr key={r[0]} className="border-b border-white/5 align-top">
                        <td className="py-2 pr-3 text-white">{r[0]}</td>
                        <td className="py-2 pr-3">{r[1]}</td>
                        <td className="py-2">{r[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm text-gray-400 list-disc pl-5">
                <li>AI케어링크는 간병비·입원비·물품 대금을 받거나 보관하거나 대신 지급하지 않습니다.</li>
                <li>공고의 희망 금액과 시세 안내는 참고 정보입니다. 금액과 지급 방법은 보호자와 간병인이 직접 정합니다.</li>
                <li>간병인에게는 소개 요금을 받지 않습니다.</li>
              </ul>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-white/10">
              <h3 className="text-xl font-bold mb-4">프리미엄 월정액 (보호자)</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                {premiumBenefits.map((b) => (
                  <li key={b} className="flex items-start gap-2"><CheckCircle size={16} className="text-teal-400 shrink-0 mt-0.5" /> {b}</li>
                ))}
              </ul>
              <ul className="mt-4 space-y-1.5 text-sm text-gray-400 list-disc pl-5">
                <li>등급별 월 요금과 혜택은 <AppLink to={APP_PATHS.pricing} className="text-purple-400 hover:text-purple-300 underline underline-offset-2">요금 안내</AppLink>에서 확인하세요.</li>
                <li>제공기간은 결제일부터 1개월이며, 해지하지 않으면 매월 같은 날 자동으로 결제·갱신됩니다.</li>
                <li>언제든 해지할 수 있습니다. 결제 후 7일 이내이고 혜택을 쓰지 않았다면 전액, 그 밖에는 남은 기간을 일할 계산하여 환불합니다.</li>
                <li>월정액에 가입하지 않아도 시설 찾기, 간병인 찾기, 요양용품 정보를 이용할 수 있습니다.</li>
              </ul>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            프리미엄 월정액은 결제 화면에 표시된 결제대행사를 통한 신용·체크카드 정기결제로 냅니다. 해지·환불 기준은{' '}
            <AppLink to="/refund-policy" className="text-purple-400 hover:text-purple-300 underline underline-offset-2">환불·취소 정책</AppLink>
            을 따릅니다.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
         COMPLIANCE
         ═══════════════════════════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-label">신뢰와 안전</div>
            <h2>법과 보안 기준을 지키기 위해 이렇게 합니다</h2>
            <p>건강정보를 다루는 만큼 암호화와 별도 동의로 이용자의 데이터를 보호합니다.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {complianceItems.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 rounded-2xl border border-white/10 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-teal-400">{c.icon}</span>
                </div>
                <h4 className="font-bold text-sm mb-2">{c.label}</h4>
                <p className="text-gray-500 text-xs">{c.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center gap-4 mt-10">
            <Link href="/terms" className="text-sm text-gray-400 hover:text-white transition-colors">이용약관</Link>
            <span className="text-gray-600">·</span>
            <Link href="/privacy" className="text-sm text-gray-400 hover:text-white transition-colors">개인정보처리방침</Link>
            <span className="text-gray-600">·</span>
            <Link href="/ai-ethics" className="text-sm text-gray-400 hover:text-white transition-colors">AI 윤리 및 투명성</Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
         FINAL CTA
         ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 glass border-y border-white/5">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              지금, 당신에게 맞는 돌봄을 시작하세요
            </h2>
            <p className="text-gray-400 text-lg mb-10">
              시설 찾기와 간병인 연결은 무료입니다. 금액과 지급은 보호자와 간병인이 직접 정합니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppLink to={APP_PATHS.login} className="btn btn-primary btn-lg">
                로그인 · 회원가입 <ArrowRight size={20} />
              </AppLink>
              <Link href="/pilot-2026" className="btn btn-outline btn-lg">
                요양급여 · 시범사업 알아보기
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
