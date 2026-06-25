'use client'

import dynamic from 'next/dynamic'

const LightPillar = dynamic(() => import('./LightPillar'), { ssr: false })

export default function LightPillarBg() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        background: '#0D0A1A',
      }}
    >
      <LightPillar
        topColor="#B388FF"
        bottomColor="#7C8CFF"
        intensity={0.7}
        rotationSpeed={0.2}
        glowAmount={0.0035}
        pillarWidth={4.0}
        pillarHeight={0.35}
        noiseIntensity={0.25}
        pillarRotation={15}
        mixBlendMode="screen"
        quality="high"
      />
    </div>
  )
}
