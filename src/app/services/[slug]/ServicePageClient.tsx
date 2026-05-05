'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';

/* ─────────────────────────────────────────────
   TYPES
───────────────────────────────────────────── */
interface ServiceBenefit {icon: string;title: string;desc: string;}
interface ServiceStep {label: string;title: string;desc: string;}
interface ServiceFAQ {q: string;a: string;}
interface ServiceStat {value: string;label: string;}
interface ServiceHighlight {icon: string;text: string;}
interface ServiceData {
  slug: string;name: string;tagline: string;heroSubtitle: string;
  category: string;heroImage: string;heroImageAlt: string;
  ctaLabel: string;duration: string;durationLabel: string;
  accentGradient: string;darkGradient: string;
  stats: ServiceStat[];intro: string;introDetail: string;introImage: string;introImageAlt: string;
  highlights: ServiceHighlight[];
  benefits: ServiceBenefit[];steps: ServiceStep[];faqs: ServiceFAQ[];
  closingLine: string;galleryImages: {src: string;alt: string;caption: string;}[];
}

/* ─────────────────────────────────────────────
   STATIC DATA (images, icons, non-translated)
───────────────────────────────────────────── */
const servicesStaticData: Record<string, {
  slug: string; heroImage: string; heroImageAlt: string; duration: string;
  accentGradient: string; darkGradient: string;
  highlightIcons: string[]; benefitIcons: string[];
  introImage: string; introImageAlt: string;
  galleryImages: {src: string; alt: string; caption: string;}[];
}> = {
  'same-day-restorations': {
    slug: 'same-day-restorations',
    heroImage: '/assets/images/same_day_restoration_hero.png',
    heroImageAlt: 'Dentist using advanced CEREC milling technology to create a same-day ceramic crown restoration',
    duration: '1–2 hrs',
    accentGradient: 'from-teal-500/20 via-cyan-400/10 to-transparent',
    darkGradient: 'from-[#0f2a3f] to-[#1A3C5E]',
    highlightIcons: ['CheckCircleIcon','CheckCircleIcon','CheckCircleIcon','CheckCircleIcon'],
    benefitIcons: ['ClockIcon','SparklesIcon','CameraIcon','SwatchIcon','ShieldCheckIcon','HeartIcon'],
    introImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1bc327abe-1764654468116.png",
    introImageAlt: 'Close-up of a perfectly crafted ceramic dental crown being placed on a patient tooth',
    galleryImages: [
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_139727eb0-1772196098801.png", alt: 'Modern dental clinic with CEREC milling machine and digital scanning equipment', caption: 'In-Clinic CEREC Technology' },
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1c73fc8eb-1766590062533.png", alt: 'Dentist performing a painless dental procedure on a relaxed patient', caption: 'Comfortable Single-Visit Experience' },
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_195554683-1764981454874.png", alt: 'High-quality ceramic dental crown perfectly matched to natural tooth color', caption: 'Precision Ceramic Restorations' },
    ],
  },
  'teledentistry': {
    slug: 'teledentistry',
    heroImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1a9419f57-1766820409769.png",
    heroImageAlt: 'Patient having a teledentistry video consultation with a dentist on a laptop from home',
    duration: '20 min',
    accentGradient: 'from-blue-500/20 via-indigo-400/10 to-transparent',
    darkGradient: 'from-[#0d1f3c] to-[#1A3C5E]',
    highlightIcons: ['CheckCircleIcon','CheckCircleIcon','CheckCircleIcon','CheckCircleIcon'],
    benefitIcons: ['HomeIcon','ClockIcon','DocumentTextIcon','ShieldCheckIcon','PhotoIcon','ArrowPathIcon'],
    introImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1ceb13964-1772087755854.png",
    introImageAlt: 'Dentist conducting a professional teledentistry consultation via video call with a patient',
    galleryImages: [
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_12c789640-1764659114724.png", alt: 'Doctor using digital tablet for telemedicine consultation in a modern medical setting', caption: 'Digital-First Dental Care' },
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_10d3ff7de-1772074713388.png", alt: 'Patient smiling during a comfortable video call dental consultation from home', caption: 'Consult From Home' },
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_16bebe25b-1768306803802.png", alt: 'Secure encrypted teledentistry platform interface on a laptop screen', caption: 'Secure & Encrypted Platform' },
    ],
  },
  'teeth-whitening': {
    slug: 'teeth-whitening',
    heroImage: "https://img.rocket.new/generatedImages/rocket_gen_img_14f62f28e-1772699838312.png",
    heroImageAlt: 'Beautiful woman with a bright, radiant white smile after professional teeth whitening treatment',
    duration: '60–90 min',
    accentGradient: 'from-yellow-400/20 via-amber-300/10 to-transparent',
    darkGradient: 'from-[#1a1200] to-[#1A3C5E]',
    highlightIcons: ['CheckCircleIcon','CheckCircleIcon','CheckCircleIcon','CheckCircleIcon'],
    benefitIcons: ['SunIcon','ShieldCheckIcon','SparklesIcon','HomeIcon','CalendarIcon','UserGroupIcon'],
    introImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1b37a010d-1772698673389.png",
    introImageAlt: 'Professional teeth whitening procedure being performed with LED light activation in a dental clinic',
    galleryImages: [
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_193eab5b9-1767020895787.png", alt: 'Before and after comparison showing dramatic teeth whitening results', caption: 'Dramatic Whitening Results' },
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1d1ee47fa-1772054604928.png", alt: 'Professional LED teeth whitening treatment in progress at a dental clinic', caption: 'LED-Activated Whitening' },
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1874a7162-1772074534697.png", alt: 'Happy patient with a bright white smile after professional dental whitening treatment', caption: 'Confident, Radiant Smiles' },
    ],
  },
  'invisalign': {
    slug: 'invisalign',
    heroImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1888523c5-1772103454167.png",
    heroImageAlt: 'Young woman holding Invisalign clear aligner trays with a confident smile showing straight teeth',
    duration: '6–18 months',
    accentGradient: 'from-violet-500/20 via-purple-400/10 to-transparent',
    darkGradient: 'from-[#1a0f2e] to-[#1A3C5E]',
    highlightIcons: ['CheckCircleIcon','CheckCircleIcon','CheckCircleIcon','CheckCircleIcon'],
    benefitIcons: ['EyeSlashIcon','ArrowPathIcon','ComputerDesktopIcon','ChartBarIcon','UserGroupIcon','ShieldCheckIcon'],
    introImage: "https://img.rocket.new/generatedImages/rocket_gen_img_170c4df3d-1772074598151.png",
    introImageAlt: 'Dentist showing a patient their 3D digital smile simulation on a computer screen before Invisalign treatment',
    galleryImages: [
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_192da47b3-1772196049554.png", alt: 'Clear Invisalign aligner trays displayed on a clean white surface showing their transparency', caption: 'Virtually Invisible Aligners' },
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1fc2dce2c-1772074599368.png", alt: 'Dentist reviewing 3D digital treatment plan for Invisalign on a computer monitor', caption: '3D Digital Treatment Planning' },
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1c019f9fc-1772376107144.png", alt: 'Patient with a beautiful straight smile after completing Invisalign orthodontic treatment', caption: 'Beautiful Straight Smiles' },
    ],
  },
  'dental-implants': {
    slug: 'dental-implants',
    heroImage: "https://img.rocket.new/generatedImages/rocket_gen_img_113567aef-1771898380052.png",
    heroImageAlt: 'Dental implant model showing titanium post, abutment, and ceramic crown components in cross-section',
    duration: '3–6 months',
    accentGradient: 'from-teal-500/20 via-emerald-400/10 to-transparent',
    darkGradient: 'from-[#001a12] to-[#1A3C5E]',
    highlightIcons: ['CheckCircleIcon','CheckCircleIcon','CheckCircleIcon','CheckCircleIcon'],
    benefitIcons: ['SparklesIcon','ShieldCheckIcon','HeartIcon','UserGroupIcon','ComputerDesktopIcon','StarIcon'],
    introImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1f3ac1389-1772087717060.png",
    introImageAlt: 'Detailed dental implant procedure showing titanium post being placed into jawbone by an oral surgeon',
    galleryImages: [
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_13cadb6d3-1772311545902.png", alt: 'Detailed cross-section model of a dental implant showing titanium post and ceramic crown', caption: 'Titanium Implant Anatomy' },
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1de760c66-1767348935480.png", alt: 'Oral surgeon performing a precise dental implant placement procedure', caption: 'Precision Implant Surgery' },
      { src: "https://img.rocket.new/generatedImages/rocket_gen_img_174857320-1764654468594.png", alt: 'Patient with a complete, natural-looking smile after dental implant restoration', caption: 'Natural-Looking Results' },
    ],
  },
};

const validSlugs = ['same-day-restorations','teledentistry','teeth-whitening','invisalign','dental-implants'];

/* ─────────────────────────────────────────────
   FAQ ITEM
───────────────────────────────────────────── */
function FAQItem({ q, a }: {q: string;a: string;}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`border rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer ${open ? 'border-accent/40 bg-accent/5' : 'border-border bg-white hover:border-accent/20'}`}
      onClick={() => setOpen(!open)}>
      <div className="flex items-center justify-between px-6 py-5 gap-4">
        <span className="font-semibold text-primary text-sm md:text-base leading-snug">{q}</span>
        <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300 ${open ? 'bg-accent text-white rotate-45' : 'bg-secondary text-primary'}`}>
          <Icon name="PlusIcon" size={16} />
        </div>
      </div>
      {open &&
      <div className="px-6 pb-5">
          <p className="text-muted-foreground text-sm leading-relaxed">{a}</p>
        </div>
      }
    </div>);
}

/* ─────────────────────────────────────────────
   INTERACTIVE: IMPLANT ANATOMY (Dental Implants)
───────────────────────────────────────────── */
function ImplantAnatomy({ hoverLabel }: { hoverLabel: string }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [autoIdx, setAutoIdx] = useState(0);
  const parts = [
  { id: 0, label: 'Ceramic Crown', color: '#4ABFB5', desc: 'Custom-shaded, high-strength ceramic. Colour-matched to your natural teeth for a seamless, beautiful result.', y: 8 },
  { id: 1, label: 'Abutment', color: '#1A3C5E', desc: 'The precision connector between crown and post. Engineered for perfect alignment and long-term stability.', y: 38 },
  { id: 2, label: 'Titanium Post', color: '#9CA3AF', desc: 'Medical-grade titanium root. Fuses with your jawbone over 3–6 months through osseointegration.', y: 62 },
  { id: 3, label: 'Jawbone Integration', color: '#B45309', desc: 'Your bone grows around the titanium post — creating a foundation as strong as a natural tooth root.', y: 85 }];

  useEffect(() => {
    const t = setInterval(() => setAutoIdx((i) => (i + 1) % parts.length), 2000);
    return () => clearInterval(t);
  }, [parts.length]);

  const active = hovered !== null ? hovered : autoIdx;

  return (
    <div className="relative bg-gradient-to-b from-slate-900 via-[#0d2035] to-[#1A3C5E] rounded-3xl p-8 overflow-hidden min-h-[460px] flex items-center justify-center">
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(4)].map((_, i) =>
        <div key={i} className="absolute rounded-full blur-3xl transition-all duration-700"
        style={{ width: `${80 + i * 30}px`, height: `${80 + i * 30}px`, top: `${parts[i].y}%`, left: `${10 + i * 15}%`, backgroundColor: parts[i].color, opacity: active === i ? 0.18 : 0.05 }} />
        )}
      </div>
      <div className="relative z-10 flex gap-8 items-center w-full max-w-sm mx-auto">
        <div className="relative flex-shrink-0">
          <svg width="90" height="330" viewBox="0 0 90 330" fill="none">
            <defs>
              <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            <ellipse cx="45" cy="32" rx="34" ry="24" fill="#4ABFB5" opacity={active === 0 ? 1 : 0.55} filter={active === 0 ? 'url(#glow)' : ''} className="transition-all duration-500 cursor-pointer" onMouseEnter={() => setHovered(0)} onMouseLeave={() => setHovered(null)} />
            <ellipse cx="45" cy="25" rx="28" ry="15" fill="#6DDDD4" opacity={active === 0 ? 0.9 : 0.35} className="transition-all duration-500" />
            <ellipse cx="38" cy="20" rx="10" ry="5" fill="white" opacity={active === 0 ? 0.3 : 0.1} className="transition-all duration-500" />
            <rect x="33" y="54" width="24" height="42" rx="5" fill="#1A3C5E" opacity={active === 1 ? 1 : 0.7} filter={active === 1 ? 'url(#glow)' : ''} className="transition-all duration-500 cursor-pointer" onMouseEnter={() => setHovered(1)} onMouseLeave={() => setHovered(null)} />
            <rect x="28" y="92" width="34" height="10" rx="4" fill="#2A5C8E" opacity={active === 1 ? 1 : 0.6} className="transition-all duration-500" />
            <rect x="35" y="102" width="20" height="118" rx="7" fill="#9CA3AF" opacity={active === 2 ? 1 : 0.65} filter={active === 2 ? 'url(#glow)' : ''} className="transition-all duration-500 cursor-pointer" onMouseEnter={() => setHovered(2)} onMouseLeave={() => setHovered(null)} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
            <line key={i} x1="35" y1={112 + i * 13} x2="55" y2={112 + i * 13} stroke="#6B7280" strokeWidth="1.5" opacity={active === 2 ? 0.7 : 0.3} className="transition-all duration-500" />
            )}
            <path d="M8 220 Q45 210 82 220 L84 305 Q45 315 6 305 Z" fill="#92400E" opacity={active === 3 ? 0.85 : 0.45} filter={active === 3 ? 'url(#glow)' : ''} className="transition-all duration-500 cursor-pointer" onMouseEnter={() => setHovered(3)} onMouseLeave={() => setHovered(null)} />
            <path d="M8 220 Q45 210 82 220 L82 236 Q45 226 8 236 Z" fill="#B45309" opacity={active === 3 ? 0.7 : 0.4} className="transition-all duration-500" />
            <path d="M2 216 Q45 206 88 216" stroke="#E879A0" strokeWidth="2.5" fill="none" opacity="0.7" strokeDasharray="5 4" />
            <text x="4" y="210" fill="#E879A0" fontSize="8" opacity="0.8">gum line</text>
          </svg>
          {parts.map((p) =>
          <div key={p.id} className="absolute right-0 w-2.5 h-2.5 rounded-full transition-all duration-500"
          style={{ top: `${p.y}%`, backgroundColor: p.color, opacity: active === p.id ? 1 : 0.3, transform: `translateX(60%) scale(${active === p.id ? 1.6 : 1})`, boxShadow: active === p.id ? `0 0 8px ${p.color}` : 'none' }} />
          )}
        </div>
        <div className="flex-1 space-y-2.5">
          {parts.map((p) =>
          <div key={p.id}
          className={`rounded-xl p-3 cursor-pointer transition-all duration-400 border ${active === p.id ? 'border-white/30 bg-white/12 scale-105 shadow-lg' : 'border-white/8 bg-white/4 hover:bg-white/8'}`}
          onMouseEnter={() => setHovered(p.id)} onMouseLeave={() => setHovered(null)}>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0 transition-all duration-300" style={{ backgroundColor: p.color, boxShadow: active === p.id ? `0 0 6px ${p.color}` : 'none' }} />
                <span className="text-white text-xs font-bold">{p.label}</span>
              </div>
              <div className={`overflow-hidden transition-all duration-400 ${active === p.id ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-white/60 text-[10px] leading-relaxed mt-1">{p.desc}</p>
              </div>
            </div>
          )}
          <p className="text-white/25 text-[9px] text-center mt-1">{hoverLabel}</p>
        </div>
      </div>
    </div>);
}

/* ─────────────────────────────────────────────
   INTERACTIVE: SHADE PICKER (Teeth Whitening)
───────────────────────────────────────────── */
function ShadePicker() {
  const [selectedShade, setSelectedShade] = useState(8);
  const [animating, setAnimating] = useState(false);
  const shades = [
  { id: 1, label: 'B1', hex: '#F5F0E8', name: 'Natural White' },
  { id: 2, label: 'A1', hex: '#EDE8D8', name: 'Ivory' },
  { id: 3, label: 'A2', hex: '#E5DFC8', name: 'Light Cream' },
  { id: 4, label: 'A3', hex: '#D8D0B0', name: 'Warm Cream' },
  { id: 5, label: 'A3.5', hex: '#CFC5A0', name: 'Medium Cream' },
  { id: 6, label: 'A4', hex: '#C4B888', name: 'Warm Beige' },
  { id: 7, label: 'B3', hex: '#B8A870', name: 'Deep Beige' },
  { id: 8, label: 'C4', hex: '#A89458', name: 'Dark Yellow' }];

  const current = shades[shades.length - 1];
  const target = shades[selectedShade - 1] || shades[0];
  const improvement = shades.length - selectedShade;

  const handleSelect = (id: number) => {
    setAnimating(true);
    setSelectedShade(id);
    setTimeout(() => setAnimating(false), 400);
  };

  return (
    <div className="bg-gradient-to-br from-amber-950/90 via-[#1a1200] to-[#1A3C5E] rounded-3xl p-7 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-yellow-400/8 blur-3xl pointer-events-none" />
      <div className="flex items-center gap-2 mb-5">
        <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
        <span className="text-white/70 text-xs font-bold uppercase tracking-widest">Interactive Shade Visualiser</span>
      </div>
      <div className="flex justify-center mb-5">
        <div className="flex gap-1.5 items-end">
          {[28, 32, 36, 40, 36, 32, 28].map((h, i) =>
          <div key={i} className="rounded-t-full border-2 transition-all duration-500"
          style={{
            width: '22px', height: `${h}px`,
            backgroundColor: i < 3 ? current.hex : target.hex,
            borderColor: i < 3 ? '#8B7355' : target.hex,
            opacity: animating ? 0.6 : 1,
            transform: animating && i >= 3 ? 'scaleY(1.05)' : 'scaleY(1)'
          }} />
          )}
        </div>
      </div>
      <p className="text-white/40 text-[9px] text-center mb-5 uppercase tracking-wider">Before (left) → After (right)</p>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="rounded-2xl p-4 bg-black/20 border border-white/10">
          <p className="text-white/40 text-[10px] uppercase tracking-wider mb-2">Your Shade Now</p>
          <div className="w-full h-12 rounded-xl border-2 border-white/20 mb-2 transition-all duration-500" style={{ backgroundColor: current.hex }} />
          <p className="text-white text-sm font-bold">{current.label}</p>
          <p className="text-white/50 text-[10px]">{current.name}</p>
        </div>
        <div className="rounded-2xl p-4 bg-black/20 border border-accent/30">
          <p className="text-accent text-[10px] uppercase tracking-wider mb-2">After Treatment</p>
          <div className="w-full h-12 rounded-xl border-2 border-accent/40 mb-2 transition-all duration-500" style={{ backgroundColor: target.hex }} />
          <p className="text-white text-sm font-bold">{target.label}</p>
          <p className="text-white/50 text-[10px]">{target.name}</p>
        </div>
      </div>
      <div className="mb-4">
        <div className="flex justify-between text-[10px] text-white/40 mb-2">
          <span>Darkest</span>
          <span className={`font-bold transition-colors duration-300 ${improvement > 4 ? 'text-green-400' : improvement > 0 ? 'text-accent' : 'text-white/60'}`}>
            {improvement > 0 ? `+${improvement} shades brighter` : 'Already brightest!'}
          </span>
          <span>Brightest</span>
        </div>
        <div className="flex gap-1.5">
          {shades.map((s) =>
          <button key={s.id} onClick={() => handleSelect(s.id)}
          className={`flex-1 h-9 rounded-lg border-2 transition-all duration-200 hover:scale-110 ${selectedShade === s.id ? 'border-accent scale-110 shadow-lg shadow-accent/40' : 'border-transparent hover:border-white/30'}`}
          style={{ backgroundColor: s.hex }}
          title={`${s.label} — ${s.name}`} />
          )}
        </div>
        <p className="text-white/30 text-[9px] text-center mt-2">Click a shade to see your potential result</p>
      </div>
    </div>);
}

/* ─────────────────────────────────────────────
   INTERACTIVE: ALIGNER PROGRESS (Invisalign)
───────────────────────────────────────────── */
function AlignerProgress() {
  const [week, setWeek] = useState(0);
  const [playing, setPlaying] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const totalWeeks = 24;
  const stages = [
  { label: 'Start', week: 0, desc: 'Initial crowding — teeth overlapping and misaligned.' },
  { label: 'Month 2', week: 8, desc: 'Spacing beginning to open. Front teeth starting to align.' },
  { label: 'Month 4', week: 16, desc: 'Significant improvement. Bite correction underway.' },
  { label: 'Complete', week: 24, desc: 'Perfect alignment achieved. Retainer phase begins.' }];

  const currentStage = stages.reduce((prev, curr) => week >= curr.week ? curr : prev, stages[0]);

  const startPlay = useCallback(() => {
    setPlaying(true);
    setWeek(0);
    intervalRef.current = setInterval(() => {
      setWeek((w) => {
        if (w >= totalWeeks) {clearInterval(intervalRef.current!);setPlaying(false);return totalWeeks;}
        return w + 1;
      });
    }, 120);
  }, []);

  useEffect(() => () => {if (intervalRef.current) clearInterval(intervalRef.current);}, []);

  const progress = week / totalWeeks * 100;
  const crowding = Math.max(0, 100 - progress * 1.1);
  const alignment = Math.min(100, progress * 1.05);

  return (
    <div className="bg-gradient-to-br from-violet-950/90 via-[#1a0f2e] to-[#1A3C5E] rounded-3xl p-7 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
          <span className="text-white/70 text-xs font-bold uppercase tracking-widest">Treatment Simulator</span>
        </div>
        <button onClick={startPlay} disabled={playing}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-bold hover:bg-accent/30 transition-all duration-200 disabled:opacity-50">
          <Icon name={playing ? 'PauseIcon' : 'PlayIcon'} size={12} />
          {playing ? 'Running...' : 'Simulate'}
        </button>
      </div>
      <div className="relative bg-black/30 rounded-2xl p-5 mb-5 overflow-hidden">
        <div className="flex justify-center gap-1 mb-3">
          {[...Array(8)].map((_, i) => {
            const offset = i < 4 ?
            Math.max(0, crowding / 100 * (4 - i) * 3) :
            Math.max(0, crowding / 100 * (i - 3) * 3);
            const isCenter = i === 3 || i === 4;
            return (
              <div key={i} className="relative transition-all duration-300"
              style={{ transform: `translateX(${i < 4 ? -offset : offset}px) rotate(${i < 4 ? offset * 0.5 : -offset * 0.5}deg)` }}>
                <div className={`rounded-t-full border-2 transition-all duration-300 ${isCenter ? 'w-7 h-10' : i === 2 || i === 5 ? 'w-6 h-9' : 'w-5 h-7'}`}
                style={{
                  backgroundColor: `hsl(${45 + alignment * 0.5}, ${30 + alignment * 0.4}%, ${75 + alignment * 0.2}%)`,
                  borderColor: `hsl(${45 + alignment * 0.5}, ${20 + alignment * 0.3}%, ${60 + alignment * 0.2}%)`
                }} />
              </div>);
          })}
        </div>
        <div className="text-center">
          <span className="text-white/40 text-[10px]">Week {week} of {totalWeeks}</span>
        </div>
      </div>
      <div className="mb-4">
        <div className="flex justify-between text-[10px] text-white/40 mb-1.5">
          <span>Treatment Progress</span>
          <span className="text-accent font-bold">{Math.round(progress)}%</span>
        </div>
        <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-violet-500 via-purple-400 to-accent rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <div className="flex gap-2">
        {stages.map((s) =>
        <button key={s.week} onClick={() => {setWeek(s.week);setPlaying(false);if (intervalRef.current) clearInterval(intervalRef.current);}}
        className={`flex-1 rounded-xl p-2 text-center transition-all duration-200 border ${currentStage.week === s.week ? 'border-accent/50 bg-accent/10' : 'border-white/10 bg-white/5 hover:bg-white/8'}`}>
            <p className={`text-[9px] font-bold uppercase tracking-wider ${currentStage.week === s.week ? 'text-accent' : 'text-white/40'}`}>{s.label}</p>
          </button>
        )}
      </div>
      <p className="text-white/30 text-[9px] text-center mt-2">{currentStage.desc}</p>
    </div>);
}

/* ─────────────────────────────────────────────
   INTERACTIVE: TELEDENTISTRY PLATFORM
───────────────────────────────────────────── */
function TeleDentistryPlatform() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [uploadDone, setUploadDone] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [step, setStep] = useState(0);

  const features = [
  { icon: 'CalendarIcon', label: 'Book Slot', color: '#4ABFB5', desc: 'Choose from live availability — same-day slots often open.' },
  { icon: 'PhotoIcon', label: 'Upload Photos', color: '#8B5CF6', desc: 'Securely share photos of your concern before the call.' },
  { icon: 'DocumentTextIcon', label: 'Get Summary', color: '#F59E0B', desc: 'Receive your written clinical plan within 30 minutes.' },
  { icon: 'ShieldCheckIcon', label: 'Encrypted', color: '#10B981', desc: 'HIPAA-compliant. Your data is never shared.' }];

  const consultSteps = [
  { time: '9:00 AM', label: 'Booking confirmed', detail: 'Dr. Sarah Lim · Cosmetic & Restorative', done: true },
  { time: '8:55 AM', label: 'Photos reviewed', detail: '3 images uploaded and assessed', done: true },
  { time: '9:00 AM', label: 'Consultation live', detail: 'Encrypted video session active', done: step >= 2 },
  { time: '9:22 AM', label: 'Summary sent', detail: 'Clinical notes + prescription delivered', done: step >= 3 }];

  useEffect(() => {
    const t = setInterval(() => setActiveFeature((i) => (i + 1) % features.length), 2200);
    return () => clearInterval(t);
  }, [features.length]);

  useEffect(() => {
    if (!uploadDone) {
      const t = setInterval(() => {
        setUploadProgress((p) => {
          if (p >= 100) {setUploadDone(true);clearInterval(t);return 100;}
          return p + 2;
        });
      }, 60);
      return () => clearInterval(t);
    }
  }, [uploadDone]);

  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % 4), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bg-gradient-to-br from-[#0d1f3c] via-slate-900 to-[#1A3C5E] rounded-3xl p-7 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-56 h-56 rounded-full bg-blue-500/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-accent/8 blur-3xl pointer-events-none" />
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-white/70 text-xs font-bold uppercase tracking-widest">Virtual Consultation Platform</span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/15 border border-green-500/30">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-green-400 text-[10px] font-bold">Secure</span>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-1.5 mb-6">
        {features.map((f, i) =>
        <button key={i} onClick={() => setActiveFeature(i)}
        className={`rounded-xl p-2.5 text-center transition-all duration-300 border ${activeFeature === i ? 'border-white/20 bg-white/10 scale-105' : 'border-white/8 bg-white/4 hover:bg-white/8'}`}>
            <div className="w-7 h-7 rounded-lg flex items-center justify-center mx-auto mb-1.5 transition-all duration-300"
          style={{ backgroundColor: activeFeature === i ? `${f.color}30` : 'rgba(255,255,255,0.06)' }}>
              <Icon name={f.icon as Parameters<typeof Icon>[0]['name']} size={14} style={{ color: activeFeature === i ? f.color : 'rgba(255,255,255,0.4)' }} />
            </div>
            <p className={`text-[9px] font-bold transition-colors duration-300 ${activeFeature === i ? 'text-white' : 'text-white/35'}`}>{f.label}</p>
          </button>
        )}
      </div>
      <div className="bg-white/6 border border-white/10 rounded-2xl p-4 mb-5 min-h-[64px] transition-all duration-400">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: `${features[activeFeature].color}25` }}>
            <Icon name={features[activeFeature].icon as Parameters<typeof Icon>[0]['name']} size={16} style={{ color: features[activeFeature].color }} />
          </div>
          <div>
            <p className="text-white text-xs font-bold mb-0.5">{features[activeFeature].label}</p>
            <p className="text-white/50 text-[10px] leading-relaxed">{features[activeFeature].desc}</p>
          </div>
        </div>
        {activeFeature === 1 &&
        <div className="mt-3">
            <div className="flex justify-between text-[9px] text-white/40 mb-1">
              <span>dental_concern.jpg</span>
              <span className="text-accent">{uploadDone ? 'Uploaded ✓' : `${uploadProgress}%`}</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 to-accent rounded-full transition-all duration-200" style={{ width: `${uploadProgress}%` }} />
            </div>
          </div>
        }
      </div>
      <div className="space-y-2">
        <p className="text-white/30 text-[9px] uppercase tracking-widest mb-2">Today&apos;s Consultation Flow</p>
        {consultSteps.map((s, i) =>
        <div key={i} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-500 ${i === step ? 'bg-accent/12 border border-accent/25' : 'bg-white/4 border border-transparent'}`}>
            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${s.done ? 'bg-accent' : i === step ? 'bg-white/20 border border-white/30' : 'bg-white/8'}`}>
              {s.done ? <Icon name="CheckIcon" size={10} className="text-white" /> : <div className="w-1.5 h-1.5 rounded-full bg-white/30" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-[10px] font-bold truncate transition-colors duration-300 ${i === step ? 'text-white' : s.done ? 'text-white/60' : 'text-white/30'}`}>{s.label}</p>
              <p className="text-white/30 text-[9px] truncate">{s.detail}</p>
            </div>
            <span className="text-white/25 text-[9px] flex-shrink-0">{s.time}</span>
          </div>
        )}
      </div>
    </div>);
}

/* ─────────────────────────────────────────────
   INTERACTIVE: CROWN FITTING (Same Day)
───────────────────────────────────────────── */
function CrownFitting() {
  const [stage, setStage] = useState(0);
  const stages = [
  { label: 'Damaged Tooth', desc: 'Cracked or decayed tooth requiring restoration.', color: '#ef4444' },
  { label: '3D Scan', desc: 'Intraoral scanner captures every contour in seconds.', color: '#3b82f6' },
  { label: 'CAD Design', desc: 'Software designs your perfect crown in minutes.', color: '#8b5cf6' },
  { label: 'Milling', desc: 'Ceramic block milled to exact specifications in-clinic.', color: '#f59e0b' },
  { label: 'Crown Ready', desc: 'Permanent restoration bonded. Done in one visit!', color: '#4ABFB5' }];

  const current = stages[stage];

  useEffect(() => {
    const t = setInterval(() => setStage((s) => (s + 1) % stages.length), 2500);
    return () => clearInterval(t);
  }, [stages.length]);

  return (
    <div className="bg-gradient-to-br from-slate-900 via-[#0f2a3f] to-[#1A3C5E] rounded-3xl p-7 overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl transition-all duration-700"
        style={{ backgroundColor: current.color, opacity: 0.08 }} />
      </div>
      <div className="flex items-center gap-2 mb-5">
        <div className="w-2 h-2 rounded-full animate-pulse transition-colors duration-500" style={{ backgroundColor: current.color }} />
        <span className="text-white/70 text-xs font-bold uppercase tracking-widest">CEREC Process Live</span>
      </div>
      <div className="flex justify-center mb-6">
        <svg width="130" height="150" viewBox="0 0 130 150" fill="none">
          <defs>
            <filter id="crownGlow"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          <path d="M22 44 Q22 10 65 10 Q108 10 108 44 L103 108 Q98 138 82 138 Q70 138 65 122 Q60 138 48 138 Q32 138 27 108 Z"
          fill={stage === 0 ? '#374151' : stage === 4 ? '#4ABFB5' : '#1e3a5f'}
          stroke={current.color} strokeWidth="2.5"
          filter={stage === 4 ? 'url(#crownGlow)' : ''}
          className="transition-all duration-700" />
          {stage === 0 && <path d="M60 22 L54 65 L63 85 L56 118" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />}
          {stage === 1 && [...Array(6)].map((_, i) =>
          <line key={i} x1="22" y1={44 + i * 16} x2="108" y2={44 + i * 16} stroke="#3b82f6" strokeWidth="1.5" opacity="0.7" strokeDasharray="5 4" />
          )}
          {stage === 2 &&
          <>
              <path d="M22 44 Q22 10 65 10 Q108 10 108 44 L103 108 Q98 138 82 138 Q70 138 65 122 Q60 138 48 138 Q32 138 27 108 Z" fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.9" />
              {[...Array(5)].map((_, i) => <line key={i} x1="27" y1={54 + i * 18} x2="103" y2={54 + i * 18} stroke="#8b5cf6" strokeWidth="0.8" opacity="0.5" />)}
              {[...Array(4)].map((_, i) => <line key={i} x1={40 + i * 18} y1="20" x2={40 + i * 18} y2="130" stroke="#8b5cf6" strokeWidth="0.8" opacity="0.3" />)}
            </>
          }
          {stage === 3 && [...Array(8)].map((_, i) =>
          <circle key={i} cx={35 + i * 9} cy={55 + i % 3 * 22} r="2.5" fill="#f59e0b" opacity="0.9" />
          )}
          {stage === 4 &&
          <>
              <path d="M32 38 Q65 16 98 38" stroke="#6DDDD4" strokeWidth="3" fill="none" opacity="0.8" />
              <ellipse cx="65" cy="75" rx="12" ry="8" fill="#4ABFB5" opacity="0.25" />
              <ellipse cx="52" cy="30" rx="8" ry="4" fill="white" opacity="0.2" />
            </>
          }
        </svg>
      </div>
      <div className="text-center mb-5">
        <h4 className="text-white font-bold text-base mb-1.5 transition-all duration-300">{current.label}</h4>
        <p className="text-white/50 text-xs leading-relaxed">{current.desc}</p>
      </div>
      <div className="flex justify-center gap-2">
        {stages.map((s, i) =>
        <button key={i} onClick={() => setStage(i)}
        className="h-1.5 rounded-full transition-all duration-300"
        style={{ width: i === stage ? '28px' : '8px', backgroundColor: i === stage ? current.color : 'rgba(255,255,255,0.2)' }} />
        )}
      </div>
    </div>);
}

/* ─────────────────────────────────────────────
   INTERACTIVE WIDGET SELECTOR
───────────────────────────────────────────── */
function ServiceInteractive({ slug, hoverLabel }: {slug: string; hoverLabel: string}) {
  switch (slug) {
    case 'dental-implants':return <ImplantAnatomy hoverLabel={hoverLabel} />;
    case 'teeth-whitening':return <ShadePicker />;
    case 'invisalign':return <AlignerProgress />;
    case 'teledentistry':return <TeleDentistryPlatform />;
    case 'same-day-restorations':return <CrownFitting />;
    default:return null;
  }
}

/* ─────────────────────────────────────────────
   MAIN PAGE CLIENT
───────────────────────────────────────────── */
export default function ServicePageClient({ slug }: {slug: string;}) {
  const { language } = useLanguage();
  const t = getTranslations(language);

  if (!validSlugs.includes(slug)) return notFound();

  const staticData = servicesStaticData[slug];
  const translatedData = t.serviceData[slug as keyof typeof t.serviceData];

  if (!staticData || !translatedData) return notFound();

  // Build service object combining static + translated data
  const service: ServiceData = {
    slug,
    name: translatedData.name,
    tagline: translatedData.tagline,
    heroSubtitle: translatedData.heroSubtitle,
    category: translatedData.category,
    heroImage: staticData.heroImage,
    heroImageAlt: staticData.heroImageAlt,
    ctaLabel: translatedData.ctaLabel,
    duration: staticData.duration,
    durationLabel: translatedData.durationLabel,
    accentGradient: staticData.accentGradient,
    darkGradient: staticData.darkGradient,
    stats: translatedData.stats,
    intro: translatedData.intro,
    introDetail: translatedData.introDetail,
    introImage: staticData.introImage,
    introImageAlt: staticData.introImageAlt,
    highlights: translatedData.highlights.map((text, i) => ({
      icon: staticData.highlightIcons[i] || 'CheckCircleIcon',
      text,
    })),
    benefits: translatedData.benefits.map((b, i) => ({
      icon: staticData.benefitIcons[i] || 'SparklesIcon',
      title: b.title,
      desc: b.desc,
    })),
    steps: translatedData.steps,
    faqs: translatedData.faqs,
    closingLine: translatedData.closingLine,
    galleryImages: staticData.galleryImages,
  };

  const [visible, setVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {if (e.isIntersecting) e.target.classList.add('reveal-up');}),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.anim-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setActiveStep((p) => (p + 1) % service.steps.length), 3200);
    return () => clearInterval(interval);
  }, [service.steps.length]);

  useEffect(() => {
    const handler = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  const otherServices = validSlugs
    .filter((s) => s !== slug)
    .slice(0, 3)
    .map((s) => {
      const sd = t.serviceData[s as keyof typeof t.serviceData];
      const st = servicesStaticData[s];
      return { slug: s, name: sd.name, category: sd.category, heroSubtitle: sd.heroSubtitle };
    });

  return (
    <>
      <Header />
      <main className="bg-background overflow-hidden">

        {/* ══════════════════════════════════════
                HERO
             ══════════════════════════════════════ */}
        <section className="relative min-h-screen flex items-center pt-28 pb-16 px-4 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-accent/8 blur-[180px] blob-1"
            style={{ transform: `translate(${mousePos.x * 0.01}px, ${mousePos.y * 0.01}px)` }} />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[140px] blob-3"
            style={{ transform: `translate(${-mousePos.x * 0.008}px, ${-mousePos.y * 0.008}px)` }} />
            <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-accent/4 blur-[100px] blob-2" />
          </div>

          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(12)].map((_, i) =>
            <div key={i} className="absolute rounded-full bg-accent/20 tooth-float"
            style={{
              width: `${4 + i % 4 * 3}px`, height: `${4 + i % 4 * 3}px`,
              left: `${8 + i * 7.5}%`, top: `${15 + i % 5 * 15}%`,
              animationDelay: `${i * 0.4}s`, animationDuration: `${4 + i * 0.3}s`
            }} />
            )}
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

              {/* Left: Text content */}
              <div style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(50px)',
                transition: 'opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1)'
              }}>
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 mb-7">
                  <Link href="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">Home</Link>
                  <Icon name="ChevronRightIcon" size={12} className="text-muted-foreground" />
                  <Link href="/#services" className="text-xs text-muted-foreground hover:text-primary transition-colors">{t.nav.services}</Link>
                  <Icon name="ChevronRightIcon" size={12} className="text-muted-foreground" />
                  <span className="text-xs text-accent font-semibold">{service.name}</span>
                </div>

                {/* Category badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/25 mb-7">
                  <span className="w-2 h-2 rounded-full bg-accent pulse-dot" />
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">{service.category}</span>
                </div>

                {/* Heading */}
                <h1 className="font-bold tracking-tighter text-primary leading-[1.0] mb-5"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)' }}>
                  {service.name.split(' ').length > 2 ?
                  <>{service.name.split(' ').slice(0, -1).join(' ')}{' '}<span className="block font-serif italic text-accent">{service.name.split(' ').slice(-1)[0]}</span></> :
                  <>{service.name.split(' ')[0]}{' '}<span className="font-serif italic text-accent">{service.name.split(' ').slice(1).join(' ')}</span></>
                  }
                </h1>

                <p className="text-lg font-semibold text-primary/50 mb-5 italic">&ldquo;{service.tagline}&rdquo;</p>
                <p className="text-base text-muted-foreground leading-relaxed mb-9 max-w-xl">{service.heroSubtitle}</p>

                {/* CTAs */}
                <div className="flex flex-wrap gap-3 mb-10">
                  <a href="/#contact"
                  className="inline-flex items-center gap-2 bg-primary text-white px-7 py-3.5 rounded-full font-bold text-sm hover:bg-primary/90 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
                    {service.ctaLabel}
                    <Icon name="ArrowRightIcon" size={16} />
                  </a>
                  <a href="tel:+6561234567"
                  className="inline-flex items-center gap-2 border border-border text-primary px-7 py-3.5 rounded-full font-bold text-sm hover:bg-secondary transition-all duration-200">
                    <Icon name="PhoneIcon" size={16} />
                    {t.servicePage.callUs}
                  </a>
                </div>

                {/* Duration chip */}
                <div className="inline-flex items-center gap-3 bg-white border border-border rounded-2xl px-5 py-3 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Icon name="ClockIcon" size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">{service.durationLabel}</p>
                    <p className="text-sm font-bold text-primary">{service.duration}</p>
                  </div>
                </div>
              </div>

              {/* Right: Hero image + floating stats */}
              <div style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.97)',
                transition: 'opacity 1s cubic-bezier(0.22,1,0.36,1) 0.2s, transform 1s cubic-bezier(0.22,1,0.36,1) 0.2s'
              }} className="relative">
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/20 aspect-[4/3]">
                  <AppImage src={service.heroImage} alt={service.heroImageAlt} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-700" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl shadow-primary/12 border border-border px-5 py-4 hover:scale-105 transition-transform duration-300">
                  <p className="text-2xl font-bold text-primary">{service.stats[0].value}</p>
                  <p className="text-xs text-muted-foreground font-medium">{service.stats[0].label}</p>
                </div>
                <div className="absolute -top-6 -right-6 bg-accent text-white rounded-2xl shadow-xl shadow-accent/30 px-5 py-4 hover:scale-105 transition-transform duration-300">
                  <p className="text-2xl font-bold">{service.stats[1].value}</p>
                  <p className="text-xs font-medium opacity-80">{service.stats[1].label}</p>
                </div>
                <div className="absolute -inset-4 rounded-[3rem] border border-accent/10 pointer-events-none" />
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
                STATS STRIP
             ══════════════════════════════════════ */}
        <section className="py-12 px-4 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[500px] h-[250px] rounded-full bg-accent/10 blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[200px] rounded-full bg-white/3 blur-[80px]" />
          </div>
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {service.stats.map((stat, i) =>
              <div key={i} className="text-center group cursor-default"
              style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)', transition: `opacity 0.7s ease ${0.1 + i * 0.1}s, transform 0.7s ease ${0.1 + i * 0.1}s` }}>
                  <p className="text-3xl md:text-4xl font-bold text-white mb-1 group-hover:text-accent transition-colors duration-300">{stat.value}</p>
                  <p className="text-white/50 text-xs font-semibold uppercase tracking-wider">{stat.label}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
                INTRO + INTERACTIVE WIDGET
             ══════════════════════════════════════ */}
        <section className="py-28 px-4 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-accent/4 blur-[120px] pointer-events-none" />
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="anim-scroll opacity-0 space-y-6">
                <div className="relative rounded-[2rem] overflow-hidden shadow-xl shadow-primary/10 aspect-[16/10]">
                  <AppImage src={service.introImage} alt={service.introImageAlt} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                </div>
                <ServiceInteractive slug={slug} hoverLabel={t.servicePage.hoverAutoCycles} />
              </div>

              <div className="anim-scroll opacity-0">
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">{t.servicePage.aboutThisTreatment}</span>
                <h2 className="font-bold tracking-tighter text-primary mb-5 leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
                  {t.servicePage.whatIs} <span className="font-serif italic text-accent">{service.name}?</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base mb-5">{service.intro}</p>
                <p className="text-muted-foreground leading-relaxed text-sm mb-8 opacity-80">{service.introDetail}</p>

                <div className="space-y-2.5 mb-8">
                  {service.highlights.map((h, i) =>
                  <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon name="CheckIcon" size={11} className="text-accent" />
                      </div>
                      <p className="text-sm text-primary/80 leading-snug">{h.text}</p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {service.stats.slice(2).map((stat, i) =>
                  <div key={i} className="bg-secondary rounded-2xl p-5 border border-border hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 group">
                      <p className="text-2xl font-bold text-primary mb-0.5 group-hover:text-accent transition-colors duration-300">{stat.value}</p>
                      <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                    </div>
                  )}
                </div>
                <a href="/#contact"
                className="inline-flex items-center gap-2 bg-primary text-white px-7 py-3.5 rounded-full font-bold text-sm hover:bg-primary/90 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
                  {service.ctaLabel}
                  <Icon name="ArrowRightIcon" size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
                BENEFITS
             ══════════════════════════════════════ */}
        <section className="py-28 px-4 bg-background relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-primary/3 blur-[140px] pointer-events-none" />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16 anim-scroll opacity-0">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3 block">{t.servicePage.whyChooseThis}</span>
              <h2 className="font-bold tracking-tighter text-primary" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                {language === 'it' ? 'Il' : 'The'} <span className="font-serif italic text-accent">{service.name}</span> {t.servicePage.advantage}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="anim-scroll opacity-0 md:col-span-2 group relative bg-primary rounded-3xl p-9 overflow-hidden min-h-[240px] flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-400 cursor-default">
                <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-accent/12 blur-[70px] blob-1 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/3 blur-[50px] pointer-events-none" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-accent/25 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon name={service.benefits[0].icon as Parameters<typeof Icon>[0]['name']} size={24} className="text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{service.benefits[0].title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed max-w-lg">{service.benefits[0].desc}</p>
                </div>
                <div className="relative z-10 mt-6 inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-wider">
                  <span className="w-8 h-px bg-accent group-hover:w-12 transition-all duration-300" />
                  {t.servicePage.primaryBenefit}
                </div>
              </div>

              <div className="anim-scroll opacity-0 md:row-span-2 group bg-accent/6 border border-accent/20 rounded-3xl p-8 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-400 hover:bg-accent/10 hover:border-accent/40 cursor-default">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon name={service.benefits[1].icon as Parameters<typeof Icon>[0]['name']} size={22} className="text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-3">{service.benefits[1].title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.benefits[1].desc}</p>
                </div>
                <div className="mt-8 pt-7 border-t border-accent/20">
                  <div className="w-12 h-12 rounded-2xl bg-primary/8 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon name={service.benefits[2].icon as Parameters<typeof Icon>[0]['name']} size={22} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">{service.benefits[2].title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.benefits[2].desc}</p>
                </div>
              </div>

              {service.benefits.slice(3).map((b, i) =>
              <div key={i} className="anim-scroll opacity-0 group bg-white border border-border rounded-3xl p-7 hover:border-accent/30 hover:-translate-y-1.5 transition-all duration-300 hover:shadow-xl hover:shadow-primary/6 cursor-default">
                  <div className="w-11 h-11 rounded-2xl bg-secondary group-hover:bg-accent/12 flex items-center justify-center mb-5 transition-colors duration-300 group-hover:scale-110">
                    <Icon name={b.icon as Parameters<typeof Icon>[0]['name']} size={20} className="text-accent" />
                  </div>
                  <h3 className="font-bold text-primary mb-2 text-sm">{b.title}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">{b.desc}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
                PROCESS
             ══════════════════════════════════════ */}
        <section className="py-28 px-4 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-accent/8 blur-[140px] blob-1" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-white/3 blur-[120px] blob-3" />
          </div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16 anim-scroll opacity-0">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3 block">{t.servicePage.howItWorksLabel}</span>
              <h2 className="font-bold tracking-tighter text-white" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                {t.servicePage.yourJourney} <span className="font-serif italic text-accent">{t.servicePage.stepByStep}</span>
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-3">
                {service.steps.map((step, i) =>
                <button key={i} onClick={() => setActiveStep(i)}
                className={`w-full text-left rounded-2xl p-5 transition-all duration-300 border ${activeStep === i ? 'bg-white/12 border-accent/50 shadow-lg shadow-accent/10' : 'bg-white/5 border-white/10 hover:bg-white/8 hover:border-white/20'}`}>
                    <div className="flex items-start gap-4">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold transition-all duration-300 ${activeStep === i ? 'bg-accent text-white shadow-lg shadow-accent/30' : 'bg-white/10 text-white/50'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <div className="flex-1">
                        <p className={`text-xs font-bold uppercase tracking-wider mb-1 transition-colors duration-300 ${activeStep === i ? 'text-accent' : 'text-white/40'}`}>{step.label}</p>
                        <p className={`font-bold text-sm transition-colors duration-300 ${activeStep === i ? 'text-white' : 'text-white/60'}`}>{step.title}</p>
                        {activeStep === i && <p className="text-white/50 text-xs mt-2 leading-relaxed">{step.desc}</p>}
                      </div>
                    </div>
                  </button>
                )}
              </div>

              <div className="bg-white/6 border border-white/12 rounded-3xl p-10 backdrop-blur-sm">
                <div className="w-16 h-16 rounded-2xl bg-accent/25 flex items-center justify-center mb-7">
                  <span className="text-2xl font-bold text-accent">{String(activeStep + 1).padStart(2, '0')}</span>
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3">{service.steps[activeStep].label}</p>
                <h3 className="text-2xl font-bold text-white mb-5">{service.steps[activeStep].title}</h3>
                <p className="text-white/60 leading-relaxed text-base">{service.steps[activeStep].desc}</p>
                <div className="flex gap-2 mt-9">
                  {service.steps.map((_, i) =>
                  <button key={i} onClick={() => setActiveStep(i)}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{ width: i === activeStep ? '32px' : '10px', backgroundColor: i === activeStep ? '#4ABFB5' : 'rgba(255,255,255,0.2)' }} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
                GALLERY
             ══════════════════════════════════════ */}
        <section className="py-28 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14 anim-scroll opacity-0">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3 block">{t.servicePage.galleryLabel}</span>
              <h2 className="font-bold tracking-tighter text-primary" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
                {t.servicePage.seeItIn} <span className="font-serif italic text-accent">{t.servicePage.action}</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {service.galleryImages.map((img, i) =>
              <div key={i} className="anim-scroll opacity-0 group relative rounded-3xl overflow-hidden shadow-lg shadow-primary/8 hover:shadow-2xl hover:shadow-primary/15 transition-all duration-500 hover:-translate-y-2"
              style={{ aspectRatio: i === 1 ? '3/4' : '4/3' }}>
                  <AppImage src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                    <p className="text-white text-sm font-bold">{img.caption}</p>
                  </div>
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <Icon name="ArrowsPointingOutIcon" size={14} className="text-white" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
                FAQ
             ══════════════════════════════════════ */}
        <section className="py-28 px-4 bg-background">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14 anim-scroll opacity-0">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3 block">{t.servicePage.commonQuestions}</span>
              <h2 className="font-bold tracking-tighter text-primary" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)' }}>
                {service.name}, <span className="font-serif italic text-accent">{t.servicePage.explained}</span>
              </h2>
            </div>
            <div className="space-y-3">
              {service.faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
                OTHER SERVICES
             ══════════════════════════════════════ */}
        <section className="py-28 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14 anim-scroll opacity-0">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3 block">{t.servicePage.exploreMore}</span>
              <h2 className="font-bold tracking-tighter text-primary" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)' }}>
                {t.servicePage.other} <span className="font-serif italic text-accent">{t.servicePage.services}</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {otherServices.map((s) =>
              <Link key={s.slug} href={`/services/${s.slug}`}
              className="anim-scroll opacity-0 group block bg-secondary hover:bg-white border border-transparent hover:border-border rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/6">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider mb-5">
                    {s.category}
                  </div>
                  <h3 className="font-bold text-primary text-lg mb-2 group-hover:text-accent transition-colors duration-200">{s.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-2">{s.heroSubtitle}</p>
                  <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-wider">
                    {t.servicePage.learnMore}
                    <Icon name="ArrowRightIcon" size={14} className="group-hover:translate-x-1.5 transition-transform duration-200" />
                  </div>
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
                CTA
             ══════════════════════════════════════ */}
        <section className="py-28 px-4 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] rounded-full bg-accent/10 blur-[140px]" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-white/3 blur-[100px]" />
          </div>
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 mb-9">
              <span className="w-2 h-2 rounded-full bg-accent pulse-dot" />
              <span className="text-xs font-bold uppercase tracking-widest text-accent">{t.servicePage.readyToBegin}</span>
            </div>
            <h2 className="font-bold tracking-tighter text-white mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
              {service.closingLine.split('.')[0]}.
              <span className="block font-serif italic text-accent mt-2">
                {service.closingLine.split('.').slice(1).join('.').trim()}
              </span>
            </h2>
            <p className="text-white/60 text-base mb-11 leading-relaxed max-w-xl mx-auto">
              {language === 'it' ?'Prenota una consulenza con i nostri specialisti e fai il primo passo verso il sorriso che meriti.' :'Book a consultation with our specialists and take the first step towards the smile you deserve.'}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="/#contact"
              className="inline-flex items-center gap-2 bg-accent text-white px-9 py-4 rounded-full font-bold hover:bg-accent/90 transition-all duration-200 hover:scale-105 active:scale-95 shadow-xl shadow-accent/30">
                {service.ctaLabel}
                <Icon name="ArrowRightIcon" size={18} />
              </a>
              <a href="tel:+6561234567"
              className="inline-flex items-center gap-2 border border-white/20 text-white px-9 py-4 rounded-full font-bold hover:bg-white/10 transition-all duration-200">
                <Icon name="PhoneIcon" size={18} />
                {t.servicePage.callNow}
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>);
}