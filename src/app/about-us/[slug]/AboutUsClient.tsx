'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';

/* ─────────────────────────────────────────────
   SHARED HOOK: Scroll-triggered reveal
───────────────────────────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0) scale(1)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll('.au-reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ─────────────────────────────────────────────
   STATIC DATA (icons, colors, images — not translated)
───────────────────────────────────────────── */
const timelineIcons = ['HomeIcon', 'CpuChipIcon', 'UserGroupIcon', 'CameraIcon', 'WifiIcon', 'HeartIcon'];
const timelineColors = ['#4ABFB5', '#1A3C5E', '#7C3AED', '#059669', '#DC2626', '#F59E0B'];

const valuesIcons = ['HeartIcon', 'ShieldCheckIcon', 'SparklesIcon', 'UserGroupIcon'];
const valuesColors = ['#4ABFB5', '#1A3C5E', '#7C3AED', '#059669'];

const awardsIcons = ['StarIcon', 'AcademicCapIcon', 'SparklesIcon', 'ShieldCheckIcon'];

const teamMembers = [
  { name: 'Dr. Mei Lin Tan', role: 'Founder & Principal Dentist', specialty: 'Restorative & Cosmetic Dentistry', years: '15 yrs', img: 'https://img.rocket.new/generatedImages/rocket_gen_img_1e0b1d733-1773751378555.png', alt: 'Dr. Mei Lin Tan, founder and principal dentist at SmileDental Singapore', bio: 'Top graduate from NUS Faculty of Dentistry, Dr. Tan founded SmileDental on the principle that exceptional care should feel personal.' },
  { name: 'Dr. Rajesh Nair', role: 'Implant Specialist', specialty: 'Oral Surgery & Implantology', years: '12 yrs', img: "https://img.rocket.new/generatedImages/rocket_gen_img_10d76b734-1772699828335.png", alt: 'Dr. Rajesh Nair, implant specialist at SmileDental Singapore', bio: 'With over 2,000 successful implant placements, Dr. Nair brings hospital-grade surgical precision to every procedure.' },
  { name: 'Dr. Sarah Lim', role: 'Orthodontist', specialty: 'Invisalign & Clear Aligners', years: '9 yrs', img: 'https://img.rocket.new/generatedImages/rocket_gen_img_194c39e61-1766831321848.png', alt: 'Dr. Sarah Lim, orthodontist specialising in Invisalign at SmileDental Singapore', bio: 'An Invisalign Platinum Provider, Dr. Lim has transformed over 800 smiles with clear aligner therapy tailored to each patient.' },
  { name: 'Dr. James Wong', role: 'Cosmetic Dentist', specialty: 'Whitening & Veneers', years: '8 yrs', img: 'https://img.rocket.new/generatedImages/rocket_gen_img_1eb497fb6-1772185178074.png', alt: 'Dr. James Wong, cosmetic dentist at SmileDental Singapore', bio: "Trained at King's College London, Dr. Wong's artistic eye and digital smile design expertise create truly natural-looking results." },
];

const techIcons = ['CpuChipIcon', 'CameraIcon', 'WifiIcon', 'ComputerDesktopIcon', 'ShieldCheckIcon', 'SunIcon'];
const techColors = ['#4ABFB5', '#1A3C5E', '#7C3AED', '#059669', '#DC2626', '#F59E0B'];
const comparisonIcons = ['CameraIcon', 'CpuChipIcon', 'ComputerDesktopIcon', 'PhotoIcon', 'ShieldCheckIcon', 'WifiIcon'];
const processIcons = ['ComputerDesktopIcon', 'CpuChipIcon', 'SparklesIcon', 'ShieldCheckIcon'];
const processColors = ['#4ABFB5', '#1A3C5E', '#7C3AED', '#059669'];

const clinicGallery = [
  { src: 'https://img.rocket.new/generatedImages/rocket_gen_img_139727eb0-1772196098801.png', alt: 'Modern dental clinic interior with CEREC milling machine and advanced digital equipment', span: 'md:col-span-2' },
  { src: 'https://img.rocket.new/generatedImages/rocket_gen_img_16c0b5e2b-1772973810197.png', alt: 'Dentist performing a comfortable dental procedure on a relaxed patient in a modern clinic', span: '' },
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_19a4009bd-1765000247126.png", alt: 'High-quality ceramic dental crown being precision-crafted using CAD/CAM technology', span: '' },
  { src: 'https://img.rocket.new/generatedImages/rocket_gen_img_16a2d9342-1772079870209.png', alt: '3D CBCT scanner producing detailed imaging of dental structures for treatment planning', span: 'md:col-span-2' },
];
const clinicGalleryCaptions = ['CEREC Milling Suite', 'Patient-First Care', 'Precision Ceramics', '3D CBCT Imaging'];

/* Floating light particle field */
function ParticleField({ count = 18, color = '#4ABFB5' }: {count?: number;color?: string;}) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(count)].map((_, i) =>
      <div
        key={i}
        className="absolute rounded-full"
        style={{
          width: `${3 + i % 5 * 2}px`,
          height: `${3 + i % 5 * 2}px`,
          left: `${(i * 17 + 5) % 95}%`,
          top: `${(i * 23 + 10) % 90}%`,
          backgroundColor: color,
          opacity: 0.12,
          animation: `tooth-float ${4 + i % 4}s ease-in-out infinite`,
          animationDelay: `${i * 0.35}s`
        }} />
      )}
    </div>);
}

/* Interactive timeline */
function StoryTimeline({ events }: { events: { year: string; title: string; desc: string; detail: string }[] }) {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!autoPlay) return;
    timerRef.current = setInterval(() => {
      setActive((a) => (a + 1) % events.length);
    }, 3200);
    return () => {if (timerRef.current) clearInterval(timerRef.current);};
  }, [autoPlay, events.length]);

  const handleSelect = (i: number) => {
    setAutoPlay(false);
    setActive(i);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const ev = events[active];
  const color = timelineColors[active];
  const icon = timelineIcons[active];

  return (
    <div className="relative">
      <div className="flex gap-2 flex-wrap mb-8 justify-center">
        {events.map((e, i) =>
        <button
          key={e.year}
          onClick={() => handleSelect(i)}
          className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
          active === i ?
          'text-white border-transparent scale-110 shadow-lg' :
          'bg-white border-border text-primary/50 hover:text-primary hover:border-accent/40'}`
          }
          style={{ backgroundColor: active === i ? color : undefined }}>
          {e.year}
        </button>
        )}
      </div>

      <div
        className="relative rounded-3xl p-8 border overflow-hidden transition-all duration-500 bg-white shadow-xl shadow-primary/5"
        style={{ borderColor: `${color}40` }}>
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl pointer-events-none transition-all duration-700" style={{ backgroundColor: color, opacity: 0.08 }} />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full blur-2xl pointer-events-none" style={{ backgroundColor: color, opacity: 0.05 }} />

        <div className="relative z-10 flex items-start gap-6">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500" style={{ backgroundColor: `${color}15`, border: `1.5px solid ${color}40` }}>
            <Icon name={icon as Parameters<typeof Icon>[0]['name']} size={28} style={{ color }} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-4xl font-bold" style={{ color }}>{ev.year}</span>
              <div className="w-px h-8 bg-border" />
              <h3 className="text-xl font-bold text-primary">{ev.title}</h3>
            </div>
            <p className="text-foreground/65 leading-relaxed text-base mb-4">{ev.desc}</p>
            <div className="rounded-2xl p-4 border" style={{ backgroundColor: `${color}08`, borderColor: `${color}20` }}>
              <p className="text-sm text-foreground/55 leading-relaxed italic">&ldquo;{ev.detail}&rdquo;</p>
            </div>
          </div>
        </div>
        <div className="flex gap-1.5 mt-6 justify-center">
          {events.map((_, i) =>
          <div key={i} className="rounded-full transition-all duration-400" style={{ width: active === i ? '24px' : '6px', height: '6px', backgroundColor: active === i ? color : 'rgba(26,60,94,0.15)' }} />
          )}
        </div>
      </div>
    </div>);
}

/* Values grid */
function ValuesOrbit({ values }: { values: { title: string; desc: string; stat: string; statLabel: string }[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {values.map((v, i) =>
      <div
        key={v.title}
        className="group relative rounded-3xl p-7 border cursor-default overflow-hidden transition-all duration-500 bg-white"
        style={{
          borderColor: hovered === i ? `${valuesColors[i]}50` : 'var(--border)',
          boxShadow: hovered === i ? `0 20px 60px ${valuesColors[i]}15, 0 4px 20px ${valuesColors[i]}10` : '0 2px 12px rgba(26,60,94,0.04)',
          transform: hovered === i ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)'
        }}
        onMouseEnter={() => setHovered(i)}
        onMouseLeave={() => setHovered(null)}>
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl pointer-events-none transition-all duration-500" style={{ backgroundColor: valuesColors[i], opacity: hovered === i ? 0.1 : 0 }} />
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300" style={{ backgroundColor: `${valuesColors[i]}15`, border: `1px solid ${valuesColors[i]}25` }}>
            <Icon name={valuesIcons[i] as Parameters<typeof Icon>[0]['name']} size={22} style={{ color: valuesColors[i] }} />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-primary mb-1 text-base">{v.title}</h4>
            <p className="text-foreground/55 text-sm leading-relaxed">{v.desc}</p>
          </div>
        </div>
        <div className="pt-4 border-t border-border flex items-center justify-between">
          <span className="text-2xl font-bold" style={{ color: valuesColors[i] }}>{v.stat}</span>
          <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{v.statLabel}</span>
        </div>
      </div>
      )}
    </div>);
}

/* Animated counter */
function AnimCounter({ target, suffix = '' }: {target: number;suffix?: string;}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
          start = Math.min(start + step, target);
          setCount(start);
          if (start >= target) clearInterval(timer);
        }, 25);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* Team card with flip effect */
function TeamCard({ member, index, tapLabel, viewProfileLabel }: {member: typeof teamMembers[0];index: number; tapLabel: string; viewProfileLabel: string;}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className="au-reveal relative cursor-pointer"
      style={{
        opacity: 0,
        transform: 'translateY(30px)',
        transition: `opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1)`,
        transitionDelay: `${index * 0.1}s`,
        perspective: '1000px'
      }}
      onClick={() => setFlipped((f) => !f)}>
      <div
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 0.6s cubic-bezier(0.22,1,0.36,1)',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          position: 'relative',
          height: '380px'
        }}>
        {/* Front */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden border border-border bg-white shadow-lg shadow-primary/5" style={{ backfaceVisibility: 'hidden' }}>
          <div className="relative h-64 overflow-hidden">
            <AppImage src={member.img} alt={member.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 25vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/10 to-transparent" />
          </div>
          <div className="p-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-2">
              <span className="text-accent text-[10px] font-bold">{member.years}</span>
            </div>
            <h3 className="font-bold text-primary text-base mb-0.5">{member.name}</h3>
            <p className="text-accent text-xs font-semibold mb-1">{member.role}</p>
            <p className="text-muted-foreground text-[11px]">{member.specialty}</p>
          </div>
          <div className="absolute bottom-3 right-4 flex items-center gap-1 text-[10px] text-muted-foreground">
            <Icon name="ArrowPathIcon" size={10} />
            <span>{tapLabel}</span>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden border border-accent/30 bg-gradient-to-br from-primary to-primary/90 shadow-xl shadow-primary/20 p-6 flex flex-col justify-between" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <div>
            <div className="w-12 h-12 rounded-2xl bg-accent/20 border border-accent/30 flex items-center justify-center mb-4">
              <Icon name="UserIcon" size={22} className="text-accent" />
            </div>
            <h3 className="font-bold text-white text-base mb-1">{member.name}</h3>
            <p className="text-accent text-xs font-semibold mb-4">{member.specialty}</p>
            <p className="text-white/65 text-sm leading-relaxed">{member.bio}</p>
          </div>
          <Link
            href={`/dentists/${member.name.toLowerCase().replace(/\s+/g, '-').replace(/\./g, '')}`}
            className="flex items-center gap-2 bg-accent text-white px-5 py-3 rounded-full font-bold text-xs hover:bg-accent/90 transition-all duration-200 w-fit"
            onClick={(e) => e.stopPropagation()}>
            <Icon name="ArrowRightIcon" size={14} />
            {viewProfileLabel}
          </Link>
        </div>
      </div>
    </div>);
}

/* ─────────────────────────────────────────────
   OUR STORY PAGE
───────────────────────────────────────────── */
function OurStoryPage() {
  useScrollReveal();
  const { language } = useLanguage();
  const t = getTranslations(language);
  const ap = t.aboutPage;
  const data = t.aboutUsData;

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-[#0d2540] pt-28 pb-20 px-4">
        <ParticleField count={24} color="#4ABFB5" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-white/5 blur-[100px]" />
          <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-violet-900/20 blur-[80px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-8 text-white/40 text-xs font-medium">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <Icon name="ChevronRightIcon" size={12} />
            <span className="text-accent">{ap.ourStory}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-accent/30 bg-accent/10 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent">Est. 2009 · Singapore</span>
          </div>

          <h1 className="font-bold tracking-tighter text-white leading-[0.9] mb-6" style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)' }}>
            {ap.builtOn}{' '}
            <span className="font-serif italic" style={{ color: '#4ABFB5' }}>{ap.trust}</span>
            <br />
            <span className="text-white/30">{ap.drivenBy}</span>{' '}
            <span className="font-serif italic text-white">{ap.care}</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-white/55 leading-relaxed mb-12 font-medium">
            {ap.storyIntro}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/#contact" className="flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-accent/90 transition-all duration-200 hover:scale-105 shadow-lg shadow-accent/30">
              <Icon name="CalendarDaysIcon" size={18} />
              {t.nav.bookAppointment}
            </Link>
            <Link href="/about-us/our-technology" className="flex items-center gap-2 border border-white/20 text-white/80 px-8 py-4 rounded-full font-bold text-sm hover:bg-white/10 transition-all duration-200">
              {t.nav.ourTechnology}
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="py-14 px-4 bg-white border-y border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/3 via-transparent to-primary/5 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {data.statsStrip.map((s, i) =>
            <div key={i} className="text-center group">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1 group-hover:text-accent transition-colors duration-300">
                  <AnimCounter target={s.value} suffix={s.suffix} />
                </div>
                <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">{s.label}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-28 px-4 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[150px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16 au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)' }}>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">{ap.yearsOfGrowth}</span>
            <h2 className="font-bold tracking-tighter text-primary mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              {ap.ourJourney} <span className="font-serif italic text-accent">{language === 'it' ? 'Percorso' : 'Journey'}</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
              {ap.journeySubtitle}
            </p>
          </div>
          <div className="au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)', transitionDelay: '0.15s' }}>
            <StoryTimeline events={data.timeline} />
          </div>
        </div>
      </section>

      {/* ── FOUNDER STORY ── */}
      <section className="py-28 px-4 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="au-reveal relative" style={{ opacity: 0, transform: 'translateY(30px) scale(0.97)', transition: 'all 0.9s cubic-bezier(0.22,1,0.36,1)' }}>
              <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl shadow-primary/15">
                <AppImage src="https://img.rocket.new/generatedImages/rocket_gen_img_1e0b1d733-1773751378555.png" alt="Dr. Mei Lin Tan, founder of SmileDental Singapore, in the clinic" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-4 md:-right-8 bg-accent rounded-2xl shadow-xl shadow-accent/30 px-6 py-4 max-w-[220px]">
                <p className="text-white text-xs font-semibold leading-relaxed italic">&ldquo;{ap.founderQuote}&rdquo;</p>
                <p className="text-white/70 text-[10px] font-bold mt-2">— Dr. Mei Lin Tan</p>
              </div>
              <div className="absolute -top-4 -left-4 bg-white border border-border rounded-2xl px-5 py-3 shadow-xl">
                <div className="text-2xl font-bold text-primary">2009</div>
                <div className="text-xs text-muted-foreground font-semibold">{ap.founded}</div>
              </div>
            </div>

            {/* Text */}
            <div className="au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.9s cubic-bezier(0.22,1,0.36,1)', transitionDelay: '0.15s' }}>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">{ap.theFounder}</span>
              <h2 className="font-bold tracking-tighter text-primary mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                {ap.founderHeading}
                <span className="block font-serif italic text-accent"> {ap.founderHeadingItalic}</span>
              </h2>
              <p className="text-foreground/65 leading-relaxed mb-5">{ap.founderBio1}</p>
              <p className="text-foreground/65 leading-relaxed mb-5">{ap.founderBio2}</p>
              <p className="text-foreground/65 leading-relaxed mb-8">{ap.founderBio3}</p>
              <div className="flex flex-wrap gap-3">
                {['NUS Faculty of Dentistry', 'MOH Licensed', 'IDIA Member', '15+ Years Experience'].map((badge) =>
                <span key={badge} className="px-4 py-2 rounded-full border border-accent/25 text-primary/70 text-xs font-semibold bg-accent/5">
                    {badge}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-28 px-4 bg-secondary relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/8 blur-[150px] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16 au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)' }}>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">{ap.whatWeStandFor}</span>
            <h2 className="font-bold tracking-tighter text-primary mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              {ap.ourValuesHeading} <span className="font-serif italic text-accent">{ap.ourValuesItalic}</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">{ap.valuesSubtitle}</p>
          </div>
          <div className="au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)', transitionDelay: '0.1s' }}>
            <ValuesOrbit values={data.values} />
          </div>
        </div>
      </section>

      {/* ── AWARDS ── */}
      <section className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-12 au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)' }}>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">{ap.recognition}</span>
            <h2 className="font-bold tracking-tighter text-primary mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
              {ap.awardsHeading} <span className="font-serif italic text-accent">{ap.awardsItalic}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.awards.map((award, i) =>
            <div
              key={i}
              className="au-reveal group relative rounded-3xl p-6 border border-border bg-background hover:border-accent/30 hover:shadow-lg hover:shadow-accent/8 hover:-translate-y-1 transition-all duration-400"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s, border-color 0.3s', transitionDelay: `${i * 0.1}s` }}>
                <div className="w-10 h-10 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon name={awardsIcons[i] as Parameters<typeof Icon>[0]['name']} size={18} className="text-accent" />
                </div>
                <div className="text-xs font-bold text-accent mb-1">{award.year}</div>
                <h4 className="font-bold text-primary text-sm mb-1 leading-snug">{award.title}</h4>
                <p className="text-muted-foreground text-xs">{award.body}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-28 px-4 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16 au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)' }}>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">{ap.thePeopleBehind}</span>
            <h2 className="font-bold tracking-tighter text-primary mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              {ap.meetOurTeam} <span className="font-serif italic text-accent">{ap.meetOurTeamItalic}</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">{ap.teamSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) =>
            <TeamCard key={member.name} member={member} index={i} tapLabel={ap.tapToLearnMore} viewProfileLabel={ap.viewFullProfile} />
            )}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-4 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-white/5 pointer-events-none" />
        <ParticleField count={10} color="#4ABFB5" />
        <div className="max-w-3xl mx-auto text-center relative z-10 au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)' }}>
          <h2 className="font-bold tracking-tighter text-white mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            {ap.readyToBecomePart}
            <span className="block font-serif italic text-accent"> {ap.ourStoryItalic}</span>
          </h2>
          <p className="text-white/55 mb-10 text-lg leading-relaxed">{ap.joinPatients}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/#contact" className="flex items-center gap-2 bg-accent text-white px-9 py-4 rounded-full font-bold text-base hover:bg-accent/90 transition-all duration-200 hover:scale-105 shadow-xl shadow-accent/30">
              <Icon name="CalendarDaysIcon" size={18} />
              {t.nav.bookAppointment}
            </Link>
            <Link href="/about-us/our-technology" className="flex items-center gap-2 border border-white/20 text-white/80 px-9 py-4 rounded-full font-bold text-base hover:bg-white/10 transition-all duration-200">
              {ap.exploreOurTechnology}
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>);
}

/* ─────────────────────────────────────────────
   OUR TECHNOLOGY PAGE
───────────────────────────────────────────── */

interface TechItem {
  id: number;
  name: string;
  category: string;
  tagline: string;
  desc: string;
  detail: string;
  benefit: string;
  stats: {label: string;value: string;}[];
}

const technologiesStatic = [
  { id: 0, stats: [{ value: '15 min' }, { value: '±20μm' }, { value: '15+ yrs' }] },
  { id: 1, stats: [{ value: '0.1mm' }, { value: '14 sec' }, { value: '80%' }] },
  { id: 2, stats: [{ value: '< 2 min' }, { value: '±50μm' }, { value: '100%' }] },
  { id: 3, stats: [{ value: '±0.3mm' }, { value: '98%' }, { value: 'Faster' }] },
  { id: 4, stats: [{ value: 'Class B' }, { value: '134°C' }, { value: '100%' }] },
  { id: 5, stats: [{ value: 'Up to 8' }, { value: '90 min' }, { value: 'Yes' }] },
];

const technologiesEN = [
  { id: 0, name: 'CEREC CAD/CAM System', category: 'Restorative', tagline: 'Same-day ceramic restorations, milled in-clinic.', desc: 'Our CEREC system designs and mills permanent ceramic crowns, inlays, and veneers in a single appointment — eliminating temporary restorations and second visits entirely.', detail: 'Using CAD/CAM technology, CEREC creates restorations from solid lithium disilicate ceramic blocks with micron-level precision. The entire process — scan, design, mill, bond — happens in under 90 minutes.', benefit: 'No temporary crowns. No second visit. Your permanent restoration is ready the same day.', stats: [{ label: 'Milling Time', value: '15 min' }, { label: 'Accuracy', value: '±20μm' }, { label: 'Lifespan', value: '15+ yrs' }] },
  { id: 1, name: '3D CBCT Scanner', category: 'Imaging', tagline: 'Full-mouth 3D imaging with 80% less radiation.', desc: 'Our Cone Beam CT scanner produces detailed 3D images of teeth, bone, nerves, and sinuses — enabling surgical planning at a level previously only available in hospital settings.', detail: 'CBCT imaging is essential for implant placement, root canal assessment, and orthodontic planning. Our system delivers sub-millimetre resolution with a radiation dose 80% lower than conventional CT scanners.', benefit: 'See what X-rays miss. 3D imaging means safer, more precise treatment planning every time.', stats: [{ label: 'Resolution', value: '0.1mm' }, { label: 'Scan Time', value: '14 sec' }, { label: 'Less Radiation', value: '80%' }] },
  { id: 2, name: 'iTero Digital Scanner', category: 'Impressions', tagline: 'No more putty. Digital impressions in seconds.', desc: 'The iTero intraoral scanner captures a precise 3D model of your teeth in under 2 minutes — replacing messy putty impressions with a comfortable, accurate digital scan.', detail: 'iTero scans are used for Invisalign treatment planning, crown and bridge work, and orthodontic monitoring. The digital model is immediately available for treatment planning and can be shared with labs instantly.', benefit: 'Comfortable, fast, and accurate. Say goodbye to gagging on impression material forever.', stats: [{ label: 'Scan Time', value: '< 2 min' }, { label: 'Accuracy', value: '±50μm' }, { label: 'Comfort', value: '100%' }] },
  { id: 3, name: 'Computer-Guided Surgery', category: 'Implants', tagline: 'Implants placed with surgical-grade precision.', desc: 'Our computer-guided implant system uses CBCT data to plan and execute implant placement with a custom surgical guide — ensuring the implant is positioned at the exact angle, depth, and location planned digitally.', detail: 'Guided surgery reduces procedure time, minimises post-operative discomfort, and dramatically improves accuracy compared to freehand techniques. The surgical guide is 3D-printed from your CBCT scan data.', benefit: 'Faster recovery, less discomfort, and 98% success rates backed by digital precision.', stats: [{ label: 'Accuracy', value: '±0.3mm' }, { label: 'Success Rate', value: '98%' }, { label: 'Recovery', value: 'Faster' }] },
  { id: 4, name: 'Class B Autoclave', category: 'Sterilisation', tagline: 'Hospital-grade sterilisation. Documented. Traceable.', desc: 'Every instrument used in our clinic is sterilised in our Class B autoclave — the highest sterilisation standard available, with full documentation and traceability for every cycle.', detail: 'Class B autoclaves achieve sterilisation of all instrument types including hollow and porous loads — exceeding the requirements of standard dental sterilisation. Every cycle is logged with time, temperature, and pressure data.', benefit: 'Your safety is non-negotiable. Every instrument is sterilised to hospital operating theatre standards.', stats: [{ label: 'Standard', value: 'Class B' }, { label: 'Temp', value: '134°C' }, { label: 'Cycle Log', value: '100%' }] },
  { id: 5, name: 'LED Whitening System', category: 'Cosmetic', tagline: 'Up to 8 shades brighter in a single session.', desc: 'Our precision LED whitening system activates clinical-grade hydrogen peroxide gel to deliver even, deep whitening across all visible teeth simultaneously — safely and comfortably.', detail: 'The LED light accelerates the oxidation reaction in the whitening gel, achieving results in 60–90 minutes that would take weeks with at-home products. Gum protection is applied before every treatment cycle.', benefit: 'Up to 8 shades brighter in one appointment. Safe, even, and long-lasting results.', stats: [{ label: 'Shades Brighter', value: 'Up to 8' }, { label: 'Session Time', value: '90 min' }, { label: 'Enamel Safe', value: 'Yes' }] },
];

const technologiesIT = [
  { id: 0, name: 'Sistema CEREC CAD/CAM', category: 'Restaurativo', tagline: 'Restauri ceramici in giornata, fresati in clinica.', desc: 'Il nostro sistema CEREC progetta e fresa corone ceramiche permanenti, intarsi e faccette in un unico appuntamento — eliminando completamente i restauri provvisori e le seconde visite.', detail: 'Utilizzando la tecnologia CAD/CAM, CEREC crea restauri da blocchi di ceramica al disilicato di litio solido con precisione micrometrica. L\'intero processo — scansione, progettazione, fresatura, incollaggio — avviene in meno di 90 minuti.', benefit: 'Nessuna corona provvisoria. Nessuna seconda visita. Il tuo restauro permanente è pronto lo stesso giorno.', stats: [{ label: 'Tempo di Fresatura', value: '15 min' }, { label: 'Precisione', value: '±20μm' }, { label: 'Durata', value: '15+ anni' }] },
  { id: 1, name: 'Scanner CBCT 3D', category: 'Imaging', tagline: 'Imaging 3D completo con l\'80% di radiazioni in meno.', desc: 'Il nostro scanner TC a fascio conico produce immagini 3D dettagliate di denti, osso, nervi e seni — consentendo una pianificazione chirurgica a un livello precedentemente disponibile solo in contesti ospedalieri.', detail: "L'imaging CBCT è essenziale per il posizionamento degli impianti, la valutazione del canale radicolare e la pianificazione ortodontica. Il nostro sistema offre una risoluzione sub-millimetrica con una dose di radiazioni dell'80% inferiore rispetto agli scanner TC convenzionali.", benefit: 'Vedi ciò che le radiografie non mostrano. L\'imaging 3D significa una pianificazione del trattamento più sicura e precisa ogni volta.', stats: [{ label: 'Risoluzione', value: '0,1mm' }, { label: 'Tempo Scansione', value: '14 sec' }, { label: 'Meno Radiazioni', value: '80%' }] },
  { id: 2, name: 'Scanner Digitale iTero', category: 'Impronte', tagline: 'Niente più pasta. Impronte digitali in pochi secondi.', desc: 'Lo scanner intraorale iTero cattura un preciso modello 3D dei tuoi denti in meno di 2 minuti — sostituendo le impronte in pasta disordinate con una scansione digitale comoda e accurata.', detail: 'Le scansioni iTero vengono utilizzate per la pianificazione del trattamento Invisalign, il lavoro su corone e ponti e il monitoraggio ortodontico. Il modello digitale è immediatamente disponibile per la pianificazione del trattamento e può essere condiviso istantaneamente con i laboratori.', benefit: 'Comodo, veloce e preciso. Di\' addio per sempre al disagio delle impronte in pasta.', stats: [{ label: 'Tempo Scansione', value: '< 2 min' }, { label: 'Precisione', value: '±50μm' }, { label: 'Comfort', value: '100%' }] },
  { id: 3, name: 'Chirurgia Guidata da Computer', category: 'Impianti', tagline: 'Impianti posizionati con precisione chirurgica.', desc: 'Il nostro sistema di impianti guidato da computer utilizza i dati CBCT per pianificare ed eseguire il posizionamento degli impianti con una guida chirurgica personalizzata — garantendo che l\'impianto sia posizionato all\'angolo, alla profondità e alla posizione esatti pianificati digitalmente.', detail: 'La chirurgia guidata riduce i tempi della procedura, minimizza il disagio post-operatorio e migliora notevolmente la precisione rispetto alle tecniche a mano libera. La guida chirurgica viene stampata in 3D dai dati della scansione CBCT.', benefit: 'Recupero più rapido, meno disagio e tassi di successo del 98% supportati dalla precisione digitale.', stats: [{ label: 'Precisione', value: '±0,3mm' }, { label: 'Tasso di Successo', value: '98%' }, { label: 'Recupero', value: 'Più Rapido' }] },
  { id: 4, name: 'Autoclave Classe B', category: 'Sterilizzazione', tagline: 'Sterilizzazione di grado ospedaliero. Documentata. Tracciabile.', desc: 'Ogni strumento utilizzato nella nostra clinica viene sterilizzato nella nostra autoclave di Classe B — il più alto standard di sterilizzazione disponibile, con documentazione completa e tracciabilità per ogni ciclo.', detail: 'Le autoclavi di Classe B raggiungono la sterilizzazione di tutti i tipi di strumenti inclusi i carichi cavi e porosi — superando i requisiti della sterilizzazione dentale standard. Ogni ciclo viene registrato con dati di tempo, temperatura e pressione.', benefit: 'La tua sicurezza è non negoziabile. Ogni strumento viene sterilizzato agli standard della sala operatoria ospedaliera.', stats: [{ label: 'Standard', value: 'Classe B' }, { label: 'Temperatura', value: '134°C' }, { label: 'Registro Cicli', value: '100%' }] },
  { id: 5, name: 'Sistema di Sbiancamento LED', category: 'Estetico', tagline: 'Fino a 8 tonalità più luminose in una singola sessione.', desc: 'Il nostro sistema di sbiancamento LED di precisione attiva il gel di perossido di idrogeno di grado clinico per offrire uno sbiancamento uniforme e profondo su tutti i denti visibili simultaneamente — in modo sicuro e confortevole.', detail: 'La luce LED accelera la reazione di ossidazione nel gel sbiancante, ottenendo risultati in 60–90 minuti che richiederebbero settimane con i prodotti casalinghi. La protezione gengivale viene applicata prima di ogni ciclo di trattamento.', benefit: 'Fino a 8 tonalità più luminose in un appuntamento. Risultati sicuri, uniformi e duraturi.', stats: [{ label: 'Tonalità più Luminose', value: 'Fino a 8' }, { label: 'Durata Sessione', value: '90 min' }, { label: 'Sicuro per Smalto', value: 'Sì' }] },
];

/* Interactive tech explorer */
function TechExplorer({ technologies, whatMeansLabel }: { technologies: TechItem[]; whatMeansLabel: string }) {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  const handleSelect = (id: number) => {
    if (id === active) return;
    setAnimating(true);
    setTimeout(() => { setActive(id); setAnimating(false); }, 200);
  };

  const tech = technologies[active];
  const color = techColors[active];

  return (
    <div className="grid lg:grid-cols-[280px_1fr] gap-6">
      <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
        {technologies.map((t, i) =>
        <button key={t.id} onClick={() => handleSelect(t.id)}
          className={`flex-shrink-0 lg:flex-shrink text-left rounded-2xl px-4 py-3 border transition-all duration-300 ${active === t.id ? 'border-transparent text-white shadow-lg' : 'border-border bg-white text-primary/50 hover:text-primary hover:border-accent/30 hover:bg-secondary'}`}
          style={{ backgroundColor: active === t.id ? techColors[i] : undefined }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: active === t.id ? 'rgba(255,255,255,0.2)' : 'rgba(26,60,94,0.06)' }}>
              <Icon name={techIcons[i] as Parameters<typeof Icon>[0]['name']} size={16} style={{ color: active === t.id ? '#fff' : 'rgba(26,60,94,0.4)' }} />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-xs truncate">{t.name}</p>
              <p className="text-[10px] opacity-60 truncate">{t.category}</p>
            </div>
          </div>
        </button>
        )}
      </div>

      <div className="relative rounded-3xl p-8 border overflow-hidden transition-all duration-300 bg-white shadow-xl shadow-primary/5"
        style={{ borderColor: `${color}30`, opacity: animating ? 0 : 1, transform: animating ? 'translateY(8px)' : 'translateY(0)' }}>
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: color, opacity: 0.07 }} />
        <div className="relative z-10">
          <div className="flex items-start gap-5 mb-6">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}15`, border: `1.5px solid ${color}30` }}>
              <Icon name={techIcons[active] as Parameters<typeof Icon>[0]['name']} size={28} style={{ color }} />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-2" style={{ backgroundColor: `${color}10`, border: `1px solid ${color}25` }}>
                <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color }}>{tech.category}</span>
              </div>
              <h3 className="text-2xl font-bold text-primary">{tech.name}</h3>
              <p className="text-muted-foreground text-sm italic mt-1">{tech.tagline}</p>
            </div>
          </div>
          <p className="text-foreground/70 leading-relaxed mb-4">{tech.desc}</p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-5">{tech.detail}</p>
          <div className="rounded-2xl p-4 mb-6 border" style={{ backgroundColor: `${color}08`, borderColor: `${color}20` }}>
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: `${color}20` }}>
                <Icon name="HeartIcon" size={14} style={{ color }} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color }}>{whatMeansLabel}</p>
                <p className="text-sm text-foreground/65 leading-relaxed">{tech.benefit}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {tech.stats.map((s) =>
            <div key={s.label} className="rounded-2xl p-4 text-center border" style={{ backgroundColor: `${color}08`, borderColor: `${color}20` }}>
                <p className="text-xl font-bold text-primary mb-1">{s.value}</p>
                <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">{s.label}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>);
}

/* 3D rotating tech orbit visual */
function TechOrbit({ technologies }: { technologies: TechItem[] }) {
  const [angle, setAngle] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<string | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const animate = useCallback((time: number) => {
    if (lastTimeRef.current) {
      const delta = time - lastTimeRef.current;
      if (hovered === null) setAngle((a) => (a + delta * 0.018) % 360);
    }
    lastTimeRef.current = time;
    rafRef.current = requestAnimationFrame(animate);
  }, [hovered]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => {if (rafRef.current) cancelAnimationFrame(rafRef.current);};
  }, [animate]);

  const orbitItems = technologies.slice(0, 6);
  const radius = 130;

  return (
    <div className="relative w-full aspect-square max-w-[380px] mx-auto select-none">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(74,191,181,0.2) 0%, rgba(26,60,94,0.1) 100%)', border: '1.5px solid rgba(74,191,181,0.4)', boxShadow: '0 0 40px rgba(74,191,181,0.15)' }}>
          <Icon name="SparklesIcon" size={32} className="text-accent" />
        </div>
        <div className="absolute w-[280px] h-[280px] rounded-full border border-accent/15" />
        <div className="absolute w-[200px] h-[200px] rounded-full border border-primary/10" />
      </div>
      {orbitItems.map((item, i) => {
        const itemAngle = (angle + i * 360 / orbitItems.length) * (Math.PI / 180);
        const x = Math.cos(itemAngle) * radius;
        const y = Math.sin(itemAngle) * radius;
        const isCBCT = item.id === 1;
        return (
          <div key={item.id} className="absolute w-12 h-12 rounded-2xl flex items-center justify-center cursor-pointer transition-transform duration-200"
            style={{ left: `calc(50% + ${x}px - 24px)`, top: `calc(50% + ${y}px - 24px)`, backgroundColor: isCBCT ? `${techColors[i]}90` : `${techColors[i]}30`, border: `1.5px solid ${isCBCT ? techColors[i] : `${techColors[i]}80`}`, transform: hovered === item.id ? 'scale(1.35)' : 'scale(1)', boxShadow: hovered === item.id ? `0 0 20px ${techColors[i]}40` : 'none' }}
            onMouseEnter={() => {setHovered(item.id);setTooltip(item.name);}}
            onMouseLeave={() => {setHovered(null);setTooltip(null);}}
            title={item.name}>
            <Icon name={techIcons[i] as Parameters<typeof Icon>[0]['name']} size={20} style={{ color: isCBCT ? '#fff' : techColors[i] }} />
          </div>);
      })}
      {tooltip && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg pointer-events-none whitespace-nowrap">{tooltip}</div>}
    </div>);
}

function OurTechnologyPage() {
  useScrollReveal();
  const { language } = useLanguage();
  const t = getTranslations(language);
  const ap = t.aboutPage;
  const data = t.aboutUsData;

  const technologies: TechItem[] = (language === 'it' ? technologiesIT : technologiesEN);

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-[#0d2540] pt-28 pb-20 px-4">
        <ParticleField count={28} color="#4ABFB5" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-white/5 blur-[120px]" />
          <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px]" />
          <div className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full bg-violet-900/15 blur-[80px]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-2 mb-8 text-white/40 text-xs font-medium">
                <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
                <Icon name="ChevronRightIcon" size={12} />
                <span className="text-accent">{ap.ourTechnology}</span>
              </div>

              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-accent/30 bg-accent/10 backdrop-blur-sm mb-8">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-xs font-bold tracking-[0.25em] uppercase text-accent">{ap.precisionTechnology}</span>
              </div>

              <h1 className="font-bold tracking-tighter text-white leading-[0.9] mb-6" style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}>
                {ap.technologyAdvanced}{' '}
                <span className="font-serif italic" style={{ color: '#4ABFB5' }}>{ap.technologyAdvancedItalic}</span>
                <br />
                <span className="text-white/30">{ap.careSuperior}</span>{' '}
                <span className="font-serif italic text-white">{ap.careSuperiorItalic}</span>
              </h1>

              <p className="max-w-xl text-lg text-white/55 leading-relaxed mb-12 font-medium">{ap.techIntro}</p>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link href="/#contact" className="flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-accent/90 transition-all duration-200 hover:scale-105 shadow-lg shadow-accent/30">
                  <Icon name="CalendarDaysIcon" size={18} />
                  {t.nav.bookAppointment}
                </Link>
                <Link href="/about-us/our-story" className="flex items-center gap-2 border border-white/20 text-white/80 px-8 py-4 rounded-full font-bold text-sm hover:bg-white/10 transition-all duration-200">
                  {t.nav.ourStory}
                  <Icon name="ArrowRightIcon" size={16} />
                </Link>
              </div>
            </div>

            <div className="hidden lg:flex items-center justify-center">
              <TechOrbit technologies={technologies} />
            </div>
          </div>
        </div>
      </section>

      {/* ── TECH STATS ── */}
      <section className="py-14 px-4 bg-white border-y border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/3 via-transparent to-accent/5 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {data.techStats.map((s, i) =>
            <div key={i} className="text-center group">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1 group-hover:text-accent transition-colors duration-300">
                  <AnimCounter target={s.value} suffix={s.suffix} />
                </div>
                <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">{s.label}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── TECH EXPLORER ── */}
      <section className="py-28 px-4 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[150px] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16 au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)' }}>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">{ap.exploreEquipment}</span>
            <h2 className="font-bold tracking-tighter text-primary mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              {ap.sixSystems}
              <span className="font-serif italic text-accent"> {ap.oneClinic}</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">{ap.techExplorerSubtitle}</p>
          </div>
          <div className="au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)', transitionDelay: '0.1s' }}>
            <TechExplorer technologies={technologies} whatMeansLabel={ap.whatThisMeansForYou} />
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS PROCESS ── */}
      <section className="py-28 px-4 bg-white relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16 au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)' }}>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">{ap.yourJourneyWithUs}</span>
            <h2 className="font-bold tracking-tighter text-primary mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              {ap.howTechServesYou}
              <span className="font-serif italic text-accent"> {ap.howTechServesYouItalic}</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">{ap.techProcessSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.processSteps.map((step, i) =>
            <div key={i} className="au-reveal group relative rounded-3xl p-7 border border-border bg-background hover:border-accent/30 hover:shadow-xl hover:shadow-accent/8 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s, border-color 0.3s', transitionDelay: `${i * 0.1}s` }}>
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundColor: processColors[i] }} />
                <div className="text-5xl font-bold mb-4 leading-none" style={{ color: `${processColors[i]}20` }}>{step.step}</div>
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110" style={{ backgroundColor: `${processColors[i]}15`, border: `1px solid ${processColors[i]}25` }}>
                  <Icon name={processIcons[i] as Parameters<typeof Icon>[0]['name']} size={20} style={{ color: processColors[i] }} />
                </div>
                <h4 className="font-bold text-primary mb-2 text-base">{step.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── BEFORE / AFTER COMPARISON ── */}
      <section className="py-28 px-4 bg-secondary relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16 au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)' }}>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">{ap.theDifferenceItMakes}</span>
            <h2 className="font-bold tracking-tighter text-primary mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              {ap.oldWayVs}
              <span className="font-serif italic text-accent"> {ap.smileDentalWay}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="au-reveal rounded-2xl p-4 bg-white border border-border text-center shadow-sm" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.7s cubic-bezier(0.22,1,0.36,1)' }}>
              <span className="text-muted-foreground text-xs font-bold uppercase tracking-widest">{ap.traditionalDentistry}</span>
            </div>
            <div className="au-reveal rounded-2xl p-4 bg-accent/10 border border-accent/25 text-center" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.7s cubic-bezier(0.22,1,0.36,1)', transitionDelay: '0.05s' }}>
              <span className="text-accent text-xs font-bold uppercase tracking-widest">SmileDental</span>
            </div>
            {data.comparisons.map((c, i) =>
            <React.Fragment key={i}>
                <div className="au-reveal flex items-center gap-3 rounded-2xl p-5 bg-white border border-border shadow-sm" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.7s cubic-bezier(0.22,1,0.36,1)', transitionDelay: `${0.1 + i * 0.05}s` }}>
                  <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                    <Icon name={comparisonIcons[i] as Parameters<typeof Icon>[0]['name']} size={16} className="text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground text-sm line-through">{c.old}</p>
                </div>
                <div className="au-reveal flex items-center gap-3 rounded-2xl p-5 bg-accent/8 border border-accent/20" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.7s cubic-bezier(0.22,1,0.36,1)', transitionDelay: `${0.15 + i * 0.05}s` }}>
                  <div className="w-8 h-8 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <Icon name={comparisonIcons[i] as Parameters<typeof Icon>[0]['name']} size={16} className="text-accent" />
                  </div>
                  <p className="text-primary text-sm font-semibold">{c.new}</p>
                </div>
              </React.Fragment>
            )}
          </div>
        </div>
      </section>

      {/* ── CLINIC GALLERY ── */}
      <section className="py-28 px-4 bg-background relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16 au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)' }}>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">{ap.insideOurClinic}</span>
            <h2 className="font-bold tracking-tighter text-primary mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              {ap.seeThe}
              <span className="font-serif italic text-accent"> {ap.difference}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {clinicGallery.map((img, i) =>
            <div key={i} className={`au-reveal group relative rounded-3xl overflow-hidden ${img.span} ${i === 0 || i === 3 ? 'aspect-[16/9]' : 'aspect-square'}`}
              style={{ opacity: 0, transform: 'translateY(30px) scale(0.97)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)', transitionDelay: `${i * 0.1}s` }}>
                <AppImage src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white text-xs font-bold">{clinicGalleryCaptions[i]}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-4 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-white/5 pointer-events-none" />
        <ParticleField count={10} color="#4ABFB5" />
        <div className="max-w-3xl mx-auto text-center relative z-10 au-reveal" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)' }}>
          <h2 className="font-bold tracking-tighter text-white mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            {ap.experienceDifference}
            <span className="block font-serif italic text-accent"> {ap.differenceYourself}</span>
          </h2>
          <p className="text-white/55 mb-10 text-lg leading-relaxed">{ap.techCtaSubtitle}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/#contact" className="flex items-center gap-2 bg-accent text-white px-9 py-4 rounded-full font-bold text-base hover:bg-accent/90 transition-all duration-200 hover:scale-105 shadow-xl shadow-accent/30">
              <Icon name="CalendarDaysIcon" size={18} />
              {ap.bookAppointment}
            </Link>
            <Link href="/about-us/our-story" className="flex items-center gap-2 border border-white/20 text-white/80 px-9 py-4 rounded-full font-bold text-base hover:bg-white/10 transition-all duration-200">
              {t.nav.ourStory}
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>);
}

/* ─────────────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────────────── */
export default function AboutUsClient({ slug }: {slug: string;}) {
  return (
    <>
      <Header />
      <main>
        {slug === 'our-story' ? <OurStoryPage /> : <OurTechnologyPage />}
      </main>
      <Footer />
    </>);
}