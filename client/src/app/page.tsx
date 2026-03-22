'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="bg-[#0f1014] text-white min-h-screen font-sans overflow-x-hidden selection:bg-[#acfc47] selection:text-black">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />

      {/* Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl bg-[#1a1c23]/80 backdrop-blur-md text-white px-8 py-4 rounded-full flex justify-between items-center z-50 border border-white/10 shadow-xl">
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <a href="#" className="hover:text-[#acfc47] transition">About Us</a>
          <a href="#" className="hover:text-[#acfc47] transition">Services</a>
        </div>
        <div className="flex items-center space-x-2 text-xl font-bold cursor-pointer">
          <div className="text-[#acfc47] text-2xl animate-[spin_10s_linear_infinite]">✺</div>
          <span>Creatix</span>
        </div>
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <a href="#" className="hover:text-[#acfc47] transition">Projects</a>
          <a href="#" className="hover:text-[#acfc47] transition">Reviews</a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-white text-black pt-40 pb-0 px-4 rounded-b-[4rem] md:rounded-b-[5rem] text-center relative overflow-hidden shadow-lg shadow-[#acfc47]/10 w-full max-w-[1400px] mx-auto">
        <div className="absolute top-24 left-12 md:left-32 text-[#acfc47] text-6xl animate-pulse hidden md:block">✺</div>
        <div className="absolute top-32 right-12 md:right-32 text-[#acfc47] opacity-60 hidden md:block">
           <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M12 2v20M2 12h20 mx-auto"/></svg>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold max-w-5xl mx-auto leading-[1.05] tracking-tight">
          Empowering Brands <br className="hidden md:block" /> Through Creative Solutions
        </h1>
        
        <div className="mt-16 flex flex-col md:flex-row justify-between items-end w-full max-w-6xl mx-auto px-4 relative z-10 pb-0 gap-8 md:gap-0">
          <div className="text-left max-w-xs mb-8 order-2 md:order-1 hidden md:block">
            <p className="text-sm text-gray-500 font-medium leading-relaxed">
              From web development to branding, we deliver innovative strategies that elevate your brand and drive growth. Let's create something exceptional together.
            </p>
            <button className="mt-8 border border-gray-300 rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-black hover:text-white transition duration-300">
              Innovate Your Brand
            </button>
          </div>
          
          <div className="relative w-full md:w-[450px] lg:w-[500px] h-[350px] md:h-[500px] flex items-end justify-center rounded-t-full bg-gray-100/50 overflow-hidden order-1 md:order-2 mx-auto">
             <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800&h=800" alt="Smiling professional" className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition duration-700" />
             
             <div className="absolute bottom-6 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 w-[90%] justify-center">
               <button className="bg-[#acfc47] text-black px-8 py-3.5 rounded-full font-bold shadow-xl shadow-[#acfc47]/20 hover:scale-105 transition active:scale-95 text-sm md:text-base">Start Your Project</button>
               <button className="bg-white/30 backdrop-blur-md border border-white/20 text-black px-8 py-3.5 rounded-full font-bold hover:bg-black hover:text-white transition active:scale-95 text-sm md:text-base hidden sm:block">Let's Collaborate</button>
             </div>
          </div>

          <div className="text-right mb-8 order-3 hidden md:block">
            <div className="flex text-[#acfc47] space-x-1 justify-end text-xl mb-1">
               <Star className="fill-current w-5 h-5" />
               <Star className="fill-current w-5 h-5" />
               <Star className="fill-current w-5 h-5" />
               <Star className="fill-current w-5 h-5" />
               <Star className="fill-current w-5 h-5" />
            </div>
            <div className="text-3xl lg:text-4xl font-black mt-2">10 Years</div>
            <div className="text-xs text-gray-500 font-bold tracking-widest uppercase mt-1">Experience</div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="border-b border-white/5 relative z-20">
         <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-2 lg:grid-cols-4 gap-y-12 lg:gap-8 divide-x divide-white/10">
           {[
             { val: "2000+", label: "Company" },
             { val: "10+", label: "Years Exp." },
             { val: "800+", label: "Hours of Digital" },
             { val: "150M+", label: "In Tracked Revenue" }
           ].map((stat, i) => (
             <div key={i} className={`text-center px-4 ${(i === 0 || i === 2) ? 'border-none lg:border-solid w-full' : ''}`}>
               <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.val}</div>
               <div className="text-gray-500 text-xs font-semibold tracking-wider uppercase">{stat.label}</div>
             </div>
           ))}
         </div>
      </div>

      {/* Masterpieces Section */}
      <div className="py-24 max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h2 className="text-4xl md:text-[3.5rem] font-bold text-white leading-[1.1] tracking-tight">
            Turning Ideas Into Masterpieces
          </h2>
          
          <div className="relative mt-12 group">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800&h=600" alt="Team working" className="rounded-[2rem] grayscale hover:grayscale-0 transition duration-700 w-full h-[300px] md:h-[400px] object-cover bg-neutral-900 border border-white/5" />
            
            <div className="absolute -bottom-8 left-4 md:left-8 bg-[#acfc47] text-black p-6 font-black rounded-2xl max-w-[220px] shadow-2xl flex items-center justify-between group-hover:scale-105 transition duration-500 h-28 transform -rotate-2">
               <span className="text-sm leading-tight tracking-wide">A CREATIVE DESIGN<br/>AGENCY</span>
               <div className="w-1.5 h-full bg-black/20 rounded-full ml-4"></div>
            </div>
          </div>
        </div>
        <div className="flex flex-col h-full justify-between pt-4 md:pt-12 lg:pl-8">
          <p className="text-gray-400 text-lg leading-relaxed pt-2 font-medium">
            We may be a compact team, but our creativity knows no bounds. By staying agile and working hand-in-hand with our clients, we transform ideas into cutting-edge designs that make a lasting impression.
          </p>
          <div className="mt-16 md:mt-12 lg:mt-auto relative">
             <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600&h=800" alt="Creative person" className="rounded-[2em] w-full md:w-3/4 ml-auto grayscale hover:grayscale-0 transition duration-700 h-[380px] object-cover bg-neutral-900 border border-white/5" />
             <div className="absolute -top-8 right-1/2 translate-x-3/4 text-[#acfc47] opacity-60 hidden md:block">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5"><path d="M12 2v20M2 12h20 M4.9 4.9l14.2 14.2 M4.9 19.1L19.1 4.9"/></svg>
             </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-24 max-w-6xl mx-auto px-4">
        <div className="bg-[#111216] rounded-[3rem] p-8 md:p-14 border border-white/5 relative overflow-hidden flex flex-col lg:flex-row gap-16">
           
           <div className="absolute left-[-10%] top-[-10%] w-[50%] h-[50%] bg-[#acfc47]/5 blur-[100px] rounded-full pointer-events-none"></div>

           <div className="flex-1 relative z-10 w-full">
             <div className="mb-10">
               <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 flex flex-wrap items-center gap-4">
                 Our <span className="bg-[#acfc47] text-black px-6 py-1.5 rounded-2xl inline-block -rotate-2 text-3xl md:text-4xl shadow-lg shadow-[#acfc47]/10">Services</span>
               </h2>
               <p className="text-gray-400 text-lg max-w-sm font-medium">We offer a range of creative and digital services designed to help your brand stand out.</p>
             </div>

             <div className="space-y-4">
                {[
                  { name: 'UI/UX Design', active: true },
                  { name: 'Web Development', active: false },
                  { name: '3D Designs', active: false },
                  { name: 'Motion Graphics', active: false }
                ].map((s,i) => (
                   <div key={i} className={`flex justify-between items-center border border-white/10 rounded-full px-6 md:px-8 py-5 cursor-pointer transition duration-300 group ${s.active ? 'bg-white/5 border-white/20' : 'hover:bg-white/5'}`}>
                     <div className="flex items-center space-x-6">
                       <span className={`font-mono text-sm ${s.active ? 'text-[#acfc47]' : 'text-gray-600 group-hover:text-[#acfc47] transition'}`}>0{i+1}</span>
                       <span className="text-white font-bold text-lg md:text-xl tracking-tight">{s.name}</span>
                     </div>
                     <ArrowRight size={20} className={`${s.active ? "text-white" : "text-gray-600 group-hover:text-white transition transform group-hover:translate-x-1"}`}/>
                   </div>
                ))}
             </div>
           </div>

           <div className="flex-1 relative w-full lg:w-1/2 min-h-[400px] md:min-h-[500px] lg:min-h-0">
              <div className="w-full h-full relative group rounded-[2.5rem] overflow-hidden border border-white/5 bg-neutral-900">
                <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800&h=1000" alt="Design process" className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition duration-700 hover:scale-105" />
              </div>
              
              <div className="absolute right-0 top-6 md:top-12 md:-right-6 bg-black text-white p-6 rounded-3xl w-64 shadow-2xl border border-white/10 backdrop-blur-xl z-20">
                <div className="text-xs text-gray-400 mb-3 font-semibold tracking-wider uppercase">Ever wondered how design magic happens?</div>
                <button className="flex items-center justify-between w-full font-bold mt-2 hover:text-[#acfc47] transition group">
                  See how we work <ArrowRight size={16} className="transform group-hover:translate-x-1 transition"/>
                </button>
              </div>

              <div className="absolute left-4 bottom-8 md:-left-12 bg-[#acfc47] text-black p-6 md:p-8 rounded-[2rem] w-[280px] shadow-2xl z-20 hover:-translate-y-2 transition duration-500">
                <div className="font-bold mb-6 text-xl leading-tight">Looking for design experts who can bring your vision to life?</div>
                <button className="flex items-center justify-between w-full font-black bg-white px-6 py-4 rounded-full hover:bg-black hover:text-[#acfc47] transition duration-300">
                  Meet our expert <ArrowRight size={18}/>
                </button>
              </div>
           </div>
        </div>
      </div>

      {/* Marquee Banner */}
      <div className="py-12 my-8 border-y border-white/5 overflow-hidden bg-[#acfc47]/[0.02]">
        <div className="flex whitespace-nowrap" style={{ animation: 'marquee 20s linear infinite' }}>
           <div className="flex items-center space-x-12 text-6xl md:text-8xl font-black italic uppercase tracking-tighter text-white">
             {Array(8).fill(0).map((_, i) => (
               <React.Fragment key={i}>
                 <span className="hover:text-[#acfc47] transition duration-300 cursor-default">Innovate</span>
                 <span className="text-[#acfc47] not-italic text-5xl">✦</span>
                 <span className="hover:text-[#acfc47] transition duration-300 cursor-default">Inspire</span>
                 <span className="text-[#acfc47] not-italic text-5xl">✦</span>
                 <span className="hover:text-[#acfc47] transition duration-300 cursor-default">Create</span>
                 <span className="text-[#acfc47] not-italic text-5xl">✦</span>
               </React.Fragment>
             ))}
           </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-24 max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-4xl md:text-5xl font-bold flex flex-wrap items-center gap-4">
            Meet <span className="bg-[#acfc47] text-black px-6 py-2 rounded-xl text-3xl md:text-4xl -rotate-2">the Team</span>
          </h2>
          <button className="hidden md:flex items-center gap-2 border border-white/20 rounded-full px-6 py-3 font-semibold hover:bg-white hover:text-black transition">
            View All Team
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {/* Team Cards */}
           {[
             { name: "John Smith", role: "CEO and Founder", src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" },
             { name: "Sarah Davis", role: "Design Director", src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400" },
             { name: "Michael Chang", role: "Lead Developer", src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" }
           ].map((member, i) => (
             <div key={i} className="bg-[#111216] border border-white/5 rounded-3xl p-6 hover:bg-[#1a1c23] hover:border-white/10 transition duration-300">
               <div className="flex items-center gap-4 mb-6">
                 <img src={member.src} alt={member.name} className="w-16 h-16 rounded-full object-cover grayscale" />
                 <div>
                   <h3 className="text-xl font-bold">{member.name}</h3>
                   <div className="text-[#acfc47] text-sm font-semibold mt-1">{member.role}</div>
                 </div>
               </div>
               <p className="text-gray-400 text-sm leading-relaxed mb-8">
                 10+ years of experience in leading amazing teams to building world class products.
               </p>
               <button className="w-full border border-white/10 rounded-xl py-3 text-sm font-bold hover:bg-white hover:text-black transition flex justify-center items-center gap-2">
                 Read full bio <ArrowRight size={14}/>
               </button>
             </div>
           ))}
        </div>
      </div>

      {/* Footer / CTA Section */}
      <footer className="bg-[#acfc47] text-black pt-20 rounded-t-[4rem]">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-5 gap-16 pb-20 border-b border-black/10">
           <div className="lg:col-span-3">
             <h2 className="text-4xl md:text-6xl font-black leading-[1.1] mb-6">Get in Touch Today!</h2>
             <p className="font-semibold text-lg mb-8 max-w-lg opacity-80">Let's transform your vision into exceptional digital experiences. Whether you're looking for a complete rebrand or a stunning new website.</p>
             <div className="flex bg-white rounded-full p-2 max-w-md shadow-xl border border-black/5">
               <input type="email" placeholder="Enter your email" className="bg-transparent flex-1 px-4 outline-none text-black font-semibold placeholder:text-gray-400" />
               <button className="bg-black text-[#acfc47] px-6 md:px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition shadow-lg shrink-0">Subscribe</button>
             </div>
           </div>
           
           <div className="lg:col-span-2 hidden md:grid grid-cols-2 gap-8 text-sm font-semibold">
              <div>
                <h3 className="font-black text-lg mb-4">Company</h3>
                <ul className="space-y-3 opacity-80">
                  <li><a href="#" className="hover:underline">About Us</a></li>
                  <li><a href="#" className="hover:underline">Careers</a></li>
                  <li><a href="#" className="hover:underline">Newsroom</a></li>
                  <li><a href="#" className="hover:underline">Contact</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-black text-lg mb-4">Social</h3>
                <ul className="space-y-3 opacity-80">
                  <li><a href="#" className="hover:underline">Instagram</a></li>
                  <li><a href="#" className="hover:underline">Twitter / X</a></li>
                  <li><a href="#" className="hover:underline">LinkedIn</a></li>
                  <li><a href="#" className="hover:underline">Dribbble</a></li>
                </ul>
              </div>
           </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center text-sm font-bold">
          <div className="flex items-center space-x-2 text-3xl mb-4 md:mb-0">
            <span className="text-black animate-[spin_10s_linear_infinite]">✺</span>
            <span>Creatix</span>
          </div>
          <div className="opacity-60 text-xs md:text-sm text-center md:text-right font-medium">
             © 2026 Creatix Agency. <br className="md:hidden"/>All rights reserved. Designed for Excellence.
          </div>
        </div>
      </footer>
    </div>
  );
}
