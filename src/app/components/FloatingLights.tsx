import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Light {
  position: [number, number, number];
  speed: number;
  radius: number;
}

export function FloatingLights() {
  const groupRef = useRef<THREE.Group>(null);
  
  const lights: Light[] = [
    { position: [-3, 2, 0], speed: 0.3, radius: 2 },
    { position: [3, -2, 1], speed: 0.4, radius: 1.5 },
    { position: [0, 3, -1], speed: 0.35, radius: 2.5 },
    { position: [-2, -3, 0.5], speed: 0.25, radius: 1.8 },
    { position: [2, 1, -0.5], speed: 0.45, radius: 2.2 },
  ];

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((light, i) => {
        const lightData = lights[i];
        const time = state.clock.elapsedTime * lightData.speed;
        
        light.position.x = lightData.position[0] + Math.sin(time) * lightData.radius;
        light.position.y = lightData.position[1] + Math.cos(time * 0.7) * lightData.radius;
        light.position.z = lightData.position[2] + Math.sin(time * 0.5) * 0.5;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {lights.map((light, index) => (
        <group key={index} position={light.position}>
          <pointLight
            color={index % 2 === 0 ? '#ffc1e3' : '#ffd4d8'}
            intensity={0.5}
            distance={5}
            decay={2}
          />
          <mesh>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshBasicMaterial
              color={index % 2 === 0 ? '#ffc1e3' : '#ffd4d8'}
              transparent
              opacity={0.6}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
