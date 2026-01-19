
import React, { useEffect, useState } from 'react';
import { TrendingUp, MessageSquare, BookOpen, Bell, ArrowRight, ChevronRight } from 'lucide-react';

const newsItems = [
  {
    type: "创收动态",
    title: "2025年度创收实现稳步增长",
    date: "01-10",
    icon: <TrendingUp size={14} />,
    tag: "年度总结"
  },
  {
    type: "主任寄语",
    title: "主任2026新春寄语：聚势而强",
    date: "01-05",
    icon: <MessageSquare size={14} />,
    tag: "回归展望"
  },
  {
    type: "月度培训",
    title: "1月青年律师：刑民交叉案件实务研讨",
    date: "01-15",
    icon: <BookOpen size={14} />,
    tag: "技能提升"
  },
  {
    type: "行业动态",
    title: "创凯受邀参加长三角法律服务论坛",
    date: "01-12",
    icon: <Bell size={14} />,
    tag: "业界交流"
  }
];

const Hero: React.FC = () => {
  const [newsIndex, setNewsIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setNewsIndex((prev) => (prev + 1) % newsItems.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen min-h-[750px] flex items-center justify-center overflow-hidden bg-[#0a192f]">
      {/* Background with dynamic overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Modern Law Office" 
          className="w-full h-full object-cover opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a192f]/60 via-[#0a192f] to-[#0a192f]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Main Centered Content */}
          <div className="flex-grow text-center lg:text-center">
            <div className="inline-flex items-center space-x-3 px-4 py-2 mb-8 border border-blue-400/20 rounded-lg bg-blue-500/10 backdrop-blur-md mx-auto">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="text-[11px] font-bold tracking-[0.4em] uppercase text-blue-100">2026 焕新回归 · 凯泽稷律</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold serif-font mb-8 leading-[1.1] tracking-tight text-white">
              创建未来<br />
              <span className="bg-gradient-to-r from-blue-200 via-blue-400 to-indigo-300 bg-clip-text text-transparent italic tracking-tighter">凯泽稷律</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl font-light leading-relaxed mx-auto">
              江苏创凯律师事务所：以<span className="text-white font-medium border-b-2 border-blue-500 pb-1">人和</span>为本，以<span className="text-white font-medium border-b-2 border-blue-500 pb-1">包容</span>为局。<br className="hidden md:block" />
              植根无锡，智领未来。
            </p>

            <div className="flex flex-wrap justify-center gap-5">
              <a href="#about" className="px-10 py-4 bg-blue-600 text-white rounded-lg font-bold transition-all hover:bg-blue-700 shadow-xl shadow-blue-900/40 flex items-center group">
                <span>探索创凯之道</span>
                <ChevronRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="px-10 py-4 border border-white/30 hover:border-white/60 text-white backdrop-blur-sm rounded-lg font-semibold transition-all hover:bg-white/5">
                即刻开启咨询
              </a>
            </div>
          </div>

          {/* Right Sidebar - Semi-transparent Square Block Layout */}
          <div className="hidden lg:block w-[380px] shrink-0">
            <div className="space-y-4">
              {/* News Header Square */}
              <div className="bg-blue-500/10 backdrop-blur-xl border border-blue-400/20 p-6 rounded-2xl shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center text-blue-300 font-bold tracking-widest text-xs">
                    <Bell size={16} className="mr-2" />
                    最新动态 / NEWS
                  </div>
                  <div className="flex space-x-1">
                    {newsItems.map((_, i) => (
                      <div key={i} className={`h-1 rounded-full transition-all duration-500 ${i === newsIndex ? 'w-4 bg-blue-400' : 'w-1 bg-white/20'}`}></div>
                    ))}
                  </div>
                </div>
                
                {/* Rotating Feature Content */}
                <div className="relative h-24 overflow-hidden mb-2">
                  {newsItems.map((item, i) => (
                    <div 
                      key={i}
                      className={`absolute inset-0 transition-all duration-700 ease-in-out transform flex flex-col justify-center ${
                        i === newsIndex ? 'translate-y-0 opacity-100 scale-100' : 
                        i < newsIndex ? '-translate-y-12 opacity-0 scale-95' : 'translate-y-12 opacity-0 scale-95'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-[10px] font-mono bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded border border-blue-400/20">{item.tag}</span>
                        <span className="text-[10px] text-slate-500 font-mono">{item.date}</span>
                      </div>
                      <h4 className="text-lg font-bold text-white leading-tight hover:text-blue-300 transition-colors cursor-pointer">
                        {item.title}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sub-Square Mini List */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-400/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl hover:bg-blue-400/10 transition-all cursor-pointer group shadow-lg">
                  <div className="text-blue-400/60 mb-3 group-hover:text-blue-400 transition-colors"><TrendingUp size={24} /></div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">年度总结</div>
                  <div className="text-xs text-slate-200 mt-1 font-medium">2025创收报告</div>
                </div>
                <div className="bg-blue-400/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl hover:bg-blue-400/10 transition-all cursor-pointer group shadow-lg">
                  <div className="text-blue-400/60 mb-3 group-hover:text-blue-400 transition-colors"><BookOpen size={24} /></div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">人才培养</div>
                  <div className="text-xs text-slate-200 mt-1 font-medium">1月实务研修</div>
                </div>
              </div>

              {/* Wide Square Action Area */}
              <div className="bg-gradient-to-br from-blue-600/20 to-indigo-600/10 backdrop-blur-xl border border-blue-400/20 p-5 rounded-2xl flex items-center justify-between group cursor-pointer hover:border-blue-400/40 transition-all shadow-xl">
                <div>
                  <h5 className="text-white text-sm font-bold">数字化创凯门户</h5>
                  <p className="text-[10px] text-slate-400 mt-1">在线预约律师，查询办案进度</p>
                </div>
                <div className="bg-white/10 p-2 rounded-lg group-hover:bg-blue-500 transition-colors text-white shadow-inner">
                  <ArrowRight size={18} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative vertical line */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 h-24 w-px bg-gradient-to-t from-blue-500/50 to-transparent"></div>
    </section>
  );
};

export default Hero;
