import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Grid, Environment } from '@react-three/drei';
import { PhysicsObject } from '../simulations/PhysicsObject';
import * as THREE from 'three';

export default function Scene() {
    return (
        <Canvas shadows className="bg-slate-950">
            <PerspectiveCamera makeDefault position={[40, 20, 40]} fov={45} />
            <OrbitControls makeDefault />
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 20, 10]} castShadow intensity={2} />
            
            <PhysicsObject />
            
            <Grid infiniteGrid fadeDistance={100} cellColor="#334155" sectionColor="#1e293b" />
            <primitive object={new THREE.AxesHelper(20)} />
            
            <Environment preset="night" />
        </Canvas>
    );
}