
import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, Linkedin, Globe, Shield } from 'lucide-react';

const ContactFooter: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#050b15] text-slate-400 py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-3 text-white mb-8">
              <div className="text-2xl font-serif font-bold tracking-tighter border-b-2 border-blue-500 pb-1">CHK</div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-widest leading-none">江苏创凯</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-tighter mt-1">Law Firm</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-8 pr-4 italic">
              “创建未来，凯泽稷律”。<br />
              根植无锡，以更开放的姿态，为客户提供具有战略深度的法律支持。
            </p>
            <div className="flex space-x-5">
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300">
                <MessageSquare size={18} />
              </a>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white text-sm font-bold tracking-widest uppercase mb-8 flex items-center">
              <span className="w-8 h-px bg-blue-500 mr-3"></span>
              联系我们
            </h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4 group">
                <div className="p-2 bg-blue-500/10 rounded group-hover:bg-blue-500/20 transition-colors">
                  <Phone size={16} className="text-blue-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase text-slate-500 mb-1">咨询热线</span>
                  <span className="text-slate-200">0510 - 85XX - XXXX</span>
                </div>
              </li>
              <li className="flex items-start space-x-4 group">
                <div className="p-2 bg-blue-500/10 rounded group-hover:bg-blue-500/20 transition-colors">
                  <Mail size={16} className="text-blue-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase text-slate-500 mb-1">电子邮箱</span>
                  <span className="text-slate-200">office@chuangkai-law.com</span>
                </div>
              </li>
              <li className="flex items-start space-x-4 group">
                <div className="p-2 bg-blue-500/10 rounded group-hover:bg-blue-500/20 transition-colors">
                  <MapPin size={16} className="text-blue-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase text-slate-500 mb-1">律所地址</span>
                  <span className="text-slate-200 leading-relaxed text-sm">
                    江苏省无锡市滨湖区<br />梁清路81号601室
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-bold tracking-widest uppercase mb-8 flex items-center">
              <span className="w-8 h-px bg-blue-500 mr-3"></span>
              快捷导航
            </h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#about" className="hover:text-blue-400 transition-colors flex items-center group">
                <span className="w-0 group-hover:w-3 h-px bg-blue-400 mr-0 group-hover:mr-2 transition-all"></span>
                律所简介
              </a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors flex items-center group">
                <span className="w-0 group-hover:w-3 h-px bg-blue-400 mr-0 group-hover:mr-2 transition-all"></span>
                业务领域
              </a></li>
              <li><a href="#culture" className="hover:text-blue-400 transition-colors flex items-center group">
                <span className="w-0 group-hover:w-3 h-px bg-blue-400 mr-0 group-hover:mr-2 transition-all"></span>
                人和文化
              </a></li>
              <li><a href="#join" className="hover:text-blue-400 transition-colors flex items-center group">
                <span className="w-0 group-hover:w-3 h-px bg-blue-400 mr-0 group-hover:mr-2 transition-all"></span>
                精英加盟
              </a></li>
            </ul>
          </div>

          {/* Trust/QR Column */}
          <div>
            <h4 className="text-white text-sm font-bold tracking-widest uppercase mb-8 flex items-center">
              <span className="w-8 h-px bg-blue-500 mr-3"></span>
              数字化门户
            </h4>
            <div className="relative group p-4 bg-white/[0.03] border border-white/10 rounded-2xl inline-block overflow-hidden transition-all hover:border-blue-500/30">
              <div className="w-32 h-32 bg-slate-800/50 flex flex-col items-center justify-center text-[10px] text-slate-500 rounded-lg border border-slate-700/50 border-dashed">
                <Shield size={24} className="mb-2 opacity-20" />
                <span>官方认证公众号</span>
              </div>
              <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <p className="mt-4 text-[10px] text-slate-500 tracking-wider">
              扫码关注：获取最新法律研报与行业资讯
            </p>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-widest text-slate-600 uppercase">
          <p>© 2026 江苏创凯律师事务所 JIANGSU CHUANGKAI LAW FIRM. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-blue-400 transition-colors">法律声明</a>
            <a href="#" className="hover:text-blue-400 transition-colors">苏ICP备88888888号</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;
