'use client'

import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = /* glsl */`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = /* glsl */`
  uniform float uTime;
  varying vec2 vUv;

  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    // Base dark slate
    vec3 col = vec3(0.047, 0.067, 0.086);

    // Teal orb — drifts slowly from top-right
    vec2 tealPos = vec2(
      0.78 + sin(uTime * 0.12) * 0.035,
      0.92 + cos(uTime * 0.08) * 0.035
    );
    float teal = 1.0 - smoothstep(0.0, 0.48, distance(vUv, tealPos));
    teal = pow(teal, 3.0);
    col += vec3(0.180, 0.902, 0.773) * teal * 0.07;

    // Gold orb — drifts slowly from bottom-left
    vec2 goldPos = vec2(
      0.08 + cos(uTime * 0.09) * 0.028,
      0.04 + sin(uTime * 0.11) * 0.028
    );
    float gold = 1.0 - smoothstep(0.0, 0.36, distance(vUv, goldPos));
    gold = pow(gold, 3.0);
    col += vec3(0.894, 0.710, 0.235) * gold * 0.05;

    // Subtle grain contribution
    float n = noise(vUv * 180.0 + uTime * 0.1) * 0.005;
    col += vec3(n);

    gl_FragColor = vec4(col, 1.0);
  }
`

function AtmospherePlane() {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const viewport = useThree(state => state.viewport)

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.elapsedTime
    }
  })

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{ uTime: { value: 0 } }}
      />
    </mesh>
  )
}

export default function HeroCanvas() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: false, powerPreference: 'low-power' }}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      <AtmospherePlane />
    </Canvas>
  )
}
