'use client';

import { useEffect, useRef, Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Grid } from '@react-three/drei';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import * as THREE from 'three';

interface STLViewerProps {
  file: File;
  className?: string;
}

function STLModel({ file }: { file: File }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    const loader = new STLLoader();
    const reader = new FileReader();

    reader.onload = (e) => {
      const arrayBuffer = e.target?.result as ArrayBuffer;
      if (!arrayBuffer) return;

      const geometry = loader.parse(arrayBuffer);
      geometry.computeVertexNormals();

      // Center the geometry
      geometry.center();

      if (meshRef.current) {
        meshRef.current.geometry = geometry;
      }
    };

    reader.readAsArrayBuffer(file);
  }, [file]);

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <meshStandardMaterial color="#e0e0e0" side={THREE.DoubleSide} />
    </mesh>
  );
}

export function STLViewer({ file, className = '' }: STLViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;

    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error('Error toggling fullscreen:', error);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`bg-gray-900 rounded-lg overflow-hidden relative ${className} ${isFullscreen ? 'w-screen h-screen' : ''}`}
    >
      <Canvas
        shadows
        camera={{ position: [0, 0, 100], fov: 50 }}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6}>
            <STLModel file={file} />
          </Stage>
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={10}
            maxDistance={500}
          />
          <Grid
            args={[100, 100]}
            cellColor="#6b7280"
            sectionColor="#9ca3af"
            fadeDistance={200}
            fadeStrength={1}
            position={[0, -20, 0]}
          />
        </Suspense>
      </Canvas>

      {/* Fullscreen button */}
      <button
        onClick={toggleFullscreen}
        className="absolute top-2 right-2 bg-black bg-opacity-60 hover:bg-opacity-80 text-white p-2 rounded transition-colors"
        title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
      >
        {isFullscreen ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
        )}
      </button>

      {/* Controls info overlay */}
      <div className="absolute bottom-2 right-2 bg-black bg-opacity-60 text-white text-xs px-3 py-2 rounded">
        <div>🖱️ Clic izquierdo: Rotar</div>
        <div>🖱️ Clic derecho: Mover</div>
        <div>⚙️ Scroll: Zoom</div>
      </div>
    </div>
  );
}
