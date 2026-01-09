'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, PerspectiveCamera, TorusKnot, Icosahedron, Sphere } from '@react-three/drei';
import * as THREE from 'three';



interface GameItem3DProps {
    gameId: string;
    isHovered: boolean;
}

const ModelSelector: React.FC<{ gameId: string; isHovered: boolean }> = ({ gameId, isHovered }) => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += isHovered ? 0.05 : 0.01;
            meshRef.current.rotation.x += isHovered ? 0.02 : 0.005;
            const scale = isHovered ? 1.2 : 1.0;
            meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
        }
    });

    // Unique models based on game ID
    if (gameId === '1') { // Strike Force: Zero
        return (
            <TorusKnot ref={meshRef} args={[0.5, 0.15, 128, 32]}>
                <meshStandardMaterial color="#ff4655" emissive="#ff4655" emissiveIntensity={isHovered ? 2 : 0.5} metalness={0.8} roughness={0.2} />
            </TorusKnot>
        );
    }

    if (gameId === '2') { // Neon Uprising
        return (
            <Icosahedron ref={meshRef} args={[0.6, 0]}>
                <meshStandardMaterial wireframe color="#2ad3ba" emissive="#2ad3ba" emissiveIntensity={isHovered ? 3 : 1} />
            </Icosahedron>
        );
    }

    return ( // Void Runners & others
        <Sphere ref={meshRef} args={[0.5, 64, 64]}>
            <MeshDistortMaterial
                color="#5e4ecf"
                speed={isHovered ? 5 : 2}
                distort={isHovered ? 0.6 : 0.3}
                radius={1}
                emissive="#5e4ecf"
                emissiveIntensity={0.5}
            />
        </Sphere>
    );
};

const GameItem3D: React.FC<GameItem3DProps> = ({ gameId, isHovered }) => {
    return (
        <div className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-40'}`}>
            <Canvas gl={{ alpha: true }}>
                <PerspectiveCamera makeDefault position={[0, 0, 2]} />
                <ambientLight intensity={1} />
                <pointLight position={[5, 5, 5]} intensity={2} color="#fff" />
                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <ModelSelector gameId={gameId} isHovered={isHovered} />
                </Float>
            </Canvas>
        </div>
    );
};

export default GameItem3D;
