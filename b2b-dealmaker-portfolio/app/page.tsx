'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Activity, Crosshair, BarChart2, ShieldCheck, ChevronDown, Mail, Phone, Linkedin, Briefcase, FileText, Download, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// API 대신 사용할 '내 비즈니스 실제 성과' 데이터
const PORTFOLIO_DATA = {
  hero: {
    quarterlyGoalPercentage: 58,
    enterpriseConversionRate: 2.5,
  },
  telemetry: {
    recentDeals: [
      { id: 1, title: 'B2C, B2B, B2G 경험 보유', value: '1,200건+', status: 'Closed Won' },
      { id: 2, title: '유/무형 세일즈 경험 보유', value: '성공', status: 'Closed Won' },
      { id: 3, title: 'B2B 파트너십 독점 체결', value: '진행중', status: 'Negotiating' }
    ]
  }
};

export default function Portfolio() {
  const containerRef = useRef(null);
  const counterRef = useRef(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // 💡 직관적인 1단계 확대 모달 상태만 남김
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.hero-text', { y: 50, opacity: 0, duration: 1.2, stagger: 0.2, ease: 'power4.out' });

      if (counterRef.current) {
        gsap.to(counterRef.current, {
          innerHTML: PORTFOLIO_DATA.hero.quarterlyGoalPercentage,
          duration: 2.5,
          snap: { innerHTML: 1 },
          ease: 'power3.inOut',
          scrollTrigger: { trigger: '.hero-section', start: 'top center' }
        });
      }

      cardsRef.current.forEach((card, index) => {
        if (index < cardsRef.current.length - 1 && card) {
          gsap.to(card, {
            scale: 0.95,
            scrollTrigger: {
              trigger: cardsRef.current[index + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            },
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="font-sans bg-[#F8FAFC] text-[#1E293B] relative overflow-hidden">
      {/* 네비게이션 */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/70 backdrop-blur-[12px] shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <span className={`font-bold text-xl tracking-tighter ${isScrolled ? 'text-[#0F172A]' : 'text-white'}`}>
            AI soultion Sales
          </span>
          <a href="#contact" className={`group flex items-center gap-2 px-6 py-2.5 rounded-none font-medium transition-all duration-300
            ${isScrolled ? 'bg-[#F97316] text-white' : 'bg-transparent border border-white text-white hover:bg-white hover:text-[#0F172A]'}`}>
            Contact for Deal
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </nav>

      {/* B. 히어로 섹션 */}
      <section className="hero-section relative h-[100dvh] flex items-center justify-center bg-[#0F172A] overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/80 to-[#0F172A]"></div>
        
        <div className="relative z-10 text-center px-6 mt-16">
          <p className="hero-text italic text-[#F8FAFC]/70 text-2xl md:text-3xl mb-4">J.Y.B</p>
          <h1 className="hero-text font-black tracking-tighter text-[#F8FAFC] text-5xl md:text-8xl leading-tight mb-8">
            All arounder <br/><span className="text-[#F97316]">sales</span>
          </h1>
          <div className="hero-text flex items-center justify-center gap-6 mt-12 text-[#F8FAFC]">
            <div className="text-right">
              <p className="text-sm text-[#F8FAFC]/60 uppercase tracking-widest">분기 목표 달성률</p>
              <div className="text-5xl font-bold flex items-center justify-end">
                <span ref={counterRef}>0</span><span className="text-[#F97316]">%</span>
              </div>
            </div>
            <div className="w-px h-12 bg-[#F8FAFC]/20"></div>
            <div className="text-left">
              <p className="text-sm text-[#F8FAFC]/60 uppercase tracking-widest">엔터프라이즈 리드 전환</p>
              <p className="text-5xl font-bold">{PORTFOLIO_DATA.hero.enterpriseConversionRate}<span className="text-xl">x</span></p>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 animate-bounce text-white/50">
          <ChevronDown className="w-8 h-8" />
        </div>
      </section>

      {/* C. 핵심 역량 (Telemetry Dashboard) */}
      <section className="py-32 px-6 max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-[#0F172A] mb-16 tracking-tight">Sales Pipeline Dashboard</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-sm shadow-2xl border-t-4 border-[#0F172A] flex flex-col justify-between">
            <div>
              <Activity className="w-8 h-8 text-[#F97316] mb-6" />
              <h3 className="font-bold text-xl mb-3 text-[#0F172A]">Community & Lead Generation</h3>
              <p className="text-sm text-[#1E293B] mb-6 leading-relaxed">
                리드 트래픽을 기회로 전환하는 퍼널(Funnel)을 설계하고 운영합니다.
              </p>
            </div>
          </div>

          <div className="bg-[#0F172A] p-8 rounded-sm shadow-2xl flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <BarChart2 className="w-8 h-8 text-[#F8FAFC] mb-6" />
              <h3 className="font-bold text-xl mb-3 text-[#F8FAFC]">Performance Telemetry</h3>
              <p className="text-sm text-[#F8FAFC]/70 mb-6">데이터를 기반으로 다음 딜의 방향을 결정합니다.</p>
            </div>
            <div className="text-[#F97316] text-xs whitespace-nowrap overflow-hidden mt-auto border-t border-white/10 pt-4 relative z-10">
               <div className="inline-block animate-[marquee_15s_linear_infinite]">
                 {PORTFOLIO_DATA.telemetry.recentDeals.map(deal => (
                   <span key={deal.id} className="mx-4">
                     [{deal.status}] {deal.title} : {deal.value}
                   </span>
                 ))}
               </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-sm shadow-2xl border-t-4 border-[#F97316] flex flex-col justify-between">
            <div>
              <Crosshair className="w-8 h-8 text-[#0F172A] mb-6" />
              <h3 className="font-bold text-xl mb-3 text-[#0F172A]">Strategic Negotiation</h3>
              <p className="text-sm text-[#1E293B] mb-6 leading-relaxed">
                정확한 Win-Win 포인트를 찾아냅니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* D. 커리어 트랙 (Sticky Scroll) */}
      <section className="relative bg-[#0F172A] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-[#F8FAFC] text-4xl font-bold mb-20">Track Record</h2>
          
          <div className="relative">
            {/* 커리어 카드 1 */}
            <div ref={el => { cardsRef.current[0] = el; }} className="sticky top-24 min-h-[60vh] bg-white rounded-t-xl p-10 md:p-16 mb-20 shadow-2xl border-t-8 border-[#F97316]">
              <div className="mb-12">
                <p className="text-[#F97316] font-bold mb-4 font-['JetBrains_Mono']">Hybrid Sales Pipeline</p>
                <h3 className="text-3xl md:text-5xl font-black text-[#0F172A] tracking-tight">온오프라인을 관통하는<br/>투트랙(Two-Track) 세일즈 성과</h3>
              </div>
              
              <div className="flex flex-col md:flex-row gap-8">
{/* 좌측: 오프라인 B2B 딜 (마우스 오버 시 남색 반전 효과 적용!) */}
                <div className="group flex-1 bg-[#F8FAFC] hover:bg-[#1E293B] p-8 rounded-xl border border-slate-200 hover:border-transparent transition-all duration-500 hover:-translate-y-2 shadow-sm hover:shadow-2xl">
                  <p className="text-[#F97316] font-bold mb-3">Enterprise Fleet Deal</p>
                  <h4 className="text-2xl font-black text-[#0F172A] group-hover:text-[#F8FAFC] transition-colors duration-500 mb-4">Palisade LX3<br/>법인 대규모 공급</h4>
                  <p className="text-[#1E293B] group-hover:text-[#F8FAFC]/80 transition-colors duration-500 leading-relaxed">
                    대규모 법인 차량 플릿(Fleet) 공급 및 유지보수 계약 성공. 데이터 기반의 제안으로 기업 고객의 신뢰를 확보했습니다.
                  </p>
                </div>

                {/* 우측: 온라인 리드 젠 (마우스 오버 시 남색 반전 효과) */}
                <div className="group flex-1 bg-[#F8FAFC] hover:bg-[#1E293B] p-8 rounded-xl border border-slate-200 hover:border-transparent transition-all duration-500 hover:-translate-y-2 shadow-sm hover:shadow-2xl">
                  <p className="text-[#F97316] font-bold mb-3">Community Operations</p>
                  <h4 className="text-2xl font-black text-[#0F172A] group-hover:text-[#F8FAFC] transition-colors duration-500 mb-4">Naver Auto Cafe<br/>Growth & Lead Gen</h4>
                  <p className="text-[#1E293B] group-hover:text-[#F8FAFC]/80 transition-colors duration-500 leading-relaxed">
                    대형 자동차 커뮤니티 트래픽을 관리하고 고관여 B2B 세일즈 리드로 전환하는 파이프라인을 구축하여 운영하고 있습니다.
                  </p>
                </div>
              </div>
            </div>

            {/* 커리어 카드 2 */}
            <div ref={el => { cardsRef.current[1] = el; }} className="sticky top-24 min-h-[60vh] bg-[#1E293B] rounded-t-xl p-10 md:p-16 shadow-2xl border-t-8 border-[#0F172A]">
               <div className="flex flex-col md:flex-row gap-12 text-[#F8FAFC]">
                <div className="flex-1 max-w-3xl">
                  <p className="text-[#F97316] font-bold mb-4 font-['JetBrains_Mono']">Core Architecture</p>
                  <h3 className="text-3xl md:text-5xl font-black mb-6">Sales CRM<br/>데이터 시스템 설계</h3>
                  <p className="text-[#F8FAFC]/80 text-lg leading-relaxed mb-8">
                    AI(claude, Gemini)를 활용해 개인 맞춤형 CRM 시스템 구조를 설계했습니다. 파편화된 리드를 통합하고, 세일즈 담당자가 직관이 아닌 데이터를 기반으로 다음 딜의 방향을 결정할 수 있도록 세일즈 텔레메트리 환경을 구축했습니다.
                  </p>

                  <div 
                    onClick={() => setIsModalOpen(true)}
                    className="mt-10 rounded-xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 hover:scale-[1.02] cursor-zoom-in group relative"
                  >
                    <img
                      src="/CRM-Screen.jpg"
                      alt="CRM Dashboard Interface"
                      className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-[#0F172A]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white font-bold bg-[#F97316] px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                        화면 확대하기
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 상세 경력 및 이력서 */}
      <section className="py-32 px-6 max-w-4xl mx-auto relative z-10 bg-white shadow-2xl rounded-xl -mb-16 mt-20 border-t-8 border-[#0F172A]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-16">
          <div className="flex items-center gap-4">
            <Briefcase className="w-8 h-8 text-[#F97316]" />
            <h2 className="text-3xl font-black text-[#0F172A] tracking-tight">Professional Experience</h2>
          </div>
          
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-6 py-3 bg-[#F97316] text-white font-bold transition-all hover:bg-[#0F172A] shadow-lg">
            <FileText className="w-5 h-5 text-white" />
            <span>이력서 다운로드 (PDF)</span>
            <Download className="w-4 h-4 transition-transform group-hover:translate-y-1" />
          </a>
        </div>

        <div className="space-y-12 border-l-2 border-[#1E293B]/20 ml-4 pl-8 relative">
          <div className="relative">
            <div className="absolute -left-[41px] top-1 w-5 h-5 bg-[#F97316] rounded-full border-4 border-white shadow-sm"></div>
            <p className="text-[#F97316] font-bold mb-2 font-['JetBrains_Mono']">2021.03 - Present</p>
            <h3 className="text-2xl font-black text-[#0F172A] mb-2">(주)애자일소다 / 기술영업(선임)</h3>
            <p className="text-[#1E293B] leading-relaxed">
              - sales-jyb-crm 아키텍처 설계 및 데이터 파이프라인 구축<br/>
              - AI Agent 계약 체결 (30억 규모)
            </p>
          </div>

          <div className="relative">
            <div className="absolute -left-[41px] top-1 w-5 h-5 bg-[#1E293B] rounded-full border-4 border-white shadow-sm"></div>
            <p className="text-[#1E293B]/60 font-bold mb-2 font-['JetBrains_Mono']">2018.01 - 2021.02</p>
            <h3 className="text-2xl font-black text-[#0F172A] mb-2">(주)핀텔 / 기술영업(선임)</h3>
            <p className="text-[#1E293B] leading-relaxed">
              - B2B 엔터프라이즈 어카운트 관리 및 신규 판로 개척<br/>
              - 주요 클라이언트 협상 및 계약 체결 (연 매출 3% 성장 기여)
            </p>
          </div>
        </div>
      </section>

      {/* E. 푸터 (명함형 연락처) */}
      <footer id="contact" className="bg-[#0F172A] pt-32 pb-20 px-6 border-t border-white/10 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-[#F8FAFC] mb-16 tracking-tight">
            새로운 기회를 논하고자 합니다.
          </h2>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-6">
            <a href="mailto:sales.jyb@gmail.com" className="w-full md:w-auto flex items-center justify-center gap-4 px-8 py-5 bg-[#1E293B] hover:bg-[#F97316] text-[#F8FAFC] font-medium transition-all duration-300 border border-white/10 hover:border-[#F97316] shadow-xl group">
              <Mail className="w-5 h-5 text-[#F97316] group-hover:text-white transition-colors" />
              <span>sales.jyb@gmail.com</span>
            </a>

            <a href="tel:010-2022-9852" className="w-full md:w-auto flex items-center justify-center gap-4 px-8 py-5 bg-[#1E293B] hover:bg-[#F97316] text-[#F8FAFC] font-medium transition-all duration-300 border border-white/10 hover:border-[#F97316] shadow-xl group">
              <Phone className="w-5 h-5 text-[#F97316] group-hover:text-white transition-colors" />
              <span>010-2022-9852</span>
            </a>

            <a href="https://www.linkedin.com/in/youngbeen-jeon-3206ab256" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto flex items-center justify-center gap-4 px-8 py-5 bg-[#1E293B] hover:bg-[#F97316] text-[#F8FAFC] font-medium transition-all duration-300 border border-white/10 hover:border-[#F97316] shadow-xl group">
              <Linkedin className="w-5 h-5 text-[#F97316] group-hover:text-white transition-colors" />
              <span>LinkedIn Profile</span>
            </a>
          </div>
        </div>
      </footer>

      {/* 💡 깔끔하고 직관적인 1단계 확대 모달창 */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0F172A]/95 backdrop-blur-sm p-4 md:p-10 transition-opacity cursor-zoom-out"
          onClick={() => setIsModalOpen(false)}
        >
          {/* X 닫기 버튼 */}
          <button 
            className="absolute top-6 right-6 z-[110] text-white hover:text-[#F97316] bg-black/50 p-2 rounded-full transition-colors"
            onClick={(e) => { e.stopPropagation(); setIsModalOpen(false); }}
          >
            <X className="w-8 h-8" />
          </button>

          {/* 확대된 이미지 영역 (화면에 꽉 차게 1번만 확대) */}
          <div className="relative max-w-7xl w-full h-full flex items-center justify-center">
            <img
              src="/CRM-Screen.jpg"
              alt="CRM Dashboard Interface Enlarged"
              className="max-w-full max-h-full object-contain rounded-lg shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/10"
            />
          </div>
          
          {/* 하단 친절한 안내 문구 */}
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] pointer-events-none">
            <span className="bg-black/80 text-white px-6 py-2 rounded-full text-sm backdrop-blur-md border border-white/20 shadow-xl font-medium">
              아무 곳이나 클릭하여 닫기
            </span>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}} />
    </div>
  );
}