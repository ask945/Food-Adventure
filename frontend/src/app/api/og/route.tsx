import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';
import { getAdventurerMessage } from '../../../lib/utils';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const scoreParam = searchParams.get('score');
  const score = scoreParam ? parseInt(scoreParam, 10) : 0;
  const message = getAdventurerMessage(score);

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
          backgroundColor: '#e0f7fa',
          fontFamily: '"Inter", sans-serif',
          padding: '40px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            padding: '40px 60px',
            border: '2px solid #00796b',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
          }}
        >
          <h2
            style={{
              fontSize: '32px',
              color: '#004d40',
              margin: '0 0 10px 0',
            }}
          >
            My Food Adventure Score
          </h2>
          <p
            style={{
              fontSize: '48px',
              fontWeight: 'bold',
              color: '#00796b',
              margin: '0 0 20px 0',
            }}
          >
            I scored {score} out of 80
          </p>
          <p
            style={{
              fontSize: '28px',
              color: '#37474f',
              maxWidth: '500px',
            }}
          >
            {message}
          </p>
        </div>
      </div>
    ),
    {
      width: 800,
      height: 400,
    }
  );
}