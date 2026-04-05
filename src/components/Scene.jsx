import { useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

const Scene = () => {
    let ref = useRef(null);
    // Use the texture path provided in your setup
    let tex = useTexture("./image.png");

    useFrame((state, delta) => {
        // Continuous rotation for aesthetic effect
        ref.current.rotation.y += delta;
    });

    return (
        // Initial rotation for specific framing
        <group rotation={[0, 1.4, 0.5]}>
            <mesh ref={ref}>
                {/* Cylinder with open ends (true for openEnded parameter) */}
                <cylinderGeometry args={[2, 2, 2, 60, 60, true]} />
                {/* Switched to meshBasicMaterial for high contrast and direct control */}
                <meshBasicMaterial
                    map={tex}
                    transparent
                    side={THREE.DoubleSide}
                    depthWrite={false} // Helps prevent sorting issues for transparent objects
                />
            </mesh>
        </group>
    );
}

export default Scene;