'use client';

/**
 * ADR-0001 4개 서비스 구조(시설 정보 · 간병인 찾기 · 요양용품 정보 · 프리미엄 월정액) — 대문 메인·/pilot-2026 공용.
 * 원칙(ADR-0001 §2): 회사는 간병비·입원비·물품 대금을 받거나 보관하거나 지급하지 않는다. 회사가 받는 돈은 월정액 회비뿐.
 * 금칙어(이용대금·예치·안심결제·결제 보호·플랫폼 이용료·정산)는 쓰지 않는다.
 * 가격은 여기에 쓰지 않고 앱 요금 안내(/pricing) 한 곳에서만 관리한다.
 */
import { motion } from 'framer-motion';
import { Building2, Users, ShoppingBag, Crown, HandCoins } from 'lucide-react';
import AppLink from '@/components/AppLink';
import { APP_PATHS } from '@/lib/hosts';

export const INFO_SERVICES = [
  {
    icon: Building2, color: 'text-blue-400', badge: '무료',
    title: '요양병원·요양원 정보',
    desc: '전국 요양기관 2,300여 곳을 지역별로 찾아보고, 2027년 요양급여지원 시설 정보를 확인하세요.',
    money: '입원·입소 비용은 시설에 직접 냅니다.',
    to: APP_PATHS.hospitals, cta: '시설 찾기',
  },
  {
    icon: Users, color: 'text-rose-400', badge: '무료',
    title: '간병인 찾기',
    desc: '간병인이 원하는 지역·일정·시급을 등록해 둡니다. 요청서를 올리고 지원한 간병인의 조건·경력·후기를 비교해 고르면 서로 연락처가 연결됩니다.',
    money: '금액과 지급은 보호자와 간병인이 직접 정합니다.',
    to: APP_PATHS.family, cta: '요청서 올리기',
  },
  {
    icon: ShoppingBag, color: 'text-emerald-400', badge: '무료',
    title: '요양용품 정보',
    desc: '요양용품 정보를 한곳에서 비교하세요. 제휴 쇼핑몰 연결은 준비 중입니다.',
    money: '저희는 물건을 팔지 않습니다. 제휴 후에도 결제와 배송은 쇼핑몰에서 합니다.',
    to: APP_PATHS.shop, cta: '요양용품 보기',
  },
  {
    icon: Crown, color: 'text-amber-400', badge: '월정액',
    title: '프리미엄 월정액',
    desc: '요양급여지원 시설 상세 정보와 비교 기능을 드립니다. 제휴 쇼핑몰·요양기관 할인은 제휴처가 정해지면 제공합니다. 언제든 해지할 수 있습니다.',
    money: '카드 정기결제 · 요금과 혜택은 요금 안내에서 확인하세요.',
    to: APP_PATHS.pricing, cta: '요금 안내 보기',
  },
];

export function MoneyPrinciple({ className = '' }) {
  return (
    <p className={`flex items-start justify-center gap-2 text-sm md:text-base text-gray-300 break-keep ${className}`}>
      <HandCoins size={18} className="text-teal-400 shrink-0 mt-0.5" />
      <span>AI케어링크는 간병비·입원비·물품 대금을 받거나 보관하지 않습니다. 저희가 받는 돈은 원하시는 분만 가입하는 <strong className="text-white">프리미엄 월정액</strong> 하나뿐입니다.</span>
    </p>
  );
}

export default function InfoServices({ label = 'AI케어링크가 드리는 4가지', heading = '정보는 쉽게, 돈은 당사자끼리 직접', intro }) {
  return (
    <div>
      <div className="section-header">
        <div className="section-label">{label}</div>
        <h2>{heading}</h2>
        {intro && <p>{intro}</p>}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto" role="list">
        {INFO_SERVICES.map((s, i) => (
          <motion.div
            key={s.title}
            role="listitem"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center"><s.icon className={`${s.color} w-6 h-6`} /></div>
              <h3 className="text-lg md:text-xl font-bold flex-1">{s.title}</h3>
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${s.badge === '무료' ? 'bg-teal-500/15 text-teal-300' : 'bg-amber-500/15 text-amber-300'}`}>{s.badge}</span>
            </div>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-3">{s.desc}</p>
            <p className="text-sm text-gray-400 mb-5">{s.money}</p>
            <AppLink to={s.to} className="btn btn-outline btn-sm mt-auto self-start">{s.cta}</AppLink>
          </motion.div>
        ))}
      </div>
      <MoneyPrinciple className="mt-8 max-w-3xl mx-auto" />
    </div>
  );
}
