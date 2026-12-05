import { ImageResponse } from 'next/og';

export const alt = 'WishMaker creates personalized birthday surprises with messages, photos, music and QR sharing.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '66px 76px',
          color: '#fff',
          background: 'linear-gradient(135deg, #09090b 0%, #18101a 58%, #4c1235 100%)',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, letterSpacing: '0.14em', color: '#f9a8d4' }}>
          WISHMAKER
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', fontSize: 62, fontWeight: 800, lineHeight: 1.1 }}>
            Make their birthday
          </div>
          <div style={{ display: 'flex', fontSize: 62, fontWeight: 800, lineHeight: 1.1, color: '#f472b6' }}>
            feel unforgettable.
          </div>
          <div style={{ display: 'flex', marginTop: 18, fontSize: 27, color: '#d4d4d8' }}>
            Personal messages · Photos · Music · QR sharing
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', fontSize: 24, color: '#f4f4f5' }}>
            A personal digital gift, ready to share
          </div>
          <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, color: '#f9a8d4' }}>
            From ₹49 / year
          </div>
        </div>
      </div>
    ),
    size
  );
}
