// app/api/og/route.tsx
import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const score = searchParams.get('score') || '0';
    const message = searchParams.get('message') || 'Complete the Food Adventure Quiz!';

    const scoreNum = parseInt(score, 10);
    const maxScore = 80;
    
    // Calculate progress percentage for visual representation
    const progressPercentage = (scoreNum / maxScore) * 100;
    
    // Determine background gradient based on score
    const getGradientColors = (score: number) => {
      if (score >= 8) return { from: '#10B981', to: '#059669' }; // Green
      if (score >= 6) return { from: '#F59E0B', to: '#D97706' }; // Orange  
      if (score >= 4) return { from: '#EF4444', to: '#DC2626' }; // Red
      return { from: '#6B7280', to: '#4B5563' }; // Gray
    };

    const colors = getGradientColors(scoreNum);

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f8fafc',
            backgroundImage: `linear-gradient(135deg, ${colors.from}20 0%, ${colors.to}20 100%)`,
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '40px',
            }}
          >
            <h1
              style={{
                fontSize: '48px',
                fontWeight: 'bold',
                color: '#1f2937',
                margin: 0,
              }}
            >
              Food Adventurer Score 🍴
            </h1>
          </div>

          {/* Score Circle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '40px',
            }}
          >
            {/* Outer Circle */}
            <div
              style={{
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: `conic-gradient(${colors.from} 0%, ${colors.to} ${progressPercentage}%, #e5e7eb ${progressPercentage}%, #e5e7eb 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              {/* Inner Circle */}
              <div
                style={{
                  width: '160px',
                  height: '160px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '48px',
                    fontWeight: 'bold',
                    color: colors.from,
                    margin: 0,
                    lineHeight: 1,
                  }}
                >
                  {score}
                </div>
                <div
                  style={{
                    fontSize: '20px',
                    color: '#6b7280',
                    margin: 0,
                  }}
                >
                  out of {maxScore}
                </div>
              </div>
            </div>
          </div>

          {/* Message */}
          <div
            style={{
              display: 'flex',
              textAlign: 'center',
              maxWidth: '800px',
              marginBottom: '40px',
            }}
          >
            <p
              style={{
                fontSize: '24px',
                color: '#374151',
                margin: 0,
                lineHeight: 1.4,
                fontWeight: 500,
              }}
            >
              {message}
            </p>
          </div>

          {/* Call to Action */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '16px 32px',
              backgroundColor: colors.from,
              borderRadius: '12px',
              color: 'white',
              fontSize: '20px',
              fontWeight: 'bold',
            }}
          >
            Take the Food Adventure Quiz!
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        headers: {
          "Content-Type": "image/png", // 👈 important for crawlers
          "Cache-Control": "public, max-age=3600, immutable",
        },
      }
    );
  } catch (e: unknown) {
  if (e instanceof Error) {
    console.log(e.message);
  } else {
    console.log("Unknown error occurred");
  }

  return new Response("Failed to generate the image", { status: 500 });
}
}