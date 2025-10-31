'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Center, ContactShadows } from '@react-three/drei';
import { Suspense, memo } from 'react';
import Mug3D from './Mug3D';
import * as THREE from 'three';

interface SceneMugProps {
  mugColor?: string;
  logoTexture?: string;
  autoRotate?: boolean;
  enableControls?: boolean;
}

const SceneMug = memo(function SceneMug({ 
  mugColor = '#ffffff', 
  logoTexture,
  autoRotate = false,
  enableControls = true 
}: SceneMugProps) {
  return (
    <div className="w-full h-full bg-black overflow-hidden">
      <Canvas 
        shadows
        dpr={[1, 1.5]} 
        camera={{ position: [0, 0.5, 4], fov: 45 }}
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
        
        {/* Brighter Ambient for mug visibility */}
        <ambientLight intensity={0.5} />
        
        {/* Main Key Light */}
        <directionalLight
          position={[5, 6, 4]}
          intensity={2.5}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        
        {/* Fill Light - brighter */}
        <directionalLight 
          position={[-4, 3, 3]} 
          intensity={1.2} 
        />
        
        {/* Additional front light for clarity */}
        <pointLight 
          position={[0, 2, 4]} 
          intensity={1} 
        />
        
        {/* Rim Light */}
        <spotLight 
          position={[0, 4, -5]} 
          intensity={2} 
          angle={0.4}
          penumbra={0.8}
          castShadow
        />
        
        {/* Bottom bounce light */}
        <hemisphereLight 
          args={['#ffffff', '#080808', 0.4]}
        />
        
        {/* Environment for reflections */}
        <Environment preset="studio" />
        
        {/* Mug Model */}
        <Suspense fallback={null}>
          <Center>
            <Mug3D 
              color={mugColor} 
              logoTexture={logoTexture}
              autoRotate={autoRotate} 
            />
          </Center>
        </Suspense>
        
        {/* Ground Shadow */}
        <ContactShadows 
          position={[0, -1.5, 0]}
          opacity={0.5}
          scale={6}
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
            minDistance={2.5}
            maxDistance={6}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
            target={[0, 0, 0]}
            enableDamping
            dampingFactor={0.05}
          />
        )}
      </Canvas>
    </div>
  );
});

export default SceneMug;
