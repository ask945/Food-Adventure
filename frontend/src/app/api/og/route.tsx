import { ImageResponse } from 'next/og';

export const runtime = 'edge';

const containerStyle = {
  height: '100%',
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#f8fafc',
  fontFamily:'poppins, sans-serif',
} as const;

const textStyle = {
  fontSize: '60px',
  fontWeight: 'bold',
  color: '#1f2937',
  textAlign: 'center',
} as const;

export async function GET() {
  try {
    return new ImageResponse(
      (
        <div style={containerStyle}>
          <div style={textStyle}>
            Take the Food Adventure Quiz!
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        headers: {
          'Content-Type': 'image/png',
          'Cache-Control': 'public, max-age=3600, immutable',
        },
      }
    );
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.log(e.message);
    } else {
      console.log('Unknown error occurred');
    }
    return new Response('Failed to generate the image', { status: 500 });
  }
}
