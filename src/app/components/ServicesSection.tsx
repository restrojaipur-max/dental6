'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';
import ToothDecoration from './ToothDecoration';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';

const servicesMeta = [
  { icon: 'SparklesIcon', colSpan: 'md:col-span-2', accent: true, image: '/assets/images/same_day_restoration_hero.png', href: '/services/same-day-restorations' },
  { icon: 'ComputerDesktopIcon', colSpan: 'md:col-span-1', href: '/services/teledentistry' },
  { icon: 'SunIcon', colSpan: 'md:col-span-1', href: '/services/teeth-whitening' },
  { icon: 'AdjustmentsHorizontalIcon', colSpan: 'md:col-span-1', href: '/services/invisalign' },
  { icon: 'BuildingOffice2Icon', colSpan: 'md:col-span-1', href: '/services/dental-implants' },
  { icon: 'BoltIcon', colSpan: 'md:col-span-3', accent: true },
];

export default function ServicesSection() {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );
    const cards = sectionRef.current?.querySelectorAll('.service-card');
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-20 md:py-28 px-4 overflow-hidden bg-white">

      <ToothDecoration
        size={120}
        color="#4ABFB5"
        className="absolute -top-8 right-0 tooth-float opacity-[0.04]"
        style={{ '--rot': '30deg' } as React.CSSProperties} />

      <ToothDecoration
        size={80}
        color="#1A3C5E"
        className="absolute bottom-20 left-4 tooth-float-slow opacity-[0.03]"
        style={{ '--rot': '-20deg' } as React.CSSProperties} />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-14 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">
            {t.services.sectionLabel}
          </span>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-tighter text-primary leading-[1.05] mb-4">
            {t.services.heading1}
            <span className="font-serif italic text-accent"> {t.services.headingItalic}</span>
          </h2>
          <p className="text-muted-foreground text-lg font-medium leading-relaxed">
            {t.services.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.services.items.map((service, index) => {
            const meta = servicesMeta[index];
            const CardWrapper = meta.href ? Link : 'div';
            const wrapperProps = meta.href ? { href: meta.href } : {};
            return (
              <CardWrapper
                key={service.title}
                {...wrapperProps as any}
                className={`service-card opacity-100 relative overflow-hidden rounded-3xl border border-border transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/8 group cursor-pointer ${meta.colSpan} ${
                  meta.accent ? 'bg-primary text-primary-foreground' : 'bg-white text-foreground'
                }`}
                style={{ animationDelay: `${index * 0.08}s` }}>

                {meta.image && (
                  <div className="absolute inset-0">
                    <img
                      src={meta.image}
                      alt={`${service.title} dental procedure`}
                      className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-primary/80" />
                  </div>
                )}

                <div className="absolute inset-0 card-shimmer overflow-hidden rounded-3xl pointer-events-none" />

                <div className={`absolute -bottom-4 -right-4 opacity-10 ${meta.accent ? 'opacity-10' : 'opacity-5'}`}>
                  <ToothDecoration
                    size={meta.colSpan.includes('2') ? 80 : 60}
                    color={meta.accent ? '#fff' : '#1A3C5E'} />
                </div>

                <div className="relative z-10 p-7 flex flex-col h-full min-h-[200px]">
                  <div className="flex items-start justify-between mb-5">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      meta.accent ? 'bg-white/15 text-white/90' : 'bg-secondary text-primary'
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {service.tag}
                    </div>
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                      meta.accent ? 'bg-white/15' : 'bg-secondary'
                    }`}>
                      <Icon
                        name={meta.icon as Parameters<typeof Icon>[0]['name']}
                        size={20}
                        className={meta.accent ? 'text-white' : 'text-primary'} />
                    </div>
                  </div>

                  <h3 className={`text-xl font-bold mb-3 tracking-tight ${meta.accent ? 'text-white' : 'text-primary'}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm leading-relaxed flex-grow ${meta.accent ? 'text-white/75' : 'text-muted-foreground'}`}>
                    {service.description}
                  </p>

                  <div className="mt-5">
                    <span className={`flex items-center gap-2 text-sm font-bold transition-all duration-200 group-hover:gap-3 ${meta.accent ? 'text-accent' : 'text-primary'}`}>
                      {t.services.learnMore}
                      <Icon name="ArrowRightIcon" size={14} />
                    </span>
                  </div>
                </div>
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
