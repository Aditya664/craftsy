'use client';

import { useRef, useMemo, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Decal, useTexture, useGLTF } from '@react-three/drei';

// Preload GLB model
useGLTF.preload('/shirt_baked.glb');

interface TShirt3DProps {
  color?: string;
  texture?: string;
  logoTexture?: string;
  autoRotate?: boolean;
}

// Fallback component with procedural geometry
const FallbackTShirt = memo(function FallbackTShirt({ color, logoTexture, autoRotate }: { color: string, logoTexture?: string, autoRotate: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  // Create fallback T-shirt geometry
  const fallbackGeometry = useMemo(() => {
    const points = [];
    points.push(new THREE.Vector2(0.52, -1.15));
    points.push(new THREE.Vector2(0.54, -1.0));
    points.push(new THREE.Vector2(0.56, -0.7));
    points.push(new THREE.Vector2(0.58, -0.3));
    points.push(new THREE.Vector2(0.57, 0.1));
    points.push(new THREE.Vector2(0.56, 0.4));
    points.push(new THREE.Vector2(0.52, 0.7));
    points.push(new THREE.Vector2(0.44, 0.9));
    points.push(new THREE.Vector2(0.30, 1.05));
    points.push(new THREE.Vector2(0.19, 1.12));
    return new THREE.LatheGeometry(points, 64);
  }, []);


  useFrame((state, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.3;
    }
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    }
  });
  
  return (
    <group ref={groupRef} scale={1.7}>
      <mesh
        ref={meshRef}
        castShadow
        receiveShadow
        geometry={fallbackGeometry}
        dispose={null}
      >
        {/* Material with color */}
        <meshStandardMaterial
          color={color}
          roughness={0.8}
          metalness={0}
          side={THREE.DoubleSide}
        />
        
        {/* Logo Decal - Centered on chest */}
        {logoTexture && (
          <Decal
            position={[0, 0.15, 0.58]}
            rotation={[0, 0, 0]}
            scale={0.35}
          >
            <meshStandardMaterial
              map={useTexture(logoTexture)}
              transparent
              polygonOffset
              polygonOffsetFactor={-10}
              roughness={0.3}
              depthTest={true}
              depthWrite={true}
            />
          </Decal>
        )}
      </mesh>
      
      {/* Sleeves */}
          <mesh castShadow receiveShadow position={[-0.55, 0.72, 0.05]} rotation={[0.2, 0.1, 0.7]}>
            <cylinderGeometry args={[0.11, 0.13, 0.32, 32]} />
            <meshStandardMaterial color={color} roughness={0.8} metalness={0} />
          </mesh>
          <mesh castShadow receiveShadow position={[0.55, 0.72, 0.05]} rotation={[0.2, -0.1, -0.7]}>
            <cylinderGeometry args={[0.11, 0.13, 0.32, 32]} />
            <meshStandardMaterial color={color} roughness={0.8} metalness={0} />
          </mesh>
          <mesh castShadow position={[0, 1.08, 0.02]} rotation={[Math.PI / 2 + 0.1, 0, 0]}>
            <torusGeometry args={[0.19, 0.025, 24, 48]} />
            <meshStandardMaterial color={new THREE.Color(color).multiplyScalar(0.7)} roughness={0.85} metalness={0} />
          </mesh>
    </group>
  );
});

// GLB Model Component
const GLBTShirt = memo(function GLBTShirt({ color, logoTexture, autoRotate }: { color: string, logoTexture?: string, autoRotate: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/shirt_baked.glb');
  
  // Clone and modify the scene
  const clonedScene = useMemo(() => {
    const clone = scene.clone();
    clone.traverse((child: any) => {
      if (child.isMesh) {
        child.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color(color),
          roughness: 0.8,
          metalness: 0,
        });
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    return clone;
  }, [scene, color]);

  useFrame((state, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={groupRef} dispose={null} scale={2}>
      <primitive object={clonedScene} />
      
      {/* Logo Decal */}
      {logoTexture && (
        <Decal
          position={[0, 0.04, 1]}
          rotation={[0, 0, 0]}
          scale={0.15}
        >
          <meshStandardMaterial
            map={useTexture(logoTexture)}
            transparent
            polygonOffset
            polygonOffsetFactor={-10}
          />
        </Decal>
      )}
    </group>
  );
});

// Main export component with error boundary
const TShirt3D = memo(function TShirt3D({ 
  color = '#16a34a', 
  texture, 
  logoTexture,
  autoRotate = false 
}: TShirt3DProps) {
  // Try to use GLB model, fallback to procedural if it fails
  try {
    return <GLBTShirt color={color} logoTexture={logoTexture} autoRotate={autoRotate} />;
  } catch (error) {
    console.log('Using fallback T-shirt geometry');
    return <FallbackTShirt color={color} logoTexture={logoTexture} autoRotate={autoRotate} />;
  }
});

export default TShirt3D;
