import SlugClient from './SlugClient';

export default async function Slug({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <SlugClient slug={slug} />;
}
