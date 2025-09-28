
import { getAdventurerMessage } from "@/lib/utils";
import { Metadata } from "next";
import ShareRedirect from "./ShareRedirect";

interface SharePageProps {
  searchParams: {
    score?: string;
    message?: string;
    token?: string;
  };
}

export async function generateMetadata(
  { searchParams }: SharePageProps
): Promise<Metadata> {
  const score = searchParams.score ? parseInt(searchParams.score, 10) : 0;
  const message = searchParams.message || getAdventurerMessage(score);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  return {
    title: `I scored ${score} in Food Adventurer Quiz🍴`,
    description: `I scored ${score} out of 80 on the Food Adventure Quiz! ${message}`,
    openGraph: {
      title: `I scored ${score} in Food Adventurer Quiz🍴`,
      description: `I scored ${score} out of 80 on the Food Adventure Quiz! ${message}`,
      url: baseUrl,
      siteName: "Food Adventure Quiz",
      images: [
        {
          url: `${baseUrl}/api/og?score=${score}&message=${encodeURIComponent(
            message
          )}`,
          width: 1200,
          height: 630,
          alt: `Food Adventurer Score: ${score}/80`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `Food Adventurer Score: ${score}/80 🍴`,
      description: `I scored ${score} out of 80 on the Food Adventure Quiz! ${message}`,
      images: [
        `${baseUrl}/api/og?score=${score}&message=${encodeURIComponent(message)}`,
      ],
      creator: "@yourhandle",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function SharePage() {
  return <ShareRedirect/>;
}
