"use client";

import React from 'react';
import { Linkedin, Globe, Mail, MoreVertical, MessageCircle, Phone, X } from 'lucide-react';

export default function Home() {
  const socialIcons = [
    { icon: <MessageCircle size={24} />, url: "https://wa.me/966537817109" },
    { icon: <Globe size={24} />, url: "https://afrahalharbi.netlify.app" },
    { icon: <Mail size={24} />, url: "mailto:afrah@mytrip.company" },
    { icon: <Linkedin size={24} />, url: "https://www.linkedin.com/in/afrah-alharbi36/" },
    { icon: <Phone size={24} />, url: "tel:+966537817109" },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center pt-16 pb-20 px-6 relative z-10">
      {/* Small Company Logo in Corner */}
      <div className="absolute top-6 left-6 z-20">
        <img 
          src="/assets/small-logo.png" 
          alt="Company Logo" 
          className="w-10 h-10 object-contain opacity-80 hover:opacity-100 transition-opacity"
        />
      </div>
      <div className="w-full max-w-md flex flex-col items-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out">
        
        {/* Avatar Section */}
        <div className="relative group pt-12">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-zinc-800 shadow-2xl">
            <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
              <img 
                src="/assets/myprofile.jpeg" 
                alt="Afrah Alharbi" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = '<span class="text-4xl font-light text-zinc-400 font-sans">A</span>';
                }}
              />
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="text-center space-y-4 pt-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white">
            Afrah Alharbi
          </h1>
          <div className="space-y-2">
            <p className="text-zinc-300 font-serif font-semibold text-lg md:text-xl leading-relaxed max-w-[320px] mx-auto opacity-90">
              Co-founder & CTO @ My Trip
            </p>
            <p className="text-zinc-400 font-serif font-medium text-base md:text-lg leading-relaxed max-w-[340px] mx-auto opacity-80">
              Building smarter travel experiences through technology.
            </p>
          </div>
        </div>

        {/* Social Icons Row */}
        <div className="flex items-center justify-center gap-8 py-6">
          {socialIcons.map((social, i) => (
            <a 
              key={i} 
              href={social.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-300 hover:text-blue-400 active:text-blue-500 transition-all duration-300 hover:scale-125 active:scale-90 transform"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Slogans Section */}
        <div className="text-center space-y-1 py-4 font-serif">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            .Travel with Peace
          </h2>
          <p className="text-xl md:text-2xl font-medium text-blue-400/80 tracking-wide">
            .A Smarter Journey Every Step
          </p>
        </div>

        {/* Featured Card */}
        <div className="w-full pt-4">
          <a 
            href="https://mytrip.company" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full glass-panel rounded-[2rem] overflow-hidden transition-all duration-500 hover:scale-[1.03] active:scale-[0.98] group relative"
          >
            {/* Image Container with subtle glow */}
            <div className="aspect-video w-full relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 z-10"></div>
              <img 
                src="/assets/mytrip-logo.png" 
                alt="My Trip Logo" 
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-white/5"><div class="text-white font-bold text-4xl tracking-tighter italic opacity-80 group-hover:opacity-100 transition-opacity">MY TRIP</div></div>';
                }}
              />
            </div>
            
            {/* Card Content Overlay/Footer */}
            <div className="px-8 py-6 flex flex-col gap-1 bg-white/5 backdrop-blur-md border-t border-white/10" dir="rtl">
              <div className="flex items-center justify-between">
                <span className="text-white font-semibold text-lg tracking-wide">My Trip | رحلتي</span>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-blue-500 transition-colors duration-300">
                  <Globe size={16} className="text-white" />
                </div>
              </div>
              <p className="text-zinc-400 text-sm font-medium">تجربة سفر أذكى وأكثر سلاسة</p>
            </div>
            
            {/* Subtle Reflection Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          </a>
        </div>

        {/* Footer */}
        <div className="pt-20 w-full flex flex-col items-center space-y-6">
          <div className="flex gap-4 text-zinc-500 text-xs font-medium">
            <span>Cookie Preferences</span>
            <span>•</span>
            <span>Report</span>
            <span>•</span>
            <span>Privacy</span>
          </div>
        </div>
      </div>
    </main>
  );
}

