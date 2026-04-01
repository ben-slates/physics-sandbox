import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useStore } from '../store/useStore';
import * as THREE from 'three';

export function PhysicsObject() {
    const meshRef = useRef();
    const { config, params, isSimulating } = useStore();
    const currentPos = useRef(new THREE.Vector3(0, 0, 0));
    const currentVel = useRef(new THREE.Vector3(0, 0, 0));

    useEffect(() => {
        if (config) {
            currentPos.current.set(...config.initial_state.pos);
            const angleRad = (params.angle || 0) * (Math.PI / 180);
            const v = params.velocity || 0;
            // X is horizontal, Y is vertical
            currentVel.current.set(v * Math.cos(angleRad), v * Math.sin(angleRad), 0);
        }
    }, [config, isSimulating]);

    useFrame((state, delta) => {
        if (!isSimulating || !config) return;

        const g = params.gravity || 9.81;
        currentVel.current.y -= g * delta; // Vertical Gravity
        
        currentPos.current.x += currentVel.current.x * delta; // Horizontal movement
        currentPos.current.y += currentVel.current.y * delta;

        if (currentPos.current.y < 0.2) {
            currentPos.current.y = 0.2;
            currentVel.current.y *= -0.6; // Bounce
            if (Math.abs(currentVel.current.y) < 0.2) currentVel.current.set(0,0,0);
        }
        meshRef.current.position.copy(currentPos.current);
    });

    return (
        <mesh ref={meshRef} castShadow>
            <sphereGeometry args={[0.2, 32, 32]} />
            <meshStandardMaterial color="#3b82f6" emissive="#1d4ed8" roughness={0.1} />
        </mesh>
    );
}