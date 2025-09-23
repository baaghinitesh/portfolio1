import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

import type { ParticleConfig } from '../../types';

interface ParticlesProps {
  config: ParticleConfig;
}

const Particles: React.FC<ParticlesProps> = ({ config }) => {
  const ref = useRef<THREE.Points>(null);
  // const { theme } = useTheme(); // Removed unused theme variable

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(config.count * 3);
    const colors = new Float32Array(config.count * 3);
    
    const color = new THREE.Color(config.color);
    
    for (let i = 0; i < config.count; i++) {
      // Position
      positions[i * 3] = (Math.random() - 0.5) * 20; // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20; // z
      
      // Color variation
      const variation = 0.3;
      colors[i * 3] = color.r + (Math.random() - 0.5) * variation; // r
      colors[i * 3 + 1] = color.g + (Math.random() - 0.5) * variation; // g
      colors[i * 3 + 2] = color.b + (Math.random() - 0.5) * variation; // b
    }
    
    return [positions, colors];
  }, [config]);

  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.getElapsedTime();
      
      // Rotate the entire particle system
      ref.current.rotation.x = time * config.speed * 0.1;
      ref.current.rotation.y = time * config.speed * 0.15;
      
      // Animate individual particles
      const positions = ref.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < config.count; i++) {
        const i3 = i * 3;
        
        // Create floating motion
        positions[i3 + 1] += Math.sin(time * config.speed + positions[i3]) * 0.001;
        
        // Reset particles that drift too far
        if (positions[i3 + 1] > 10) positions[i3 + 1] = -10;
        if (positions[i3 + 1] < -10) positions[i3 + 1] = 10;
      }
      
      ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={config.size}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={config.opacity}
        blending={THREE.AdditiveBlending}
      />
      <bufferAttribute
        attach="attributes-color"
        args={[colors, 3]}
      />
    </Points>
  );
};

interface ParticleSystemProps {
  config: ParticleConfig;
  className?: string;
}

const ParticleSystem: React.FC<ParticleSystemProps> = ({ config, className = '' }) => {
  return (
    <div className={`particles-container ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Particles config={config} />
      </Canvas>
    </div>
  );
};

export default ParticleSystem;