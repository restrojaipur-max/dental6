import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import AboutUsClient from './AboutUsClient';

const validSlugs = ['our-story', 'our-technology'];

export async function generateStaticParams() {
  return validSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const titles: Record<string, string> = {
    'our-story': 'Our Story — SmileDental Singapore',
    'our-technology': 'Our Technology — SmileDental Singapore',
  };
  const descriptions: Record<string, string> = {
    'our-story': 'Discover the story behind SmileDental — 15 years of transforming smiles in Singapore with compassionate, world-class dental care.',
    'our-technology': 'Explore the cutting-edge technology at SmileDental — from CEREC same-day restorations to 3D CBCT imaging and digital impressions.',
  };
  if (!validSlugs.includes(slug)) return { title: 'Not Found' };
  return {
    title: titles[slug],
    description: descriptions[slug],
    alternates: { canonical: `/about-us/${slug}` },
  };
}

export default async function AboutUsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!validSlugs.includes(slug)) notFound();
  return <AboutUsClient slug={slug} />;
}
