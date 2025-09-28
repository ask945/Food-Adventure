// app/share/page.tsx
import Link from "next/link";
import { getAdventurerMessage } from "@/lib/utils";
import { Metadata } from "next";

interface SharePageProps {
  searchParams: {
    score?: string;
    message?: string;
    token?: string;
  };
}

// ✅ Metadata (OG + Twitter Card)
export async function generateMetadata(
  { searchParams }: SharePageProps
): Promise<Metadata> {
  const score = searchParams.score ? parseInt(searchParams.score, 10) : 0;
  const message = searchParams.message || getAdventurerMessage(score);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  // full unique share URL
  const shareUrl = `${baseUrl}/share?score=${score}&message=${encodeURIComponent(
    message
  )}&token=${searchParams.token || ""}`;

  return {
    title: `Food Adventurer Score: ${score}/80 🍴`,
    description: `I scored ${score} out of 80 on the Food Adventure Quiz! ${message}`,
    openGraph: {
      title: `Food Adventurer Score: ${score}/80 🍴`,
      description: `I scored ${score} out of 80 on the Food Adventure Quiz! ${message}`,
      url: shareUrl,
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


// ✅ Share Preview Page
export default function SharePage({ searchParams }: SharePageProps) {
  const score = searchParams.score ? parseInt(searchParams.score, 10) : null;
  const token = searchParams.token;
  const message = searchParams.message || getAdventurerMessage(score || 0);

  if (!score || !token) {
    return (
      <div className="share-preview">
        <h1>Invalid Share Link</h1>
        <Link href="/">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="share-preview" style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Food Adventurer Score 🍴</h1>
      <p>
        You scored <strong>{score}</strong> out of 80!
      </p>
      <p>{message}</p>

      <Link href={`/result?token=${token}`}>
        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "#4f46e5",
            color: "white",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          See Full Results
        </button>
      </Link>
    </div>
  );
}
