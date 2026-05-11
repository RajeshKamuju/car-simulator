import { usePlane } from '@react-three/cannon';
import { useRef } from 'react';
import * as THREE from 'three';
import { Stars, Cloud, Sky } from '@react-three/drei';

const RoadSegment = ({ position, rotation = [0, 0, 0] }) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Asphalt */}
      <mesh receiveShadow position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 100]} />
        <meshStandardMaterial color="#2d2d2d" roughness={0.9} />
      </mesh>
      
      {/* Side Lines */}
      <mesh receiveShadow position={[5.8, -0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.2, 100]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh receiveShadow position={[-5.8, -0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.2, 100]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Center Dashed Line */}
      {[...Array(10)].map((_, i) => (
        <mesh key={i} receiveShadow position={[0, -0.005, -45 + i * 10]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.15, 4]} />
          <meshStandardMaterial color="#fbbf24" />
        </mesh>
      ))}

      {/* Sidewalk / Grass */}
      <mesh receiveShadow position={[12, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 100]} />
        <meshStandardMaterial color="#14532d" roughness={1} />
      </mesh>
      <mesh receiveShadow position={[-12, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 100]} />
        <meshStandardMaterial color="#14532d" roughness={1} />
      </mesh>
    </group>
  );
};

const Building = ({ position, scale = [4, 6, 4], color = "#f3f4f6" }) => {
  return (
    <mesh position={[position[0], scale[1] / 2 - 0.05, position[2]]} castShadow receiveShadow>
      <boxGeometry args={scale} />
      <meshStandardMaterial color={color} />
      
      {/* Roof - Indonesian "Joglo" or "Limas" style simplification */}
      <mesh position={[0, scale[1] / 2 + 0.5, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[scale[0] * 0.8, 1.5, 4]} />
        <meshStandardMaterial color="#7c2d12" />
      </mesh>
      
      {/* Windows */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[scale[0] / 2 + 0.01, scale[1] / 2 - 1.5 - i * 1.5, 0]}>
          <planeGeometry args={[2, 1]} rotation={[0, Math.PI / 2, 0]} />
          <meshStandardMaterial color="#93c5fd" emissive="#93c5fd" emissiveIntensity={0.2} />
        </mesh>
      ))}
    </mesh>
  );
};

const PalmTree = ({ position }) => {
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh position={[0, 3, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.4, 6, 8]} />
        <meshStandardMaterial color="#451a03" />
      </mesh>
      
      {/* Leaves */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} position={[0, 6, 0]} rotation={[0.5, (i * Math.PI) / 3, 0]} castShadow>
          <planeGeometry args={[1, 3]} />
          <meshStandardMaterial color="#166534" side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
};

const PassengerStation = ({ position }) => {
  return (
    <group position={position}>
      {/* Platform */}
      <mesh receiveShadow position={[0, 0.1, 0]}>
        <boxGeometry args={[4, 0.2, 8]} />
        <meshStandardMaterial color="#4b5563" />
      </mesh>
      
      {/* Shelter Roof */}
      <mesh position={[1.5, 2.5, 0]}>
        <boxGeometry args={[3, 0.1, 8]} />
        <meshStandardMaterial color="#1e40af" />
      </mesh>
      <mesh position={[2.8, 1.25, 3.5]}>
        <boxGeometry args={[0.2, 2.5, 0.2]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      <mesh position={[2.8, 1.25, -3.5]}>
        <boxGeometry args={[0.2, 2.5, 0.2]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>

      {/* Waiting Passenger (Simplified) */}
      <group position={[0, 0.2, 1]}>
        {/* Legs */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[0.3, 0.8, 0.3]} />
          <meshStandardMaterial color="#1e3a8a" />
        </mesh>
        {/* Torso */}
        <mesh position={[0, 1.2, 0]}>
          <boxGeometry args={[0.5, 0.8, 0.4]} />
          <meshStandardMaterial color="#fbbf24" />
        </mesh>
        {/* Head */}
        <mesh position={[0, 1.8, 0]}>
          <sphereGeometry args={[0.2]} />
          <meshStandardMaterial color="#dbac8d" />
        </mesh>
      </group>
    </group>
  );
};

export const Environment = () => {
  // Static Physics Floor
  const [floorRef] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
  }), useRef<THREE.Mesh>(null));

  return (
    <>
      <Sky sunPosition={[100, 20, 100]} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Cloud opacity={0.5} speed={0.4} width={10} depth={1.5} segments={20} position={[-20, 15, -20]} />
      
      <ambientLight intensity={0.5} />
      <directionalLight 
        castShadow 
        position={[20, 50, 10]} 
        intensity={1.2} 
        shadow-mapSize={[2048, 2048]}
      />

      <mesh ref={floorRef} visible={false}>
        <planeGeometry args={[1000, 1000]} />
      </mesh>

      {/* Main Indonesian Road */}
      <RoadSegment position={[0, 0, 0]} />
      <RoadSegment position={[0, 0, 100]} />
      <RoadSegment position={[0, 0, -100]} />
      
      {/* Passenger Station */}
      <PassengerStation position={[-8, 0, 15]} />

      {/* Scenery Along the Road */}
      <Building position={[15, 0, 20]} scale={[6, 8, 6]} color="#fee2e2" />
      <Building position={[-15, 0, -10]} scale={[5, 7, 5]} color="#fef9c3" />
      <Building position={[18, 0, -40]} scale={[8, 12, 8]} color="#dcfce7" />

      {/* Palm Trees */}
      <PalmTree position={[8, 0, 10]} />
      <PalmTree position={[8, 0, 30]} />
      <PalmTree position={[8, 0, -10]} />
      <PalmTree position={[-8, 0, 0]} />
      <PalmTree position={[-8, 0, 40]} />
      <PalmTree position={[-8, 0, -30]} />

      {/* Distant Hills / Forest Feeling */}
      <mesh position={[0, -2, -200]} rotation={[0, 0, 0]}>
        <sphereGeometry args={[100, 32, 16]} />
        <meshStandardMaterial color="#064e3b" />
      </mesh>
    </>
  );
};
