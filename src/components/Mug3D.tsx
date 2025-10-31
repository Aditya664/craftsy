'use client';

import { useRef, useMemo, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Decal, useTexture } from '@react-three/drei';
import * as THREE from 'three';

interface Mug3DProps {
  color?: string;
  logoTexture?: string;
  autoRotate?: boolean;
}

// Preload GLB model
useGLTF.preload('/mug.glb');

// Fallback mug geometry
const FallbackMug = memo(function FallbackMug({ color, logoTexture, autoRotate }: { color: string, logoTexture?: string, autoRotate: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.5;
    }
  });
  
  return (
    <group ref={groupRef} scale={1.8} position={[0, -0.3, 0]}>
      {/* Mug body */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[0.45, 0.4, 1.2, 32]} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.2} 
          metalness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Handle */}
      <mesh castShadow receiveShadow position={[0.55, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.3, 0.06, 16, 32, Math.PI]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.05} />
      </mesh>
      
      {/* Bottom */}
      <mesh receiveShadow position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.05, 32]} />
        <meshStandardMaterial 
          color={new THREE.Color(color).multiplyScalar(0.85)} 
          roughness={0.4} 
          metalness={0.05} 
        />
      </mesh>
      
      {/* Inner rim */}
      <mesh position={[0, 0.6, 0]}>
        <torusGeometry args={[0.45, 0.02, 16, 32]} />
        <meshStandardMaterial 
          color={new THREE.Color(color).multiplyScalar(0.9)} 
          roughness={0.3} 
          metalness={0.1} 
        />
      </mesh>
    </group>
  );
});

// GLB Model Component
const GLBMug = memo(function GLBMug({ color, logoTexture, autoRotate }: { color: string, logoTexture?: string, autoRotate: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const gltf = useGLTF('/mug.glb');
  
  // Clone and modify the scene
  const clonedScene = useMemo(() => {
    const clone = gltf.scene.clone();
    
    // Apply color and materials to all meshes
    clone.traverse((child: any) => {
      if (child.isMesh) {
        // Create new material with the specified color
        child.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color(color),
          roughness: 0.2,
          metalness: 0.05,
        });
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    
    return clone;
  }, [gltf.scene, color]);
  
  useFrame((state, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.5;
    }
  });
  
  return (
    <group ref={groupRef} dispose={null} scale={2.2} position={[0, -0.5, 0]}>
      <primitive object={clonedScene} />
      
      {/* Logo Decal on the mug surface */}
      {logoTexture && (
        <Decal
          position={[0.6, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[0.5, 0.5, 0.5]}
        >
          <meshStandardMaterial
            map={useTexture(logoTexture)}
            transparent
            polygonOffset
            polygonOffsetFactor={-10}
            depthTest={true}
            depthWrite={false}
          />
        </Decal>
      )}
    </group>
  );
});

const Mug3D = memo(function Mug3D({ 
  color = '#ffffff', 
  logoTexture,
  autoRotate = false 
}: Mug3DProps) {
  // Try to use GLB model, fallback if it fails
  try {
    return <GLBMug color={color} logoTexture={logoTexture} autoRotate={autoRotate} />;
  } catch (error) {
    console.log('GLB model failed, using fallback mug');
    return <FallbackMug color={color} logoTexture={logoTexture} autoRotate={autoRotate} />;
  }
});

export default Mug3D;
