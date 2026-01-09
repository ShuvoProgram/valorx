'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Agent {
    id: number;
    name: string;
    role: string;
    origin: string;
    bio: string;
    color: number;
    abilities: Array<{
        name: string;
        icon: any;
        desc: string;
    }>;
    img: string;
}

interface CharacterHolodeckProps {
    character: Agent;
}

const CharacterHolodeck: React.FC<CharacterHolodeckProps> = ({ character }) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const charMeshRef = useRef<THREE.Mesh | null>(null);
    const ringsRef = useRef<THREE.Group | null>(null);

    // Custom Hologram Shader
    const hologramVertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

    const hologramFragmentShader = `
    uniform sampler2D map;
    uniform float time;
    uniform vec3 color;
    varying vec2 vUv;

    void main() {
      vec4 texColor = texture2D(map, vUv);
      
      // 1. Scanline Effect
      float scanline = sin(vUv.y * 80.0 - time * 5.0) * 0.05 + 0.95;
      
      // 2. Glitch / Noise (Subtle)
      float noise = fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5453);
      float glitch = step(0.98, noise) * 0.1;
      
      // 3. Holographic Tint & Alpha
      // Preserve original colors but boost brightness slightly
      vec3 finalColor = texColor.rgb * scanline + (color * glitch);
      
      // Fade out at bottom
      float alpha = texColor.a * smoothstep(0.0, 0.1, vUv.y);

      gl_FragColor = vec4(finalColor, alpha);
    }
  `;

    useEffect(() => {
        if (!mountRef.current) return;

        // Setup Scene
        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x0f1923, 0.05);

        const camera = new THREE.PerspectiveCamera(
            40,
            mountRef.current.clientWidth / mountRef.current.clientHeight,
            0.1,
            100
        );
        camera.position.set(0, 1.5, 6);

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mountRef.current.appendChild(renderer.domElement);
        rendererRef.current = renderer;
        sceneRef.current = scene;

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 1);
        scene.add(ambientLight);

        const backLight = new THREE.PointLight(character.color, 2, 10);
        backLight.position.set(0, 2, -2);
        scene.add(backLight);

        // --- CHARACTER PLANE (HOLOGRAM) ---
        const geometry = new THREE.PlaneGeometry(3.5, 5.25);
        const textureLoader = new THREE.TextureLoader();
        const texture = textureLoader.load(character.img);
        texture.colorSpace = THREE.SRGBColorSpace;

        const material = new THREE.ShaderMaterial({
            uniforms: {
                map: { value: texture },
                time: { value: 0 },
                color: { value: new THREE.Color(character.color) }
            },
            vertexShader: hologramVertexShader,
            fragmentShader: hologramFragmentShader,
            transparent: true,
            side: THREE.DoubleSide,
            depthWrite: false, // Important for glowing effect
        });

        const charMesh = new THREE.Mesh(geometry, material);
        charMesh.position.y = 0.8;
        scene.add(charMesh);
        charMeshRef.current = charMesh;

        // --- ENVIRONMENT: PEDESTAL RINGS ---
        const ringsGroup = new THREE.Group();
        scene.add(ringsGroup);
        ringsRef.current = ringsGroup;

        // Ring 1
        const ring1Geo = new THREE.TorusGeometry(1.5, 0.02, 16, 100);
        const ringMat = new THREE.MeshBasicMaterial({
            color: character.color,
            transparent: true,
            opacity: 0.5
        });
        const ring1 = new THREE.Mesh(ring1Geo, ringMat);
        ring1.rotation.x = Math.PI / 2;
        ring1.position.y = -1.8;
        ringsGroup.add(ring1);

        // Ring 2 (Rotating opposite)
        const ring2Geo = new THREE.TorusGeometry(1.8, 0.01, 16, 100);
        const ring2 = new THREE.Mesh(ring2Geo, ringMat);
        ring2.rotation.x = Math.PI / 2;
        ring2.position.y = -1.8;
        ringsGroup.add(ring2);

        // --- VOLUMETRIC LIGHT BEAMS (Cylinders) ---
        const beamGeo = new THREE.CylinderGeometry(1.5, 1.5, 6, 32, 1, true);
        const beamMat = new THREE.MeshBasicMaterial({
            color: character.color,
            transparent: true,
            opacity: 0.05,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending
        });
        const beam = new THREE.Mesh(beamGeo, beamMat);
        beam.position.y = 1;
        scene.add(beam);

        // Animation Loop
        let frameId: number;
        let time = 0;
        const animate = () => {
            frameId = requestAnimationFrame(animate);
            time += 0.01;

            // Update Shader Time
            if (charMeshRef.current && charMeshRef.current.material instanceof THREE.ShaderMaterial) {
                charMeshRef.current.material.uniforms.time.value = time;
            }

            // Parallax / Hover
            if (charMeshRef.current) {
                charMeshRef.current.position.y = 0.8 + Math.sin(time) * 0.05;
            }

            // Rotate Rings
            if (ringsRef.current) {
                ringsRef.current.children[0].rotation.z = time * 0.2; // Ring 1
                ringsRef.current.children[1].rotation.z = -time * 0.15; // Ring 2
            }

            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            if (mountRef.current && rendererRef.current) {
                const width = mountRef.current.clientWidth;
                const height = mountRef.current.clientHeight;
                camera.aspect = width / height;
                camera.updateProjectionMatrix();
                rendererRef.current.setSize(width, height);
            }
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(frameId);
            if (mountRef.current && renderer.domElement) {
                mountRef.current.removeChild(renderer.domElement);
            }
            // Dispose of Three.js resources
            geometry.dispose();
            material.dispose();
            texture.dispose();
            renderer.dispose();
        };
    }, [character]); // Re-run effect when character changes

    return <div ref={mountRef} className="w-full h-full min-h-[600px]" />;
};

export default CharacterHolodeck;
