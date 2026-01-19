
import React from 'react';
import { Award, Star, Trophy, CheckCircle } from 'lucide-react';

const Honors: React.FC = () => {
  const honors = [
    {
      title: "江苏省优秀律师事务所",
      year: "2024",
      issuer: "江苏省律师协会",
      icon: <Trophy className="text-amber-500" size={28} />
    },
    {
      title: "无锡市滨湖区法治建设先进单位",
      year: "2025",
      issuer: "滨湖区司法局",
      icon: <Award className="text-amber-500" size={28} />
    },
    {
      title: "企业合规管理示范单位",
      year: "2023",
      issuer: "行业信誉认证中心",
      icon: <Star className="text-amber-500" size={28} />
    },
    {
      title: "最具潜力成长型律所",
      year: "2025",
      issuer: "法律先锋评选组委会",
      icon: <CheckCircle className="text-amber-500" size={28} />
    }
  ];

  return (
    <section id="honors" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold serif-font text-slate-900 mb-4">荣誉与资质</h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {honors.map((honor, i) => (
            <div key={i} className="flex flex-col items-center p-6 bg-slate-50 border border-slate-100 rounded-xl text-center group transition-all">
              <div className="mb-4 text-amber-500">
                {honor.icon}
              </div>
              <h3 className="text-sm font-bold text-slate-900 mb-1 leading-tight">
                {honor.title}
              </h3>
              <p className="text-[10px] text-slate-400 mb-3">{honor.issuer}</p>
              <span className="text-[10px] font-mono font-bold py-0.5 px-2.5 bg-slate-200 text-slate-600 rounded-full">
                {honor.year}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Honors;
