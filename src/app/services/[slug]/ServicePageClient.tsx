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
   DATA
───────────────────────────────────────────── */
const servicesData: ServiceData[] = [
{
  slug: 'same-day-restorations',
  name: 'Same Day Restorations',
  tagline: 'Broken tooth? Fixed today.',
  heroSubtitle: 'Walk in with a damaged tooth. Walk out with a permanent, precision-crafted ceramic restoration — all in a single appointment using CEREC technology.',
  category: 'Restorative Dentistry',
  heroImage: '/assets/images/same_day_restoration_hero.png',
  heroImageAlt: 'Dentist using advanced CEREC milling technology to create a same-day ceramic crown restoration',
  ctaLabel: 'Book Same-Day Appointment',
  duration: '1–2 hrs', durationLabel: 'Single Visit',
  accentGradient: 'from-teal-500/20 via-cyan-400/10 to-transparent',
  darkGradient: 'from-[#0f2a3f] to-[#1A3C5E]',
  stats: [
  { value: '98%', label: 'Patient Satisfaction' },
  { value: '15+', label: 'Years Lifespan' },
  { value: '1 Visit', label: 'Complete Treatment' },
  { value: '0', label: 'Temporary Crowns' }],

  intro: 'Traditional crowns meant two visits, messy impressions, and weeks wearing an uncomfortable temporary. CEREC same-day restorations eliminate all of that. Using a chairside 3D scanner and in-house ceramic milling unit, we design, mill, and bond your permanent restoration in a single appointment — with results that are clinically indistinguishable from lab-made crowns.',
  introDetail: 'Our CEREC system uses CAD/CAM (Computer-Aided Design and Computer-Aided Manufacturing) technology to create restorations from a solid block of high-strength lithium disilicate ceramic. The entire process — from digital scan to final bonding — happens in our clinic, eliminating the need for external dental laboratories and the delays they introduce. Every restoration is custom-designed to match your bite, your adjacent teeth, and your natural tooth colour with micron-level precision.',
  introImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1bc327abe-1764654468116.png",
  introImageAlt: 'Close-up of a perfectly crafted ceramic dental crown being placed on a patient tooth',
  highlights: [
  { icon: 'CheckCircleIcon', text: 'No messy putty impressions — 3D digital scan only' },
  { icon: 'CheckCircleIcon', text: 'Permanent ceramic crown milled in-clinic in under 20 minutes' },
  { icon: 'CheckCircleIcon', text: 'Clinically proven to last 15+ years with proper care' },
  { icon: 'CheckCircleIcon', text: 'Covers crowns, inlays, onlays, and veneers in one visit' }],

  benefits: [
  { icon: 'ClockIcon', title: 'One Visit, Done', desc: 'No temporaries, no second appointments, no waiting weeks for a lab. Your permanent crown is ready the same day — typically within 1–2 hours from scan to final bonding.' },
  { icon: 'SparklesIcon', title: 'Precision-Milled Ceramic', desc: 'High-strength lithium disilicate ceramic — the same material used in premium lab crowns — milled to micron-level accuracy using our in-house CEREC milling unit.' },
  { icon: 'CameraIcon', title: 'Digital Impressions', desc: 'A 3D intraoral scan replaces messy putty impressions entirely. The scan captures every contour of your tooth in seconds — faster, more accurate, and far more comfortable.' },
  { icon: 'SwatchIcon', title: 'Perfect Colour Match', desc: 'We shade-match your ceramic to your surrounding teeth so your restoration blends seamlessly with your natural smile. Most patients cannot tell which tooth was restored.' },
  { icon: 'ShieldCheckIcon', title: '15+ Year Durability', desc: 'CEREC restorations are clinically proven to last as long as traditional lab-made crowns with proper oral hygiene. The ceramic is resistant to staining, chipping, and wear.' },
  { icon: 'HeartIcon', title: 'Minimal Tooth Removal', desc: 'Digital design allows us to preserve more of your natural tooth structure compared to conventional crown preparation — protecting the long-term health of your tooth.' }],

  steps: [
  { label: 'Step 1', title: 'Digital 3D Scan', desc: 'We scan your tooth with our intraoral camera — capturing every contour in seconds with sub-millimetre accuracy. No impressions, no gagging, no discomfort. The scan takes less than 2 minutes.' },
  { label: 'Step 2', title: 'CAD Design', desc: 'Our CEREC software generates a 3D model of your tooth and designs your custom restoration in minutes. We refine the shape, contact points, and occlusion digitally before any milling begins.' },
  { label: 'Step 3', title: 'In-Clinic Milling', desc: 'Your crown, inlay, or veneer is milled from a solid ceramic block right here in our clinic — while you relax in the chair. The milling process takes approximately 15–20 minutes.' },
  { label: 'Step 4', title: 'Bond & Polish', desc: 'We bond your restoration using dental-grade adhesive resin, check your bite with precision articulating paper, and polish it to a flawless finish. You leave with a permanent, beautiful tooth.' }],

  faqs: [
  { q: 'How long does the entire procedure take?', a: 'Most same-day restorations are completed in 1–2 hours, from scan to final bonding. You walk in with a damaged tooth and walk out with a permanent, beautiful restoration — no second visit required.' },
  { q: 'Is CEREC ceramic as strong as traditional crowns?', a: 'Absolutely. CEREC restorations use high-strength lithium disilicate ceramic that matches the durability of traditional lab-made crowns — often lasting 15+ years with proper care. The material is resistant to staining, chipping, and everyday wear.' },
  { q: 'Will my restoration look natural?', a: 'Yes. We colour-match your ceramic to your surrounding teeth with precision, ensuring your restoration is virtually indistinguishable from your natural enamel. The ceramic has a translucency that mimics natural tooth structure.' },
  { q: 'Is the procedure painful?', a: 'The tooth is fully numbed before any work begins. Most patients are surprised by how comfortable the experience is — many describe it as no different from a routine filling. Post-procedure sensitivity, if any, typically resolves within 24–48 hours.' },
  { q: 'What types of restorations can be done in one visit?', a: 'CEREC technology can create crowns, inlays, onlays, and veneers in a single appointment. During your consultation, we will assess your tooth and recommend the most conservative restoration that achieves the best clinical outcome.' },
  { q: 'How do I care for my CEREC restoration?', a: 'Care for your CEREC restoration exactly as you would your natural teeth — brush twice daily, floss regularly, and attend routine check-ups. Avoid biting extremely hard objects (ice, hard candy) to maximise the lifespan of your restoration.' }],

  closingLine: 'Your tooth can be restored today. No waiting, no temporaries, no second visit.',
  galleryImages: [
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_139727eb0-1772196098801.png", alt: 'Modern dental clinic with CEREC milling machine and digital scanning equipment', caption: 'In-Clinic CEREC Technology' },
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1c73fc8eb-1766590062533.png", alt: 'Dentist performing a painless dental procedure on a relaxed patient', caption: 'Comfortable Single-Visit Experience' },
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_195554683-1764981454874.png", alt: 'High-quality ceramic dental crown perfectly matched to natural tooth color', caption: 'Precision Ceramic Restorations' }]

},
{
  slug: 'teledentistry',
  name: 'Teledentistry',
  tagline: 'Expert dental care, wherever you are.',
  heroSubtitle: 'Consult our dentists from home, work, or anywhere in the world. Get professional assessments, prescriptions, and treatment plans — without stepping into a clinic.',
  category: 'Digital Dental Care',
  heroImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1a9419f57-1766820409769.png",
  heroImageAlt: 'Patient having a teledentistry video consultation with a dentist on a laptop from home',
  ctaLabel: 'Start a Virtual Consultation',
  duration: '20 min', durationLabel: 'Online Session',
  accentGradient: 'from-blue-500/20 via-indigo-400/10 to-transparent',
  darkGradient: 'from-[#0d1f3c] to-[#1A3C5E]',
  stats: [
  { value: '24/7', label: 'Availability' },
  { value: '20 min', label: 'Avg. Consultation' },
  { value: '100%', label: 'Secure & Private' },
  { value: '5★', label: 'Patient Rating' }],

  intro: "Teledentistry brings our clinical expertise directly to your screen. Whether you're managing dental anxiety, seeking a second opinion, following up after treatment, or simply too busy to visit in person — our virtual consultations deliver the same quality of care and professional guidance you'd receive in the clinic, from the comfort of wherever you are.",
  introDetail: "Our teledentistry platform is built on end-to-end encrypted technology that meets HIPAA and healthcare data compliance standards. Every consultation is conducted by a fully licensed, registered dentist — not a chatbot or AI assistant. You receive a written clinical summary within 30 minutes of your session, including any prescriptions, referral letters, or follow-up recommendations. For patients with dental anxiety, teledentistry offers a gentle, pressure-free first step toward getting the care they need.",
  introImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1ceb13964-1772087755854.png",
  introImageAlt: 'Dentist conducting a professional teledentistry consultation via video call with a patient',
  highlights: [
  { icon: 'CheckCircleIcon', text: 'Licensed dentists — no AI, no chatbots, real clinical expertise' },
  { icon: 'CheckCircleIcon', text: 'HIPAA-compliant encrypted platform, zero data sharing' },
  { icon: 'CheckCircleIcon', text: 'Written clinical summary delivered within 30 minutes' },
  { icon: 'CheckCircleIcon', text: 'Same-day slots available — often within hours of booking' }],

  benefits: [
  { icon: 'HomeIcon', title: 'Consult From Anywhere', desc: "No travel, no waiting rooms. Connect with our dentists from home, the office, or while travelling — on any device with a camera and internet connection. Works on all major browsers." },
  { icon: 'ClockIcon', title: 'Same-Day Appointments', desc: 'Virtual slots are available within hours. Urgent dental concerns — pain, swelling, post-treatment complications — get addressed the same day you reach out, without the wait.' },
  { icon: 'DocumentTextIcon', title: 'Prescriptions & Referrals', desc: 'Our dentists can issue digital prescriptions for antibiotics, pain relief, and other dental medications. Referral letters and medical certificates are also available following your consultation.' },
  { icon: 'ShieldCheckIcon', title: 'Encrypted & Confidential', desc: 'All consultations are conducted over a fully encrypted, HIPAA-compliant platform. Your health data, photos, and conversation are never shared with third parties. Your privacy is absolute.' },
  { icon: 'PhotoIcon', title: 'Photo-Based Assessment', desc: 'Share clear photos of your dental concern before the call. Our dentists review them in advance, enabling a more focused, efficient consultation with specific, actionable advice from the first minute.' },
  { icon: 'ArrowPathIcon', title: 'Seamless In-Clinic Handoff', desc: "If in-person treatment is needed, we schedule your clinic visit and brief the treating dentist with your full consultation notes — so you never have to repeat yourself or start from scratch." }],

  steps: [
  { label: 'Step 1', title: 'Book Your Slot', desc: "Choose a time that suits you from our live availability calendar — same-day slots are often available. You'll receive a secure consultation link by email immediately after booking." },
  { label: 'Step 2', title: 'Share Your Concern', desc: 'Upload clear photos of your dental concern through our secure patient portal before the call. Our dentist reviews them in advance, so your consultation starts with context — not introductions.' },
  { label: 'Step 3', title: 'Video Consultation', desc: 'Connect with your dentist via our encrypted video platform. Discuss your symptoms in detail, ask every question you have, and receive a thorough professional assessment with clear next steps.' },
  { label: 'Step 4', title: 'Receive Your Plan', desc: 'Get a written clinical summary, any prescriptions (if clinically appropriate), and a clear action plan — all delivered digitally within 30 minutes of your consultation ending.' }],

  faqs: [
  { q: 'What can teledentistry actually diagnose?', a: "Our dentists can assess tooth sensitivity, gum concerns, post-treatment healing, dental anxiety, orthodontic progress, and provide second opinions. Some conditions require in-person examination — we will tell you clearly and honestly when that is the case, and arrange your clinic visit seamlessly." },
  { q: 'Can I get a prescription through teledentistry?', a: 'Yes. Following a virtual consultation, our dentists can issue digital prescriptions for antibiotics, pain relief, antiseptic mouthwash, and other dental medications where clinically appropriate. Prescriptions are sent electronically to your nominated pharmacy.' },
  { q: 'Is teledentistry covered by insurance?', a: 'Coverage varies by insurer and policy. We provide detailed consultation receipts, clinical notes, and itemised invoices that you can submit to your insurance provider for reimbursement claims. Our team can assist with documentation if needed.' },
  { q: 'What technology do I need?', a: 'Just a smartphone, tablet, or computer with a camera and internet connection. Our platform works on all major browsers — Chrome, Safari, Firefox, Edge — with no app download required. A stable internet connection and a well-lit room are all you need.' },
  { q: 'Is teledentistry suitable for children?', a: 'Yes. Teledentistry is an excellent option for children, particularly for initial assessments, orthodontic monitoring, and addressing dental anxiety. A parent or guardian should be present during the consultation for patients under 18.' },
  { q: 'How is my health data protected?', a: 'All data is stored on encrypted, HIPAA-compliant servers. We never sell, share, or use your health information for any purpose other than your direct care. You can request deletion of your data at any time.' }],

  closingLine: 'Expert dental advice is one click away. No commute, no waiting room, no stress.',
  galleryImages: [
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_12c789640-1764659114724.png", alt: 'Doctor using digital tablet for telemedicine consultation in a modern medical setting', caption: 'Digital-First Dental Care' },
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_10d3ff7de-1772074713388.png", alt: 'Patient smiling during a comfortable video call dental consultation from home', caption: 'Consult From Home' },
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_16bebe25b-1768306803802.png", alt: 'Secure encrypted teledentistry platform interface on a laptop screen', caption: 'Secure & Encrypted Platform' }]

},
{
  slug: 'teeth-whitening',
  name: 'Teeth Whitening',
  tagline: 'Luminous. Confident. Yours.',
  heroSubtitle: 'Professional teeth whitening that delivers up to 8 shades brighter in a single session — safely, comfortably, and with results that last.',
  category: 'Cosmetic Dentistry',
  heroImage: "https://img.rocket.new/generatedImages/rocket_gen_img_14f62f28e-1772699838312.png",
  heroImageAlt: 'Beautiful woman with a bright, radiant white smile after professional teeth whitening treatment',
  ctaLabel: 'Book Your Whitening Session',
  duration: '60–90 min', durationLabel: 'In-Chair Session',
  accentGradient: 'from-yellow-400/20 via-amber-300/10 to-transparent',
  darkGradient: 'from-[#1a1200] to-[#1A3C5E]',
  stats: [
  { value: '8 Shades', label: 'Brighter Results' },
  { value: '90 min', label: 'In-Chair Session' },
  { value: '2 yrs', label: 'Results Duration' },
  { value: '0%', label: 'Enamel Damage' }],

  intro: 'Over-the-counter whitening strips deliver inconsistent, slow results — and often cause sensitivity. Our professional whitening system uses clinically calibrated hydrogen peroxide gel, activated by precision LED light, to break down deep-set stains safely and evenly. The result: a dramatically brighter smile in a single 90-minute appointment, with sensitivity managed throughout.',
  introDetail: 'The science behind professional whitening is straightforward: hydrogen peroxide molecules penetrate the enamel and break apart the carbon bonds in stain molecules through oxidation. Our clinical-grade gel contains a precisely calibrated concentration — far higher than any over-the-counter product — and is activated by our LED light to accelerate the reaction. The result is even, deep whitening across all visible teeth simultaneously. We apply a protective barrier to your gums before treatment begins, and monitor sensitivity throughout every cycle.',
  introImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1b37a010d-1772698673389.png",
  introImageAlt: 'Professional teeth whitening procedure being performed with LED light activation in a dental clinic',
  highlights: [
  { icon: 'CheckCircleIcon', text: 'Clinical-grade gel — far stronger than any over-the-counter product' },
  { icon: 'CheckCircleIcon', text: 'LED light activation for even, deep whitening across all teeth' },
  { icon: 'CheckCircleIcon', text: 'Gum barrier protection applied before every treatment cycle' },
  { icon: 'CheckCircleIcon', text: 'Custom take-home trays included for long-term maintenance' }],

  benefits: [
  { icon: 'SunIcon', title: 'Up to 8 Shades Brighter', desc: 'Clinical-grade whitening gel delivers dramatic results in a single session — far beyond what any at-home product can achieve. Most patients achieve 4–8 shades brighter in one 90-minute appointment.' },
  { icon: 'ShieldCheckIcon', title: 'Enamel-Safe Formula', desc: 'Our gel is pH-balanced and enamel-safe. We monitor sensitivity throughout and can adjust gel concentration for sensitive teeth. The whitening process does not damage or weaken enamel when performed professionally.' },
  { icon: 'SparklesIcon', title: 'LED Light Activation', desc: 'Precision LED light accelerates the whitening process, ensuring even coverage across all visible teeth simultaneously. The light activates the gel molecules for faster, more uniform results than gel alone.' },
  { icon: 'HomeIcon', title: 'Take-Home Maintenance Kit', desc: 'Every in-chair treatment includes custom-fitted whitening trays moulded to your exact teeth and a professional-grade maintenance gel. Use monthly to extend your results and keep your smile bright.' },
  { icon: 'CalendarIcon', title: 'Results Last 1–2 Years', desc: 'With the included maintenance kit and simple dietary habits — limiting coffee, red wine, and tea — your brighter smile can last up to two years before a top-up session is needed.' },
  { icon: 'UserGroupIcon', title: 'Tailored to Your Shade', desc: "We assess your natural tooth shade using a clinical shade guide and target a result that looks naturally bright — not artificially white. The goal is a smile that enhances your appearance, not one that looks unnatural." }],

  steps: [
  { label: 'Step 1', title: 'Shade Assessment', desc: 'We photograph and record your current tooth shade using a clinical shade guide — your baseline for measuring results. We discuss your target shade and set realistic expectations based on your starting point and stain type.' },
  { label: 'Step 2', title: 'Gum Protection', desc: 'A light-cured protective barrier is applied to your gums and all soft tissue before any whitening gel is placed. This ensures your gums are completely protected throughout every treatment cycle.' },
  { label: 'Step 3', title: 'Gel & LED Activation', desc: 'Whitening gel is applied in 15-minute cycles, activated by our precision LED light. Most patients complete 3–4 cycles. We check in between each cycle and can apply desensitising agent if needed.' },
  { label: 'Step 4', title: 'Reveal & Take-Home Kit', desc: 'We photograph your final shade, compare results side-by-side with your before photo, and send you home with your custom-fitted maintenance trays and professional whitening gel.' }],

  faqs: [
  { q: 'How long do whitening results last?', a: 'In-chair whitening results typically last 1–2 years with the included take-home maintenance kit. Avoiding staining foods and drinks (coffee, red wine, tea) and using your maintenance trays monthly will significantly extend your results.' },
  { q: 'Will whitening cause tooth sensitivity?', a: 'Some patients experience mild, temporary sensitivity during or after treatment. We use a desensitising agent throughout the procedure and can adjust gel concentration for sensitive teeth. Sensitivity typically resolves within 24–48 hours and is not a sign of enamel damage.' },
  { q: 'Does whitening work on crowns or veneers?', a: "Whitening gel only affects natural tooth enamel — it does not change the colour of crowns, veneers, or composite bonding. If you have existing restorations, we will discuss how to achieve a consistent result during your shade assessment consultation." },
  { q: 'How white will my teeth actually get?', a: "Results vary based on your starting shade and the nature of your staining. Extrinsic stains (coffee, tea, wine) respond best. Most patients achieve 4–8 shades brighter. We will give you a realistic expectation during your shade assessment before treatment begins." },
  { q: 'Can I whiten my teeth if I have sensitive teeth?', a: 'Yes. We have a specific protocol for sensitive teeth that includes a lower-concentration gel, shorter application cycles, and desensitising treatment before and after whitening. Most patients with sensitivity complete treatment comfortably.' },
  { q: 'How soon after whitening can I eat and drink normally?', a: 'We recommend avoiding staining foods and drinks (coffee, tea, red wine, dark sauces) for 48 hours after treatment — this is when your enamel pores are most open. After 48 hours, you can return to your normal diet.' }],

  closingLine: 'A brighter smile changes how you feel in every room you walk into.',
  galleryImages: [
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_193eab5b9-1767020895787.png", alt: 'Before and after comparison showing dramatic teeth whitening results', caption: 'Dramatic Whitening Results' },
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1d1ee47fa-1772054604928.png", alt: 'Professional LED teeth whitening treatment in progress at a dental clinic', caption: 'LED-Activated Whitening' },
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1874a7162-1772074534697.png", alt: 'Happy patient with a bright white smile after professional dental whitening treatment', caption: 'Confident, Radiant Smiles' }]

},
{
  slug: 'invisalign',
  name: 'Invisalign',
  tagline: 'Straighter teeth, invisibly.',
  heroSubtitle: 'Straighten your teeth discreetly with Invisalign clear aligners. No metal brackets, no dietary restrictions, no self-consciousness — just a confident smile on your terms.',
  category: 'Orthodontics',
  heroImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1888523c5-1772103454167.png",
  heroImageAlt: 'Young woman holding Invisalign clear aligner trays with a confident smile showing straight teeth',
  ctaLabel: 'Get Your 3D Smile Preview',
  duration: '6–18 months', durationLabel: 'Treatment Duration',
  accentGradient: 'from-violet-500/20 via-purple-400/10 to-transparent',
  darkGradient: 'from-[#1a0f2e] to-[#1A3C5E]',
  stats: [
  { value: '500+', label: 'Cases Completed' },
  { value: '6 mo', label: 'Fastest Treatment' },
  { value: '22 hrs', label: 'Daily Wear' },
  { value: '3D', label: 'Smile Preview' }],

  intro: "Invisalign uses a series of custom-made, virtually invisible clear aligners to gradually move your teeth into their ideal position. Each aligner is precision-engineered using SmartTrack material — applying gentle, controlled forces to move teeth predictably and comfortably. Before treatment even begins, you'll see a 3D simulation of your final smile.",
  introDetail: "The Invisalign system works through a series of custom-fabricated aligners, each designed to move specific teeth by fractions of a millimetre. Every two weeks, you progress to the next aligner in your series — each one slightly different from the last, incrementally guiding your teeth toward their final position. SmartTrack material, exclusive to Invisalign, is engineered to apply consistent, gentle forces that move teeth more predictably than traditional aligner materials. Our certified Invisalign providers have completed hundreds of cases across all complexity levels, from simple spacing corrections to complex bite realignment.",
  introImage: "https://img.rocket.new/generatedImages/rocket_gen_img_170c4df3d-1772074598151.png",
  introImageAlt: 'Dentist showing a patient their 3D digital smile simulation on a computer screen before Invisalign treatment',
  highlights: [
  { icon: 'CheckCircleIcon', text: 'See your final smile in 3D before committing to treatment' },
  { icon: 'CheckCircleIcon', text: 'SmartTrack material — clinically proven to move teeth 50% faster' },
  { icon: 'CheckCircleIcon', text: 'Certified Invisalign providers with 500+ completed cases' },
  { icon: 'CheckCircleIcon', text: 'Refinements included at no additional cost if needed' }],

  benefits: [
  { icon: 'EyeSlashIcon', title: 'Nearly Invisible', desc: "Clear aligners are virtually undetectable. Most people won't notice you're in treatment — even up close. Ideal for professionals, adults, and anyone who values discretion during their smile transformation." },
  { icon: 'ArrowPathIcon', title: 'Fully Removable', desc: 'Remove your aligners to eat, drink, brush, and floss. No food restrictions, no special cleaning tools, no dietary compromises. Simply remove, enjoy your meal, brush, and replace.' },
  { icon: 'ComputerDesktopIcon', title: '3D Treatment Preview', desc: 'See your projected final smile before committing to treatment. Our digital simulation shows every stage of your transformation — from your current position to your final result — in precise 3D.' },
  { icon: 'ChartBarIcon', title: 'Predictable Results', desc: 'SmartTrack material applies precise, controlled forces — moving teeth predictably and comfortably to their target positions. Clinical studies show Invisalign moves teeth up to 50% faster than traditional aligners.' },
  { icon: 'UserGroupIcon', title: 'Certified Providers', desc: 'Our dentists are certified Invisalign providers with hundreds of completed cases across all complexity levels — from simple spacing to complex bite correction. You are in experienced hands.' },
  { icon: 'ShieldCheckIcon', title: 'Refinements Included', desc: 'We stand behind every Invisalign case. If refinements are needed after your initial series is complete, we include them at no additional cost — because your result matters more than the timeline.' }],

  steps: [
  { label: 'Week 1', title: 'Digital Scan & 3D Preview', desc: 'We take a full digital scan of your teeth using our intraoral scanner and generate a 3D ClinCheck simulation showing your complete smile transformation — every stage, from start to finish — before treatment begins.' },
  { label: 'Weeks 2–3', title: 'Custom Aligners Arrive', desc: 'Your precision-crafted aligner series is manufactured by Invisalign and delivered to our clinic. Each aligner is trimmed to your exact gum line for maximum comfort and minimal visibility.' },
  { label: 'Ongoing', title: 'Fortnightly Progress', desc: 'Every two weeks, you progress to the next aligner set. We monitor your progress via in-clinic visits every 6–8 weeks, or via teledentistry check-ins for patients who prefer remote monitoring.' },
  { label: 'Final', title: 'Retainer & Reveal', desc: 'Once treatment is complete, we fit your custom Vivera retainer — made from the same Invisalign material — to maintain your new smile permanently. Then we take your after photos.' }],

  faqs: [
  { q: 'How long does Invisalign treatment take?', a: "Treatment duration varies by case complexity. Mild corrections can take as little as 6 months; comprehensive cases typically take 12–18 months. We will give you a precise timeline after your digital scan and ClinCheck simulation." },
  { q: 'How many hours per day do I need to wear aligners?', a: 'For optimal results, aligners should be worn 20–22 hours per day. You remove them only to eat, drink (anything other than water), and perform oral hygiene. Consistent wear is the single biggest factor in achieving your projected result on time.' },
  { q: 'Is Invisalign painful?', a: 'Most patients experience mild pressure for 1–2 days when switching to a new aligner set — a sign the aligners are working. This is significantly less discomfort than traditional braces. Over-the-counter pain relief is rarely needed.' },
  { q: 'Can Invisalign fix severe misalignment?', a: "Invisalign can treat a wide range of cases including crowding, spacing, overbite, underbite, and crossbite. During your consultation, we will assess whether Invisalign or an alternative orthodontic approach is best for your specific situation." },
  { q: 'What happens if I lose an aligner?', a: 'Contact us immediately. We can order a replacement aligner or advise you to move to your next set depending on where you are in your treatment. We recommend keeping your previous aligner as a backup.' },
  { q: 'Do I need a retainer after Invisalign?', a: 'Yes — a retainer is essential after any orthodontic treatment to maintain your results. We provide custom Vivera retainers (made by Invisalign) as part of your treatment completion. Most patients wear retainers nightly long-term.' }],

  closingLine: 'See your new smile before you start. No commitment required.',
  galleryImages: [
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_192da47b3-1772196049554.png", alt: 'Clear Invisalign aligner trays displayed on a clean white surface showing their transparency', caption: 'Virtually Invisible Aligners' },
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1fc2dce2c-1772074599368.png", alt: 'Dentist reviewing 3D digital treatment plan for Invisalign on a computer monitor', caption: '3D Digital Treatment Planning' },
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1c019f9fc-1772376107144.png", alt: 'Patient with a beautiful straight smile after completing Invisalign orthodontic treatment', caption: 'Beautiful Straight Smiles' }]

},
{
  slug: 'dental-implants',
  name: 'Dental Implants',
  tagline: 'A permanent tooth. For life.',
  heroSubtitle: 'Replace missing teeth with titanium implants that look, feel, and function exactly like your natural teeth — the gold standard in modern tooth replacement.',
  category: 'Implant Dentistry',
  heroImage: "https://img.rocket.new/generatedImages/rocket_gen_img_113567aef-1771898380052.png",
  heroImageAlt: 'Dental implant model showing titanium post, abutment, and ceramic crown components in cross-section',
  ctaLabel: 'Book Implant Consultation',
  duration: '3–6 months', durationLabel: 'Full Treatment',
  accentGradient: 'from-teal-500/20 via-emerald-400/10 to-transparent',
  darkGradient: 'from-[#001a12] to-[#1A3C5E]',
  stats: [
  { value: '2,000+', label: 'Implants Placed' },
  { value: '98%', label: 'Success Rate' },
  { value: 'Lifetime', label: 'Post Durability' },
  { value: '3D', label: 'Guided Surgery' }],

  intro: 'A dental implant is the closest thing modern dentistry has to a natural tooth. A titanium post is surgically placed into your jawbone, where it fuses with the bone through a process called osseointegration — creating a foundation as strong as a natural tooth root. A custom ceramic crown is then attached, giving you a tooth that looks, feels, and functions exactly like the real thing.',
  introDetail: 'Osseointegration — the biological process by which titanium fuses with living bone — is what makes dental implants uniquely superior to all other tooth replacement options. Unlike dentures or bridges, an implant actually becomes part of your jaw. It stimulates the bone just like a natural tooth root, preventing the bone loss that inevitably occurs when a tooth is missing. Our implant procedures use CBCT 3D imaging and computer-guided surgery for precise, minimally invasive placement — reducing procedure time, post-operative discomfort, and healing duration compared to conventional freehand techniques.',
  introImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1f3ac1389-1772087717060.png",
  introImageAlt: 'Detailed dental implant procedure showing titanium post being placed into jawbone by an oral surgeon',
  highlights: [
  { icon: 'CheckCircleIcon', text: 'CBCT 3D imaging for precision-guided, minimally invasive placement' },
  { icon: 'CheckCircleIcon', text: 'Medical-grade titanium — biocompatible and designed to last a lifetime' },
  { icon: 'CheckCircleIcon', text: '98% clinical success rate backed by decades of research' },
  { icon: 'CheckCircleIcon', text: 'Preserves jawbone — the only replacement that prevents bone loss' }],

  benefits: [
  { icon: 'SparklesIcon', title: 'Looks & Feels Natural', desc: 'Custom ceramic crowns are colour-matched and shaped to blend seamlessly with your surrounding teeth. The implant functions exactly like a natural tooth — you eat, speak, and smile with complete confidence.' },
  { icon: 'ShieldCheckIcon', title: 'Permanent Solution', desc: "The titanium post is designed to last a lifetime. Unlike dentures or bridges, implants don't shift, slip, or require adhesives. With proper care, your implant crown typically lasts 15–25 years before replacement." },
  { icon: 'HeartIcon', title: 'Preserves Jawbone', desc: 'Implants stimulate the jawbone just like natural tooth roots — preventing the bone loss that occurs with dentures and bridges. This preserves your facial structure and prevents the sunken appearance associated with tooth loss.' },
  { icon: 'UserGroupIcon', title: 'No Impact on Adjacent Teeth', desc: "Unlike bridges, implants don't require grinding down healthy neighbouring teeth. Your natural teeth remain completely intact — protecting your long-term oral health and preserving tooth structure that can never be replaced." },
  { icon: 'ComputerDesktopIcon', title: '3D Guided Surgery', desc: 'We use CBCT 3D imaging and computer-guided surgery technology for precise, minimally invasive implant placement. The surgical guide ensures the implant is placed at the exact angle, depth, and position planned digitally.' },
  { icon: 'StarIcon', title: '98% Success Rate', desc: 'Dental implants have one of the highest success rates of any surgical procedure in dentistry — backed by decades of clinical evidence and over 2,000 implants placed at our clinic with a 98% long-term success rate.' }],

  steps: [
  { label: 'Phase 1', title: 'Consultation & 3D Scan', desc: 'Comprehensive CBCT 3D scan, bone density assessment, and personalised treatment plan. We map every millimetre of your jaw digitally before we begin — designing the implant position, angle, and depth with surgical precision.' },
  { label: 'Phase 2', title: 'Implant Placement', desc: 'The titanium post is placed under local anaesthetic using our computer-guided surgical template. The procedure is minimally invasive — most patients return to work the next day with only mild discomfort managed by over-the-counter pain relief.' },
  { label: 'Phase 3', title: 'Osseointegration', desc: 'Over 3–6 months, your jawbone fuses with the titanium post through osseointegration — creating a foundation as strong as a natural tooth root. We monitor your healing at regular intervals during this phase.' },
  { label: 'Phase 4', title: 'Crown Fitting', desc: 'Your custom ceramic crown is designed, milled, and attached to the implant. We adjust for perfect bite alignment and polish to a flawless finish. The result: a tooth that looks and functions exactly like the real thing.' }],

  faqs: [
  { q: 'How long do dental implants last?', a: 'With proper care, dental implants can last a lifetime. The titanium post is designed to be permanent. The ceramic crown typically lasts 15–25 years before requiring replacement, depending on wear and oral hygiene.' },
  { q: 'Is the implant procedure painful?', a: "The procedure is performed under local anaesthetic, so you won't feel pain during placement. Post-operative discomfort is typically mild and managed with over-the-counter pain relief. Most patients are pleasantly surprised by how comfortable the recovery is." },
  { q: 'Am I a candidate for dental implants?', a: "Most adults with good general health are candidates. Key factors include sufficient jawbone density and healthy gums. If bone loss has occurred, bone grafting may be recommended first. We will assess your suitability thoroughly during your 3D scan consultation." },
  { q: 'How do implants compare to dentures or bridges?', a: "Implants are the gold standard for tooth replacement. Unlike dentures, they don't slip or require adhesives. Unlike bridges, they don't require grinding down adjacent healthy teeth. They also preserve jawbone, which dentures and bridges cannot." },
  { q: 'How long does the full treatment take?', a: 'The full implant process typically takes 3–6 months from placement to final crown fitting. The majority of this time is the osseointegration healing phase. The surgical placement itself takes 30–60 minutes per implant.' },
  { q: 'Can I get an implant if I have been missing a tooth for years?', a: 'Yes, in most cases. However, long-term tooth loss often results in bone resorption at the site. A bone graft may be needed to rebuild sufficient bone volume for implant placement. We will assess this during your CBCT scan consultation.' }],

  closingLine: 'The most natural tooth replacement available. Designed to last a lifetime.',
  galleryImages: [
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_13cadb6d3-1772311545902.png", alt: 'Detailed cross-section model of a dental implant showing titanium post and ceramic crown', caption: 'Titanium Implant Anatomy' },
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1de760c66-1767348935480.png", alt: 'Oral surgeon performing a precise dental implant placement procedure', caption: 'Precision Implant Surgery' },
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_174857320-1764654468594.png", alt: 'Patient with a complete, natural-looking smile after dental implant restoration', caption: 'Natural-Looking Results' }]

}];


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
function ImplantAnatomy() {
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
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(4)].map((_, i) =>
        <div key={i} className="absolute rounded-full blur-3xl transition-all duration-700"
        style={{ width: `${80 + i * 30}px`, height: `${80 + i * 30}px`, top: `${parts[i].y}%`, left: `${10 + i * 15}%`, backgroundColor: parts[i].color, opacity: active === i ? 0.18 : 0.05 }} />
        )}
      </div>
      <div className="relative z-10 flex gap-8 items-center w-full max-w-sm mx-auto">
        {/* Implant diagram */}
        <div className="relative flex-shrink-0">
          <svg width="90" height="330" viewBox="0 0 90 330" fill="none">
            {/* Glow filter */}
            <defs>
              <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            {/* Crown */}
            <ellipse cx="45" cy="32" rx="34" ry="24" fill="#4ABFB5" opacity={active === 0 ? 1 : 0.55} filter={active === 0 ? 'url(#glow)' : ''} className="transition-all duration-500 cursor-pointer" onMouseEnter={() => setHovered(0)} onMouseLeave={() => setHovered(null)} />
            <ellipse cx="45" cy="25" rx="28" ry="15" fill="#6DDDD4" opacity={active === 0 ? 0.9 : 0.35} className="transition-all duration-500" />
            {/* Crown shine */}
            <ellipse cx="38" cy="20" rx="10" ry="5" fill="white" opacity={active === 0 ? 0.3 : 0.1} className="transition-all duration-500" />
            {/* Abutment */}
            <rect x="33" y="54" width="24" height="42" rx="5" fill="#1A3C5E" opacity={active === 1 ? 1 : 0.7} filter={active === 1 ? 'url(#glow)' : ''} className="transition-all duration-500 cursor-pointer" onMouseEnter={() => setHovered(1)} onMouseLeave={() => setHovered(null)} />
            <rect x="28" y="92" width="34" height="10" rx="4" fill="#2A5C8E" opacity={active === 1 ? 1 : 0.6} className="transition-all duration-500" />
            {/* Post */}
            <rect x="35" y="102" width="20" height="118" rx="7" fill="#9CA3AF" opacity={active === 2 ? 1 : 0.65} filter={active === 2 ? 'url(#glow)' : ''} className="transition-all duration-500 cursor-pointer" onMouseEnter={() => setHovered(2)} onMouseLeave={() => setHovered(null)} />
            {/* Thread lines */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
            <line key={i} x1="35" y1={112 + i * 13} x2="55" y2={112 + i * 13} stroke="#6B7280" strokeWidth="1.5" opacity={active === 2 ? 0.7 : 0.3} className="transition-all duration-500" />
            )}
            {/* Bone */}
            <path d="M8 220 Q45 210 82 220 L84 305 Q45 315 6 305 Z" fill="#92400E" opacity={active === 3 ? 0.85 : 0.45} filter={active === 3 ? 'url(#glow)' : ''} className="transition-all duration-500 cursor-pointer" onMouseEnter={() => setHovered(3)} onMouseLeave={() => setHovered(null)} />
            <path d="M8 220 Q45 210 82 220 L82 236 Q45 226 8 236 Z" fill="#B45309" opacity={active === 3 ? 0.7 : 0.4} className="transition-all duration-500" />
            {/* Gum line */}
            <path d="M2 216 Q45 206 88 216" stroke="#E879A0" strokeWidth="2.5" fill="none" opacity="0.7" strokeDasharray="5 4" />
            <text x="4" y="210" fill="#E879A0" fontSize="8" opacity="0.8">gum line</text>
          </svg>
          {/* Active indicators */}
          {parts.map((p) =>
          <div key={p.id} className="absolute right-0 w-2.5 h-2.5 rounded-full transition-all duration-500"
          style={{ top: `${p.y}%`, backgroundColor: p.color, opacity: active === p.id ? 1 : 0.3, transform: `translateX(60%) scale(${active === p.id ? 1.6 : 1})`, boxShadow: active === p.id ? `0 0 8px ${p.color}` : 'none' }} />
          )}
        </div>
        {/* Labels */}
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
          <p className="text-white/25 text-[9px] text-center mt-1">Hover or auto-cycles through components</p>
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
      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-yellow-400/8 blur-3xl pointer-events-none" />
      <div className="flex items-center gap-2 mb-5">
        <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
        <span className="text-white/70 text-xs font-bold uppercase tracking-widest">Interactive Shade Visualiser</span>
      </div>
      {/* Tooth visual */}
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
      {/* Tooth alignment visual */}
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
      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between text-[10px] text-white/40 mb-1.5">
          <span>Treatment Progress</span>
          <span className="text-accent font-bold">{Math.round(progress)}%</span>
        </div>
        <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-violet-500 via-purple-400 to-accent rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>
      {/* Stage indicators */}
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
   INTERACTIVE: TELEDENTISTRY PLATFORM (Teledentistry)
   — Replaces VideoCallUI —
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
      {/* Ambient glows */}
      <div className="absolute top-0 right-0 w-56 h-56 rounded-full bg-blue-500/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-accent/8 blur-3xl pointer-events-none" />

      {/* Header */}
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

      {/* Feature tabs */}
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

      {/* Active feature detail */}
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
        {/* Upload progress for photo feature */}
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

      {/* Consultation timeline */}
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
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl transition-all duration-700"
        style={{ backgroundColor: current.color, opacity: 0.08 }} />
      </div>
      <div className="flex items-center gap-2 mb-5">
        <div className="w-2 h-2 rounded-full animate-pulse transition-colors duration-500" style={{ backgroundColor: current.color }} />
        <span className="text-white/70 text-xs font-bold uppercase tracking-widest">CEREC Process Live</span>
      </div>
      {/* Tooth SVG animation */}
      <div className="flex justify-center mb-6">
        <svg width="130" height="150" viewBox="0 0 130 150" fill="none">
          <defs>
            <filter id="crownGlow"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          {/* Tooth shape */}
          <path d="M22 44 Q22 10 65 10 Q108 10 108 44 L103 108 Q98 138 82 138 Q70 138 65 122 Q60 138 48 138 Q32 138 27 108 Z"
          fill={stage === 0 ? '#374151' : stage === 4 ? '#4ABFB5' : '#1e3a5f'}
          stroke={current.color} strokeWidth="2.5"
          filter={stage === 4 ? 'url(#crownGlow)' : ''}
          className="transition-all duration-700" />
          {/* Crack for damaged */}
          {stage === 0 && <path d="M60 22 L54 65 L63 85 L56 118" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />}
          {/* Scan lines */}
          {stage === 1 && [...Array(6)].map((_, i) =>
          <line key={i} x1="22" y1={44 + i * 16} x2="108" y2={44 + i * 16} stroke="#3b82f6" strokeWidth="1.5" opacity="0.7" strokeDasharray="5 4" />
          )}
          {/* Design grid */}
          {stage === 2 &&
          <>
              <path d="M22 44 Q22 10 65 10 Q108 10 108 44 L103 108 Q98 138 82 138 Q70 138 65 122 Q60 138 48 138 Q32 138 27 108 Z" fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.9" />
              {[...Array(5)].map((_, i) => <line key={i} x1="27" y1={54 + i * 18} x2="103" y2={54 + i * 18} stroke="#8b5cf6" strokeWidth="0.8" opacity="0.5" />)}
              {[...Array(4)].map((_, i) => <line key={i} x1={40 + i * 18} y1="20" x2={40 + i * 18} y2="130" stroke="#8b5cf6" strokeWidth="0.8" opacity="0.3" />)}
            </>
          }
          {/* Milling sparks */}
          {stage === 3 && [...Array(8)].map((_, i) =>
          <circle key={i} cx={35 + i * 9} cy={55 + i % 3 * 22} r="2.5" fill="#f59e0b" opacity="0.9" />
          )}
          {/* Perfect crown highlight */}
          {stage === 4 &&
          <>
              <path d="M32 38 Q65 16 98 38" stroke="#6DDDD4" strokeWidth="3" fill="none" opacity="0.8" />
              <ellipse cx="65" cy="75" rx="12" ry="8" fill="#4ABFB5" opacity="0.25" />
              <ellipse cx="52" cy="30" rx="8" ry="4" fill="white" opacity="0.2" />
            </>
          }
        </svg>
      </div>
      {/* Stage info */}
      <div className="text-center mb-5">
        <h4 className="text-white font-bold text-base mb-1.5 transition-all duration-300">{current.label}</h4>
        <p className="text-white/50 text-xs leading-relaxed">{current.desc}</p>
      </div>
      {/* Progress dots */}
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
function ServiceInteractive({ slug }: {slug: string;}) {
  switch (slug) {
    case 'dental-implants':return <ImplantAnatomy />;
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
  const service = servicesData.find((s) => s.slug === slug);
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
    if (!service) return;
    const interval = setInterval(() => setActiveStep((p) => (p + 1) % service.steps.length), 3200);
    return () => clearInterval(interval);
  }, [service]);

  useEffect(() => {
    const handler = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  if (!service) return notFound();

  const otherServices = servicesData.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <Header />
      <main className="bg-background overflow-hidden">

        {/* ══════════════════════════════════════
               HERO — Full-screen with parallax blobs
            ══════════════════════════════════════ */}
        <section className="relative min-h-screen flex items-center pt-28 pb-16 px-4 overflow-hidden">
          {/* Animated background blobs */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-accent/8 blur-[180px] blob-1"
            style={{ transform: `translate(${mousePos.x * 0.01}px, ${mousePos.y * 0.01}px)` }} />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[140px] blob-3"
            style={{ transform: `translate(${-mousePos.x * 0.008}px, ${-mousePos.y * 0.008}px)` }} />
            <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-accent/4 blur-[100px] blob-2" />
          </div>

          {/* Floating particles */}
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
                    {language === 'it' ? 'Chiama' : 'Call Us'}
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
                {/* Floating stat cards */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl shadow-primary/12 border border-border px-5 py-4 hover:scale-105 transition-transform duration-300">
                  <p className="text-2xl font-bold text-primary">{service.stats[0].value}</p>
                  <p className="text-xs text-muted-foreground font-medium">{service.stats[0].label}</p>
                </div>
                <div className="absolute -top-6 -right-6 bg-accent text-white rounded-2xl shadow-xl shadow-accent/30 px-5 py-4 hover:scale-105 transition-transform duration-300">
                  <p className="text-2xl font-bold">{service.stats[1].value}</p>
                  <p className="text-xs font-medium opacity-80">{service.stats[1].label}</p>
                </div>
                {/* Decorative ring */}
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
              {/* Image + interactive widget stacked */}
              <div className="anim-scroll opacity-0 space-y-6">
                <div className="relative rounded-[2rem] overflow-hidden shadow-xl shadow-primary/10 aspect-[16/10]">
                  <AppImage src={service.introImage} alt={service.introImageAlt} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                </div>
                {/* Service-specific interactive widget */}
                <ServiceInteractive slug={slug} />
              </div>

              {/* Text content */}
              <div className="anim-scroll opacity-0">
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">About This Treatment</span>
                <h2 className="font-bold tracking-tighter text-primary mb-5 leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
                  {language === 'it' ? 'Cos\'è' : 'What is'} <span className="font-serif italic text-accent">{service.name}?</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base mb-5">{service.intro}</p>
                <p className="text-muted-foreground leading-relaxed text-sm mb-8 opacity-80">{service.introDetail}</p>

                {/* Highlights checklist */}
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

                {/* Mini stats grid */}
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
               BENEFITS — Asymmetric Bento Grid
            ══════════════════════════════════════ */}
        <section className="py-28 px-4 bg-background relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-primary/3 blur-[140px] pointer-events-none" />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16 anim-scroll opacity-0">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3 block">Why Choose This</span>
              <h2 className="font-bold tracking-tighter text-primary" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                The <span className="font-serif italic text-accent">{service.name}</span> {language === 'it' ? 'vantaggio.' : 'advantage.'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Hero benefit — spans 2 cols */}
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
                  Primary Benefit
                </div>
              </div>

              {/* Tall card — spans 2 rows */}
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

              {/* Regular benefit cards */}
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
               PROCESS — Interactive Step Selector
            ══════════════════════════════════════ */}
        <section className="py-28 px-4 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-accent/8 blur-[140px] blob-1" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-white/3 blur-[120px] blob-3" />
          </div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16 anim-scroll opacity-0">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3 block">How It Works</span>
              <h2 className="font-bold tracking-tighter text-white" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                {language === 'it' ? 'Il tuo percorso,' : 'Your journey,'} <span className="font-serif italic text-accent">{language === 'it' ? 'passo dopo passo.' : 'step by step.'}</span>
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Step buttons */}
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

              {/* Active step detail */}
              <div className="bg-white/6 border border-white/12 rounded-3xl p-10 backdrop-blur-sm">
                <div className="w-16 h-16 rounded-2xl bg-accent/25 flex items-center justify-center mb-7">
                  <span className="text-2xl font-bold text-accent">{String(activeStep + 1).padStart(2, '0')}</span>
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3">{service.steps[activeStep].label}</p>
                <h3 className="text-2xl font-bold text-white mb-5">{service.steps[activeStep].title}</h3>
                <p className="text-white/60 leading-relaxed text-base">{service.steps[activeStep].desc}</p>
                {/* Progress dots */}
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
               GALLERY — Hover reveal
            ══════════════════════════════════════ */}
        <section className="py-28 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14 anim-scroll opacity-0">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3 block">Gallery</span>
              <h2 className="font-bold tracking-tighter text-primary" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
                {language === 'it' ? 'Guarda in' : 'See it in'} <span className="font-serif italic text-accent">{language === 'it' ? 'azione.' : 'action.'}</span>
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
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3 block">Common Questions</span>
              <h2 className="font-bold tracking-tighter text-primary" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)' }}>
                {service.name}, <span className="font-serif italic text-accent">{language === 'it' ? 'spiegato.' : 'explained.'}</span>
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
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3 block">Explore More</span>
              <h2 className="font-bold tracking-tighter text-primary" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)' }}>
                {language === 'it' ? 'Altri' : 'Other'} <span className="font-serif italic text-accent">{language === 'it' ? 'servizi.' : 'services.'}</span>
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
                    {language === 'it' ? 'Scopri di Più' : 'Learn More'}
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
              <span className="text-xs font-bold uppercase tracking-widest text-accent">{language === 'it' ? 'Pronto per Iniziare?' : 'Ready to Begin?'}</span>
            </div>
            <h2 className="font-bold tracking-tighter text-white mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
              {service.closingLine.split('.')[0]}.
              <span className="block font-serif italic text-accent mt-2">
                {service.closingLine.split('.').slice(1).join('.').trim()}
              </span>
            </h2>
            <p className="text-white/60 text-base mb-11 leading-relaxed max-w-xl mx-auto">
              {language === 'it' ? 'Prenota una consulenza con i nostri specialisti e fai il primo passo verso il sorriso che meriti.' : 'Book a consultation with our specialists and take the first step towards the smile you deserve.'}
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
                {language === 'it' ? 'Chiama Ora' : 'Call Now'}
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>);

}