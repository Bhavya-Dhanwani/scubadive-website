import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { guides } from '@/features/guides/content';
import { GuidePage } from '@/features/guides/ui/jsx/GuidePage';
import { pageMeta } from '@/shared/seo';

interface Props {
  params: Promise<{ guide: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ guide: slug }));

const find = async ({ params }: Props) => {
  const { guide } = await params;
  return guides.find(({ slug }) => slug === guide) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, title, description, social } = await find(props);
  return pageMeta(`/${slug}/`, title, description, social, 'article');
}

export default async function Page(props: Props) {
  return <GuidePage guide={await find(props)} />;
}
