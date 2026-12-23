import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { NewsView } from '@/components/news-view';
import { getNews } from '@/lib/feeds';
import { getSector } from '@/lib/sectors';

type Props = { params: Promise<{ sector: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const sector = getSector((await params).sector);
  return sector ? { title: sector.name, description: sector.description } : {};
}

export default async function Page({ params }: Props) {
  const sector = getSector((await params).sector);
  if (!sector) notFound();
  await connection();
  return (
    <NewsView
      title={sector.name}
      description={sector.description}
      news={await getNews([sector])}
      limit={31}
      sector={sector.slug}
    />
  );
}
