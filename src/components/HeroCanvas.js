import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

// Interactive 3D Sphere & Grid Component
const FinancialSphere = ({ mouse }) => {
  const sphereRef = useRef();
  const gridRef = useRef();
  const outerRingRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Slow rotational spins
    if (sphereRef.current) {
      sphereRef.current.rotation.y = time * 0.08;
      sphereRef.current.rotation.x = Math.sin(time * 0.04) * 0.1;
      
      // Subtle float
      sphereRef.current.position.y = Math.sin(time * 0.5) * 0.12;
      
      // Mouse Parallax reaction (smooth interpolation)
      sphereRef.current.position.x += (mouse.current.x * 0.4 - sphereRef.current.position.x) * 0.05;
      sphereRef.current.position.y += (mouse.current.y * 0.4 - sphereRef.current.position.y) * 0.05;
    }

    if (gridRef.current) {
      gridRef.current.rotation.y = -time * 0.05;
      gridRef.current.rotation.z = Math.cos(time * 0.03) * 0.05;
      gridRef.current.position.y = Math.sin(time * 0.5) * 0.12;
      
      gridRef.current.position.x += (mouse.current.x * 0.45 - gridRef.current.position.x) * 0.05;
      gridRef.current.position.y += (mouse.current.y * 0.45 - gridRef.current.position.y) * 0.05;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x = time * 0.04;
      outerRingRef.current.rotation.y = time * 0.12;
      outerRingRef.current.position.y = Math.sin(time * 0.5) * 0.12;
      
      outerRingRef.current.position.x += (mouse.current.x * 0.3 - outerRingRef.current.position.x) * 0.05;
      outerRingRef.current.position.y += (mouse.current.y * 0.3 - outerRingRef.current.position.y) * 0.05;
    }
  });

  return (
    <group>
      {/* 1. Core Financial Points (Dense Cluster) */}
      <points ref={sphereRef}>
        <sphereGeometry args={[2.0, 36, 36]} />
        <pointsMaterial
          color="#d4af37" // premium gold
          size={0.035}
          sizeAttenuation={true}
          transparent
          opacity={0.8}
          depthWrite={false}
        />
      </points>

      {/* 2. Overlapping Wireframe Lattice Sphere */}
      <mesh ref={gridRef}>
        <sphereGeometry args={[2.02, 14, 14]} />
        <meshBasicMaterial
          color="#d4af37"
          wireframe
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* 3. Orbiting Gyro Ring (Outer Border) */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.6, 0.015, 8, 64]} />
        <meshBasicMaterial
          color="#c5a059"
          transparent
          opacity={0.3}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
};

// Particle Background Component
const ParticleBackground = ({ mouse }) => {
  const ref = useRef();
  
  // Create 600 random coordinates inside a sphere of radius 6
  const [positions] = useState(() => random.inSphere(new Float32Array(1500), { radius: 5.5 }));

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.x = time * 0.015;
      ref.current.rotation.y = time * 0.01;
      
      // Mouse Parallax reaction
      ref.current.position.x += (mouse.current.x * 0.15 - ref.current.position.x) * 0.05;
      ref.current.position.y += (mouse.current.y * 0.15 - ref.current.position.y) * 0.05;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#f3e5ab"
          size={0.012}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
        />
      </Points>
    </group>
  );
};

// Main Canvas Wrapper with Fallback Support
const HeroCanvas = () => {
  const mouse = useRef({ x: 0, y: 0 });
  const [webGlSupported, setWebGlSupported] = useState(true);
  const [isMobileDevice, setIsMobileDevice] = useState(false);

  useEffect(() => {
    // 1. Device check
    const checkDevice = () => {
      setIsMobileDevice(window.innerWidth < 768);
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);

    // 2. WebGL check
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        const supported = !!(
          window.WebGLRenderingContext &&
          (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
        );
        setWebGlSupported(supported);
      } catch (e) {
        setWebGlSupported(false);
      }
    };
    checkWebGL();

    // 3. Mouse listener
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // WebGL Fallback: Premium CSS/SVG Glowing Particle Canvas
  if (!webGlSupported || isMobileDevice) {
    return (
      <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
        {/* Soft Gold Background Radials */}
        <div className="absolute w-[300px] h-[300px] bg-gold-950/10 rounded-full glow-point blur-2xl top-1/4 left-1/4 animate-pulse-subtle" />
        <div className="absolute w-[400px] h-[400px] bg-navy-800/20 rounded-full glow-point blur-3xl bottom-1/4 right-1/4" />
        
        {/* Elegant Floating Vector Illustration */}
        <svg
          viewBox="0 0 100 100"
          className="w-4/5 h-4/5 max-w-[450px] opacity-80 animate-float"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <defs>
            <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#070b19" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="goldEdge" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#c5a059" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Central Glow */}
          <circle cx="50" cy="50" r="30" fill="url(#goldGlow)" />

          {/* Golden Grid Rings */}
          <circle cx="50" cy="50" r="22" stroke="url(#goldEdge)" strokeWidth="0.15" fill="none" opacity="0.3" strokeDasharray="2 1" />
          <circle cx="50" cy="50" r="27" stroke="url(#goldEdge)" strokeWidth="0.2" fill="none" opacity="0.5" />
          <circle cx="50" cy="50" r="32" stroke="url(#goldEdge)" strokeWidth="0.1" fill="none" opacity="0.2" />

          {/* Node Lattice Lines */}
          <path d="M50 23 L68 35 M68 35 L68 58 M68 58 L50 77 M50 77 L32 58 M32 58 L32 35 M32 35 L50 23" stroke="#d4af37" strokeWidth="0.1" fill="none" opacity="0.3" />
          <path d="M50 23 L50 77 M32 35 L68 58 M32 58 L68 35" stroke="#d4af37" strokeWidth="0.08" fill="none" opacity="0.15" />

          {/* Interconnected Glowing Dots */}
          <circle cx="50" cy="23" r="1.2" fill="#d4af37" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
          <circle cx="68" cy="35" r="1.2" fill="#c5a059" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
          <circle cx="68" cy="58" r="1.2" fill="#d4af37" className="animate-pulse" style={{ animationDelay: '1s' }} />
          <circle cx="50" cy="77" r="1.2" fill="#c5a059" className="animate-pulse" style={{ animationDelay: '1.4s' }} />
          <circle cx="32" cy="58" r="1.2" fill="#d4af37" className="animate-pulse" style={{ animationDelay: '1.8s' }} />
          <circle cx="32" cy="35" r="1.2" fill="#c5a059" className="animate-pulse" style={{ animationDelay: '2.2s' }} />
          
          <circle cx="50" cy="50" r="2.2" fill="#d4af37" className="animate-ping" style={{ animationDuration: '4s' }} />
          <circle cx="50" cy="50" r="1.5" fill="#d4af37" />

          {/* Floating background dust */}
          <circle cx="20" cy="25" r="0.4" fill="#f3e5ab" opacity="0.6" />
          <circle cx="85" cy="40" r="0.6" fill="#f3e5ab" opacity="0.4" />
          <circle cx="75" cy="75" r="0.5" fill="#f3e5ab" opacity="0.8" />
          <circle cx="15" cy="70" r="0.3" fill="#f3e5ab" opacity="0.5" />
        </svg>
      </div>
    );
  }

  // Active 3D Render
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]} // optimized draw resolution
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.3} />
          <directionalLight position={[10, 10, 10]} intensity={1.5} color="#d4af37" />
          <pointLight position={[-10, -10, -10]} intensity={0.8} color="#1b2647" />
          
          {/* Floating 3D Node Mesh */}
          <FinancialSphere mouse={mouse} />
          
          {/* Drifting star dust particles */}
          <ParticleBackground mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroCanvas;
