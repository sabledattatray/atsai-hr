import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'ATS AI — One Platform. Every Talent Journey.';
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
          padding: '64px',
          background: 'linear-gradient(135deg, #070D1E 0%, #0B132B 55%, #1D4ED8 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: '#2563EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              fontWeight: 900,
            }}
          >
            A
          </div>
          <div style={{ display: 'flex', fontSize: '36px', fontWeight: 900, letterSpacing: '-1px' }}>
            ATS AI
          </div>
          <div
            style={{
              marginLeft: '12px',
              padding: '6px 14px',
              borderRadius: '999px',
              background: 'rgba(96, 165, 250, 0.18)',
              border: '1px solid rgba(96, 165, 250, 0.4)',
              fontSize: '18px',
              color: '#93C5FD',
            }}
          >
            atsai.pro
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '960px' }}>
          <div style={{ fontSize: '64px', fontWeight: 900, lineHeight: 1.08 }}>
            Your Entire Workforce. One Intelligent Platform.
          </div>
          <div style={{ fontSize: '26px', color: '#CBD5E1', lineHeight: 1.4 }}>
            AI-Powered ATS · 6-Stage Onboarding Radar · Automated Payroll · Field Operations · 360° Performance
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', color: '#94A3B8' }}>
          <span>ATS AI Technologies Inc.</span>
          <span>contact@atsai.pro · +91 8010803756</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
