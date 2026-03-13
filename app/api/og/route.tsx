import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0a0a0f',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Línea superior decorativa */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '40px', height: '2px', backgroundColor: '#e8a030' }} />
          <span style={{ color: '#6060a0', fontSize: '18px', letterSpacing: '0.2em' }}>
            PORTFOLIO
          </span>
        </div>

        {/* Contenido central */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ fontSize: '72px', fontWeight: 800, color: '#f0f0fc', lineHeight: 1.1 }}>
            Elías Pérez
          </div>
          <div style={{ fontSize: '32px', fontWeight: 400, color: '#e8a030' }}>
            Full-Stack Developer & System Design
          </div>
          <div style={{ fontSize: '22px', color: '#6060a0', maxWidth: '700px', lineHeight: 1.5 }}>
            React · Next.js · TypeScript · Node.js · Arquitectura de sistemas
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <span style={{ color: '#2a2a48', fontSize: '20px', letterSpacing: '0.1em' }}>
            eliasperez.com.ar
          </span>
          {/* Punto decorativo amber */}
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#e8a030' }} />
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
