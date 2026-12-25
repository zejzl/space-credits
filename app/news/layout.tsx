import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'News & Updates',
  description: 'Latest news, announcements, partnerships, and development updates from Space Credits.',
  alternates: { canonical: '/news' },
};

export default function NewsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
