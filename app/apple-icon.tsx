import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

// Usa solo rectángulos, sin texto ni fuentes — evita el error de font loading
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '180px',
          height: '180px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0a0a0f',
          borderRadius: '40px',
          position: 'relative',
        }}
      >
        {/* Letra E */}
        <div style={{ position: 'absolute', left: '38px', top: '44px', width: '40px', height: '12px', backgroundColor: '#e8a030', display: 'flex' }} />
        <div style={{ position: 'absolute', left: '38px', top: '44px', width: '12px', height: '92px', backgroundColor: '#e8a030', display: 'flex' }} />
        <div style={{ position: 'absolute', left: '38px', top: '84px', width: '30px', height: '12px', backgroundColor: '#e8a030', display: 'flex' }} />
        <div style={{ position: 'absolute', left: '38px', top: '124px', width: '40px', height: '12px', backgroundColor: '#e8a030', display: 'flex' }} />
        {/* Letra P */}
        <div style={{ position: 'absolute', left: '96px', top: '44px', width: '12px', height: '92px', backgroundColor: '#e8a030', display: 'flex' }} />
        <div style={{ position: 'absolute', left: '96px', top: '44px', width: '36px', height: '12px', backgroundColor: '#e8a030', display: 'flex' }} />
        <div style={{ position: 'absolute', left: '96px', top: '84px', width: '36px', height: '12px', backgroundColor: '#e8a030', display: 'flex' }} />
        <div style={{ position: 'absolute', left: '132px', top: '44px', width: '12px', height: '52px', backgroundColor: '#e8a030', display: 'flex' }} />
      </div>
    ),
    { ...size }
  )
}
