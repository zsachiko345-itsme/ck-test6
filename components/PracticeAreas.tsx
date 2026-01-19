
import React from 'react';
import { Building2, Briefcase, Gavel, FileText, Shield, Scale } from 'lucide-react';

const PracticeAreas: React.FC = () => {
  const areas = [
    // 第一行
    { title: "企业法律服务", icon: <Building2 />, desc: "涵盖从初创到上市的全生命周期合规、投融资及股权架构优化。" },
    { title: "商事争议解决", icon: <Gavel />, desc: "通过诉讼与仲裁，为客户化解复杂的商业合同及经济纠纷。" },
    { title: "劳动法律实务", icon: <Briefcase />, desc: "构建和谐劳资生态，提供降本增效的劳动用工合规方案。" },
    // 第二行
    { title: "刑事代理工作", icon: <Scale />, desc: "深耕刑事合规审查、辩护及受害人法律保护，维护法律尊严。" },
    { title: "知识产权保护", icon: <Shield />, desc: "捍卫企业创新资产，提供专利、商标及不正当竞争全域维权。" },
    { title: "金融与资本市场", icon: <FileText />, desc: "深度参与IPO、并购重组，确保资本运作的合规与安全。" },
  ];

  return (
    <section id="services" className="py-16 bg-slate-50 relative border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-bold tracking-[0.4em] uppercase text-[10px] mb-2 block">Professional Expertise</span>
          <h2 className="text-3xl md:text-4xl font-bold serif-font text-slate-900">核心专业领域</h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {areas.map((area, i) => (
            <div key={i} className="group p-7 bg-white rounded-2xl border border-slate-100 hover:border-blue-500/20 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/5 relative overflow-hidden">
              {/* Subtle hover background decoration */}
              <div className="absolute -right-4 -bottom-4 text-blue-500/5 group-hover:text-blue-500/10 transition-colors transform rotate-12 scale-150">
                {React.cloneElement(area.icon as React.ReactElement, { size: 80 })}
              </div>
              
              <div className="mb-5 text-blue-600 p-3.5 bg-blue-50 rounded-xl w-fit group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 relative z-10">
                {React.cloneElement(area.icon as React.ReactElement, { size: 24 })}
              </div>
              <h3 className="text-lg font-bold serif-font text-slate-900 mb-2.5 relative z-10">{area.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed relative z-10">{area.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
