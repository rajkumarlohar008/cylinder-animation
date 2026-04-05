import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Scene from './components/Scene';
// Importing Bloom and EffectComposer from postprocessing package
import { Bloom, EffectComposer, ToneMapping } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';

const App = () => {
    return (
        // Adjust fav for a better framing and camera position
        <Canvas camera={{ fav: 30, position: [0, 1, 5] }}>
            <OrbitControls />

            {/* Remove ambientLight, as Scene uses meshBasicMaterial */}
            {/* <ambientLight /> */}

            <Scene />

            {/* Post-processing effects */}
            <EffectComposer>
                {/* Re-enabled and adjusted Bloom for a professional look */}
                {/* <Bloom
                    mipmapBlur
                    intensity={0.5}          // Adjust for desired glow strength
                    luminanceThreshold={0.7} // Brightness level where glow starts
                    luminanceSmoothing={0.5} // Smoothness of the threshold
                /> */}
                {/* <ToneMapping
                    mode={ToneMappingMode.ACES_FILMIC} // Use a standard filmic tone mapping
                    adaptive={true}
                /> */}
            </EffectComposer>
        </Canvas>
    );
}

export default App;