import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function ParticleHeart() {
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = 800;

  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    // Couleurs romantiques
    const color1 = new THREE.Color(0xffc1e3); // Rose doux
    const color2 = new THREE.Color(0xffd4d8); // Rose pâle
    const color3 = new THREE.Color(0xffe4e1); // Rose très clair

    for (let i = 0; i < particleCount; i++) {
      // Forme de cœur paramétrique
      const t = (i / particleCount) * Math.PI * 2;
      const heartScale = 0.3;
      
      // Équation paramétrique d'un cœur avec dispersion
      const x = heartScale * 16 * Math.pow(Math.sin(t), 3) + (Math.random() - 0.5) * 2;
      const y = heartScale * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) + (Math.random() - 0.5) * 2;
      const z = (Math.random() - 0.5) * 3;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Variation de couleurs
      const colorChoice = Math.random();
      const selectedColor = colorChoice < 0.33 ? color1 : colorChoice < 0.66 ? color2 : color3;
      
      colors[i * 3] = selectedColor.r;
      colors[i * 3 + 1] = selectedColor.g;
      colors[i * 3 + 2] = selectedColor.b;

      sizes[i] = Math.random() * 0.5 + 0.2;
    }

    return { positions, colors, sizes };
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      
      // Animation subtile de pulsation
      const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
      particlesRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={particles.colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={particleCount}
          array={particles.sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.3}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
