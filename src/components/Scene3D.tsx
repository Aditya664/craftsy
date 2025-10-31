'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Center, ContactShadows } from '@react-three/drei';
import { Suspense, memo } from 'react';
import TShirt3D from './TShirt3D';
import * as THREE from 'three';

interface Scene3DProps {
  shirtColor?: string;
  texture?: string;
  logoTexture?: string;
  autoRotate?: boolean;
  enableControls?: boolean;
}

const Scene3D = memo(function Scene3D({ 
  shirtColor = '#16a34a', 
  texture, 
  logoTexture,
  autoRotate = false,
  enableControls = true 
}: Scene3DProps) {
  return (
    <div className="w-full h-full bg-black overflow-hidden">
      <Canvas 
        shadows
        dpr={[1, 1.5]} 
        camera={{ position: [0, 0, 2.8], fov: 45 }}
        gl={{ 
          antialias: true, 
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
          powerPreference: 'high-performance'
        }}
        performance={{ min: 0.5 }}
        frameloop="always"
        onCreated={(state) => {
          state.gl.setClearColor('#000000')
        }}
      >
        {/* Pure Black Background */}
        <color attach="background" args={['#000000']} />
        <fog attach="fog" args={['#000000', 8, 20]} />
        
        {/* Minimal Ambient */}
        <ambientLight intensity={0.15} />
        
        {/* Main Key Light - Upper right, bright */}
        <directionalLight
          position={[4, 5, 4]}
          intensity={3}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-far={15}
          shadow-camera-left={-2}
          shadow-camera-right={2}
          shadow-camera-top={2}
          shadow-camera-bottom={-2}
        />
        
        {/* Fill Light - Soft from left for detail */}
        <directionalLight 
          position={[-3, 2, 3]} 
          intensity={0.6} 
        />
        
        {/* Strong Rim Light - Back highlight */}
        <spotLight 
          position={[0, 4, -5]} 
          intensity={2} 
          angle={0.4}
          penumbra={0.8}
          castShadow
        />
        
        {/* Bottom bounce light */}
        <hemisphereLight 
          args={['#ffffff', '#080808', 0.3]}
        />
        
        {/* Environment for subtle reflections */}
        <Environment preset="studio" />
        
        {/* T-Shirt Model */}
        <Suspense fallback={null}>
          <Center>
            <TShirt3D 
              color={shirtColor} 
              texture={texture} 
              logoTexture={logoTexture}
              autoRotate={autoRotate} 
            />
          </Center>
        </Suspense>
        
        {/* Professional Ground Shadow */}
        <ContactShadows 
          position={[0, -1.4, 0]}
          opacity={0.6}
          scale={8}
          blur={2}
          far={3}
          resolution={512}
          color="#000000"
        />
        
        {/* Interactive Controls */}
        {enableControls && (
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={2.8}
            maxDistance={5}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
            target={[0, 0.2, 0]}
            enableDamping
            dampingFactor={0.05}
          />
        )}
      </Canvas>
    </div>
  );
});

export default Scene3D;
