import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useBox } from '@react-three/cannon';
import * as THREE from 'three';

const TrafficCar = ({ position, speed = 0.5, color = "#ef4444", active = false }) => {
  const [ref, api] = useBox(() => ({
    mass: 1000,
    position,
    args: [1.1, 0.5, 2.2],
  }), useRef<THREE.Mesh>(null));

  const currentPos = useRef([...position]);

  useFrame(() => {
    if (!active) return;
    // Basic AI lane following
    if (!currentPos.current) return;
    
    currentPos.current[2] += speed;
    if (currentPos.current[2] > 100) currentPos.current[2] = -100;
    
    if (api && api.position) {
      api.position.set(currentPos.current[0], 0.5, currentPos.current[2]);
    }
  });

  return (
    <mesh ref={ref} castShadow receiveShadow>
      <boxGeometry args={[1.1, 0.5, 2.2]} />
      <meshStandardMaterial color={color} />
      
      {/* Visual Cab */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1, 0.4, 1.2]} />
        <meshStandardMaterial color={color} metalness={0.5} />
      </mesh>
    </mesh>
  );
};

export const TrafficSystem = ({ active = false }) => {
  return (
    <group>
      {/* Vehicles in other lane */}
      <TrafficCar position={[3, 0.5, 20]} speed={0.4} color="#dc2626" active={active} />
      <TrafficCar position={[3, 0.5, -40]} speed={0.4} color="#16a34a" active={active} />
      <TrafficCar position={[3, 0.5, -80]} speed={0.4} color="#ca8a04" active={active} />
      
      {/* Vehicles in same lane further ahead */}
      <TrafficCar position={[-3, 0.5, 60]} speed={0.3} color="#4b5563" active={active} />
    </group>
  );
};
