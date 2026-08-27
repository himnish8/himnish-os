import { ImageResponse } from 'next/og';

export const alt = 'Himnish Wali — Software Engineer · Systems Builder';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#030508',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 80px',
          fontFamily: 'sans-serif',
          border: '2px solid rgba(34, 211, 238, 0.25)',
        }}
      >
        {/* Top Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: '#080b11',
                border: '1px solid #22d3ee',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#22d3ee',
                fontSize: 20,
                fontWeight: 'bold',
                fontFamily: 'monospace',
              }}
            >
              &gt;_
            </div>
            <span style={{ color: '#22d3ee', fontSize: 20, fontFamily: 'monospace', fontWeight: 'bold', letterSpacing: '0.1em' }}>
              HIMNISH.OS
            </span>
          </div>

          <div
            style={{
              padding: '6px 16px',
              borderRadius: '9999px',
              background: 'rgba(34, 211, 238, 0.1)',
              border: '1px solid rgba(34, 211, 238, 0.3)',
              color: '#67e8f9',
              fontSize: 14,
              fontFamily: 'monospace',
              fontWeight: 600,
            }}
          >
            PORTFOLIO &amp; WORKSTATION
          </div>
        </div>

        {/* Center Main Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ color: '#f8fafc', fontSize: 56, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            Himnish Wali
          </div>
          <div style={{ color: '#22d3ee', fontSize: 28, fontFamily: 'monospace', fontWeight: 600 }}>
            Software Engineer · Systems Builder
          </div>
          <div style={{ color: '#94a3b8', fontSize: 22, maxWidth: 900, lineHeight: 1.4 }}>
            I build systems for difficult real-world problems. Enterprise platforms, FinTech infrastructure, edge AI, and connected hardware.
          </div>
        </div>

        {/* Bottom Feature Badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '8px 16px', borderRadius: 10, background: '#080b11', border: '1px solid #1e293b', color: '#cbd5e1', fontSize: 16, fontFamily: 'monospace' }}>
            01. ProctorSync
          </div>
          <div style={{ padding: '8px 16px', borderRadius: 10, background: '#080b11', border: '1px solid #1e293b', color: '#cbd5e1', fontSize: 16, fontFamily: 'monospace' }}>
            02. WealthWise
          </div>
          <div style={{ padding: '8px 16px', borderRadius: 10, background: '#080b11', border: '1px solid #1e293b', color: '#cbd5e1', fontSize: 16, fontFamily: 'monospace' }}>
            03. Smart IoT Dustbin
          </div>
          <div style={{ padding: '8px 16px', borderRadius: 10, background: '#080b11', border: '1px solid #1e293b', color: '#cbd5e1', fontSize: 16, fontFamily: 'monospace' }}>
            04. TrackMyWallet
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
