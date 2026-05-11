import { useFrame, useThree } from '@react-three/fiber';
import { useRaycastVehicle, useBox, useCylinder } from '@react-three/cannon';
import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useControls } from '../../hooks/useControls';

export const Vehicle = ({ position = [0, 2, 0], rotation = [0, Math.PI, 0], active = false }) => {
  const { camera } = useThree();
  const controls = useControls();

  // Chassis
  const width = 1.1;
  const height = 0.5;
  const front = 1.2;
  const chassisBodyArgs: [number, number, number] = [width, height, front * 2];
  const [chassisBody, chassisApi] = useBox(
    () => ({
      allowSleep: false,
      args: chassisBodyArgs,
      mass: 1500,
      position,
      rotation,
    }),
    useRef<THREE.Group>(null)
  );

  // Wheels
  const wheelRadius = 0.35;
  const wheelWidth = 0.25;
  const wheelInfos = useMemo(() => [
    { // Front Left
      radius: wheelRadius,
      directionLocal: [0, -1, 0],
      suspensionStiffness: 30,
      suspensionRestLength: 0.3,
      frictionSlip: 5,
      dampingRelaxation: 2.3,
      dampingCompression: 4.4,
      maxSuspensionForce: 100000,
      rollInfluence: 0.01,
      axleLocal: [-1, 0, 0],
      chassisConnectionPointLocal: [width / 2, -0.1, front],
      isFrontWheel: true,
      useCustomSlidingRotationalSpeed: true,
      customSlidingRotationalSpeed: -30,
    },
    { // Front Right
      radius: wheelRadius,
      directionLocal: [0, -1, 0],
      suspensionStiffness: 30,
      suspensionRestLength: 0.3,
      frictionSlip: 5,
      dampingRelaxation: 2.3,
      dampingCompression: 4.4,
      maxSuspensionForce: 100000,
      rollInfluence: 0.01,
      axleLocal: [-1, 0, 0],
      chassisConnectionPointLocal: [-width / 2, -0.1, front],
      isFrontWheel: true,
      useCustomSlidingRotationalSpeed: true,
      customSlidingRotationalSpeed: -30,
    },
    { // Back Left
      radius: wheelRadius,
      directionLocal: [0, -1, 0],
      suspensionStiffness: 30,
      suspensionRestLength: 0.3,
      frictionSlip: 5,
      dampingRelaxation: 2.3,
      dampingCompression: 4.4,
      maxSuspensionForce: 100000,
      rollInfluence: 0.01,
      axleLocal: [-1, 0, 0],
      chassisConnectionPointLocal: [width / 2, -0.1, -front],
      isFrontWheel: false,
      useCustomSlidingRotationalSpeed: true,
      customSlidingRotationalSpeed: -30,
    },
    { // Back Right
      radius: wheelRadius,
      directionLocal: [0, -1, 0],
      suspensionStiffness: 30,
      suspensionRestLength: 0.3,
      frictionSlip: 5,
      dampingRelaxation: 2.3,
      dampingCompression: 4.4,
      maxSuspensionForce: 100000,
      rollInfluence: 0.01,
      axleLocal: [-1, 0, 0],
      chassisConnectionPointLocal: [-width / 2, -0.1, -front],
      isFrontWheel: false,
      useCustomSlidingRotationalSpeed: true,
      customSlidingRotationalSpeed: -30,
    },
  ], [width, front]);

  const wheelRefs = [useRef<THREE.Group>(null), useRef<THREE.Group>(null), useRef<THREE.Group>(null), useRef<THREE.Group>(null)];
  const [vehicle, vehicleApi] = useRaycastVehicle(() => ({
    chassisBody,
    wheelInfos,
    wheels: wheelRefs,
  }), useRef<THREE.Group>(null));

  const velocity = useRef([0, 0, 0]);
  useEffect(() => chassisApi.velocity.subscribe((v) => (velocity.current = v)), [chassisApi]);

  useFrame((state) => {
    if (!active) return;
    const { forward, backward, left, right, brake, reset } = controls;


    const force = 2000;
    const steer = 0.5;

    // Acceleration
    const engineForce = (forward ? -force : backward ? force : 0);
    if (vehicleApi) {
      vehicleApi.applyEngineForce(engineForce, 2);
      vehicleApi.applyEngineForce(engineForce, 3);
    }

    // Steering
    const steerValue = (left ? steer : right ? -steer : 0);
    if (vehicleApi) {
      vehicleApi.setSteeringValue(steerValue, 0);
      vehicleApi.setSteeringValue(steerValue, 1);
    }

    // Braking
    if (vehicleApi) {
      vehicleApi.setBrake(brake ? 50 : 0, 0);
      vehicleApi.setBrake(brake ? 50 : 0, 1);
      vehicleApi.setBrake(brake ? 50 : 0, 2);
      vehicleApi.setBrake(brake ? 50 : 0, 3);
    }

    if (reset && chassisApi) {
      chassisApi.position.set(position[0], position[1], position[2]);
      chassisApi.rotation.set(rotation[0], rotation[1], rotation[2]);
      chassisApi.velocity.set(0, 0, 0);
      chassisApi.angularVelocity.set(0, 0, 0);
    }

    // Camera follow
    if (chassisBody.current && camera) {
      const chassisPosition = new THREE.Vector3();
      chassisBody.current.getWorldPosition(chassisPosition);

      const cameraOffset = new THREE.Vector3(0, 3, 8);
      cameraOffset.applyQuaternion(chassisBody.current.quaternion);

      const targetCameraPosition = chassisPosition.clone().add(cameraOffset);
      camera.position.lerp(targetCameraPosition, 0.1);
      camera.lookAt(chassisPosition);
    }
  });

  return (
    <group ref={vehicle}>
      <group ref={chassisBody}>
        {/* Car Body Visual */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={chassisBodyArgs} />
          <meshStandardMaterial color="#2563eb" metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* Cab Design */}
        <mesh position={[0, 0.45, -0.2]} castShadow>
          <boxGeometry args={[width * 0.9, 0.5, 1]} />
          <meshStandardMaterial color="#1e40af" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Windows */}
        <mesh position={[0, 0.5, 0.2]} castShadow>
          <boxGeometry args={[width * 0.85, 0.4, 0.1]} />
          <meshStandardMaterial color="#93c5fd" transparent opacity={0.6} />
        </mesh>
        
        {/* Lights */}
        <mesh position={[0.4, 0, 1.2]} castShadow>
          <boxGeometry args={[0.2, 0.1, 0.05]} />
          <meshStandardMaterial color="white" emissive="white" emissiveIntensity={2} />
        </mesh>
        <mesh position={[-0.4, 0, 1.2]} castShadow>
          <boxGeometry args={[0.2, 0.1, 0.05]} />
          <meshStandardMaterial color="white" emissive="white" emissiveIntensity={2} />
        </mesh>
      </group>

      {/* Wheels Visuals */}
      {wheelRefs.map((ref, index) => (
        <group key={index} ref={ref}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
            <cylinderGeometry args={[wheelRadius, wheelRadius, wheelWidth, 24]} />
            <meshStandardMaterial color="#111" />
          </mesh>
        </group>
      ))}
    </group>
  );
};
