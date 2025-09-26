// app/share/page.tsx
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getAdventurerMessage } from '@/lib/utils';

interface SharePageProps {
  searchParams: {
    score?: string;
    message?: string;
    token?: string;
  };
}

export async function generateMetadata({ searchParams }: SharePageProps): Promise<Metadata> {
  const score = searchParams.score ? parseInt(searchParams.score, 10) : 0;
  const message = searchParams.message || getAdventurerMessage(score);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  return {
    title: `Food Adventurer Score: ${score}/80 🍴`,
    description: `I scored ${score} out of 80 on the Food Adventure Quiz! ${message}`,
    openGraph: {
      title: `Food Adventurer Score: ${score}/80 🍴`,
      description: `I scored ${score} out of 80 on the Food Adventure Quiz! ${message}`,
      url: baseUrl,
      siteName: 'Food Adventure Quiz',
      images: [
        {
          url: `${baseUrl}/api/og?score=${score}&message=${encodeURIComponent(message)}`,
          width: 1200,
          height: 630,
          alt: `Food Adventurer Score: ${score}/80`,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `Food Adventurer Score: ${score}/80 🍴`,
      description: `I scored ${score} out of 80 on the Food Adventure Quiz! ${message}`,
      images: [
        `${baseUrl}/api/og?score=${score}&message=${encodeURIComponent(message)}`,
      ],
      creator: '@yourhandle', // Replace with your Twitter handle
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function SharePage({ searchParams }: SharePageProps) {
  const score = searchParams.score ? parseInt(searchParams.score, 10) : null;
  const token = searchParams.token;

  // Redirect to the main result page if token is valid
  if (score !== null && token) {
    redirect(`/result?token=${token}`);
  }

  // Redirect to home if score or token is missing
  if (!score || !token) {
    redirect('/');
  }

  // Optional: fallback UI (won’t actually render due to redirects)
  return null;
}
