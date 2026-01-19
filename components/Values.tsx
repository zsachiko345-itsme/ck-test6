
import React from 'react';
import { Users, Heart, Globe, Compass } from 'lucide-react';

const Values: React.FC = () => {
  const values = [
    {
      icon: <Users className="text-blue-600" size={28} />,
      title: "人和之道",
      description: "坚持‘以人为本’，对内构建互助共进生态，对外通过温和坚定的手段化解矛盾。"
    },
    {
      icon: <Globe className="text-blue-600" size={28} />,
      title: "开放格局",
      description: "打破执业边界，拥抱新技术思维，向全行业开放合作接口，共创服务新格局。"
    },
    {
      icon: <Compass className="text-blue-600" size={28} />,
      title: "包容生态",
      description: "海纳百川，无论是交叉业务还是多元背景，创凯都是释放才华的磁场。"
    },
    {
      icon: <Heart className="text-blue-600" size={28} />,
      title: "凯泽社会",
      description: "持续投入法律援助与公益，践行社会责任，让法律温度泽被更广阔的稷民。"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-10 right-[-2%] text-[10rem] font-serif font-black text-slate-50 select-none leading-none z-0 opacity-50">
        CHK
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold tracking-[0.4em] uppercase text-[10px]">Our Philosophy</span>
          <h2 className="text-3xl md:text-4xl font-bold serif-font text-slate-900 mt-2">创建未来 · 凯泽稷律</h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div key={i} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-lg transition-all">
              <div className="mb-6 text-blue-600">
                {v.icon}
              </div>
              <h3 className="text-lg font-bold serif-font text-slate-900 mb-3">{v.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
