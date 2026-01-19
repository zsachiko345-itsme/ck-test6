
import React from 'react';
import { Coffee, Rocket, Heart, BookOpen } from 'lucide-react';

const CultureSection: React.FC = () => {
  const perks = [
    { icon: <Rocket size={18} />, title: "极速成长", desc: "导师制一对一带教。" },
    { icon: <Heart size={18} />, title: "人和生态", desc: "利益共享，零内耗。" },
    { icon: <BookOpen size={18} />, title: "学术沙龙", desc: "每周实务案例研讨。" },
    { icon: <Coffee size={18} />, title: "灵动空间", desc: "滨湖湖景办公氛围。" },
  ];

  return (
    <section id="culture" className="py-20 bg-slate-900 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-400 font-bold tracking-[0.4em] uppercase text-[10px]">Firm Culture</span>
            <h2 className="text-3xl md:text-4xl font-bold serif-font mt-4 mb-6 leading-tight">
              构建有温度的<br />
              <span className="text-blue-400 italic">专业共同体</span>
            </h2>
            <p className="text-slate-400 mb-8 text-sm leading-relaxed max-w-md">
              创凯相信，优秀的律所不应只是条文的工厂，更应是智慧碰撞与人文关怀的港湾。每一份才华都能在这里得到充分包容。
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-10">
              {perks.map((perk, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <div className="text-blue-400 mt-0.5">{perk.icon}</div>
                  <div>
                    <h4 className="font-bold text-xs mb-1">{perk.title}</h4>
                    <p className="text-[10px] text-slate-500 leading-tight">{perk.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div id="join" className="group cursor-pointer inline-flex items-center space-x-4 px-6 py-3 bg-white text-blue-900 rounded-lg font-bold hover:bg-blue-50 transition-all text-sm">
              <span>加入我们</span>
              <div className="w-5 h-5 rounded-full bg-blue-900 text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                →
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Team" 
                className="rounded-2xl w-full h-64 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Meeting" 
                className="rounded-2xl w-full h-64 object-cover mt-8 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CultureSection;
