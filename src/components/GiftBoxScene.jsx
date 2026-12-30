import React, { useMemo, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

// Build a graceful symmetrical heart THREE.Shape centered around (0, 0)
function createHeartShape(scale = 1) {
  const s = new THREE.Shape();
  const x = 0;
  const y = 0;
  s.moveTo(x, y - 1.15 * scale);
  s.bezierCurveTo(
    x + 0.12 * scale, y - 1.05 * scale,
    x + 1.55 * scale, y - 0.18 * scale,
    x + 1.55 * scale, y + 0.65 * scale
  );
  s.bezierCurveTo(
    x + 1.55 * scale, y + 1.28 * scale,
    x + 0.92 * scale, y + 1.62 * scale,
    x + 0.42 * scale, y + 1.38 * scale
  );
  s.bezierCurveTo(
    x + 0.18 * scale, y + 1.26 * scale,
    x + 0.04 * scale, y + 1.02 * scale,
    x, y + 0.88 * scale
  );
  s.bezierCurveTo(
    x - 0.04 * scale, y + 1.02 * scale,
    x - 0.18 * scale, y + 1.26 * scale,
    x - 0.42 * scale, y + 1.38 * scale
  );
  s.bezierCurveTo(
    x - 0.92 * scale, y + 1.62 * scale,
    x - 1.55 * scale, y + 1.28 * scale,
    x - 1.55 * scale, y + 0.65 * scale
  );
  s.bezierCurveTo(
    x - 1.55 * scale, y - 0.18 * scale,
    x - 0.12 * scale, y - 1.05 * scale,
    x, y - 1.15 * scale
  );
  return s;
}

// Procedural velvet bump texture for realistic deep burgundy velvet sheen
function createVelvetTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const v = 96 + Math.floor(Math.random() * 68);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function seededRand(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function GoldDust({ isOpening }) {
  const pointsRef = useRef();
  const count = 130;

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 1.6 + seededRand(i + 1) * 3.8;
      const theta = seededRand(i + 201) * Math.PI * 2;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = (seededRand(i + 401) - 0.45) * 4.2;
      pos[i * 3 + 2] = Math.sin(theta) * r - 0.5;
      spd[i] = 0.25 + seededRand(i + 601) * 0.55;
    }
    return { positions: pos, speeds: spd };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const attr = pointsRef.current.geometry.attributes.position;
    const arr = attr.array;
    const t = state.clock.elapsedTime;
    const boost = isOpening ? 2.4 : 1;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += delta * speeds[i] * 0.28 * boost;
      arr[i * 3] += Math.sin(t * 0.6 + i) * delta * 0.08 * boost;
      if (arr[i * 3 + 1] > 2.8) arr[i * 3 + 1] = -2.2;
    }
    attr.needsUpdate = true;
    pointsRef.current.rotation.y += delta * (isOpening ? 0.22 : 0.06);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={isOpening ? '#FFF2C2' : '#D4AF37'}
        size={isOpening ? 0.085 : 0.052}
        transparent
        opacity={isOpening ? 0.96 : 0.72}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function LuxuryHeartBox({ isOpening, onOpenComplete, onClickBox, isMobile }) {
  const rootRef = useRef();
  const lidRef = useRef();
  const ribbonLeftRef = useRef();
  const ribbonRightRef = useRef();
  const bowGroupRef = useRef();
  const risingHeartRef = useRef();
  const innerLightRef = useRef();
  const glowOrbRef = useRef();
  const [hovered, setHovered] = useState(false);
  const { camera } = useThree();

  const velvetTex = useMemo(() => createVelvetTexture(), []);

  const baseGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createHeartShape(1.0), {
      depth: 0.76,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 5,
      curveSegments: 36,
    });
    g.center();
    return g;
  }, []);

  const lidGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createHeartShape(1.055), {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.07,
      bevelSegments: 5,
      curveSegments: 36,
    });
    g.center();
    return g;
  }, []);

  const trimGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createHeartShape(1.025), {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
      curveSegments: 36,
    });
    g.center();
    return g;
  }, []);

  const medallionGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createHeartShape(0.24), {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 24,
    });
    g.center();
    return g;
  }, []);

  const risingHeartGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createHeartShape(0.42), {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.055,
      bevelSegments: 5,
      curveSegments: 28,
    });
    g.center();
    return g;
  }, []);

  useEffect(() => {
    document.body.style.cursor = hovered && !isOpening ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; };
  }, [hovered, isOpening]);

  useEffect(() => {
    return () => {
      velvetTex.dispose();
      baseGeo.dispose();
      lidGeo.dispose();
      trimGeo.dispose();
      medallionGeo.dispose();
      risingHeartGeo.dispose();
    };
  }, [velvetTex, baseGeo, lidGeo, trimGeo, medallionGeo, risingHeartGeo]);

  // GSAP Opening Choreography
  useEffect(() => {
    if (!isOpening || !rootRef.current || !lidRef.current) return;

    const tl = gsap.timeline({
      onComplete: () => {
        if (onOpenComplete) onOpenComplete();
      },
    });

    // 1. Slow zoom towards the box + center its angle
    tl.to(camera.position, {
      x: 0,
      y: isMobile ? 2.1 : 1.55,
      z: isMobile ? 7.2 : 4.5,
      duration: 1.35,
      ease: 'power2.inOut',
    }, 0);

    tl.to(rootRef.current.rotation, {
      x: 0.12,
      y: 0,
      duration: 1.1,
      ease: 'power2.out',
    }, 0);

    // 2. Untie ribbon loops & slide bow outward
    if (ribbonLeftRef.current && ribbonRightRef.current && bowGroupRef.current) {
      tl.to(ribbonLeftRef.current.position, {
        x: -1.4,
        y: 0.5,
        duration: 0.9,
        ease: 'power2.in',
      }, 0.45);
      tl.to(ribbonLeftRef.current.rotation, {
        z: 0.85,
        duration: 0.9,
        ease: 'power2.in',
      }, 0.45);
      tl.to(ribbonRightRef.current.position, {
        x: 1.4,
        y: 0.5,
        duration: 0.9,
        ease: 'power2.in',
      }, 0.45);
      tl.to(ribbonRightRef.current.rotation, {
        z: -0.85,
        duration: 0.9,
        ease: 'power2.in',
      }, 0.45);
      tl.to(bowGroupRef.current.scale, {
        x: 0.01,
        y: 0.01,
        z: 0.01,
        duration: 0.55,
        ease: 'power2.in',
      }, 0.9);
    }

    // 3. Open the lid smoothly backwards & lift up
    tl.to(lidRef.current.position, {
      y: 1.48,
      z: -1.25,
      duration: 1.3,
      ease: 'power3.inOut',
    }, 0.95);
    tl.to(lidRef.current.rotation, {
      x: -1.52,
      duration: 1.3,
      ease: 'power3.inOut',
    }, 0.95);

    // 4. Golden light beams burst from inside
    if (innerLightRef.current) {
      tl.to(innerLightRef.current, {
        intensity: 14,
        duration: 1.1,
        ease: 'power2.out',
      }, 1.05);
    }
    if (glowOrbRef.current) {
      tl.to(glowOrbRef.current.scale, {
        x: 3.4,
        y: 3.4,
        z: 3.4,
        duration: 1.5,
        ease: 'power2.out',
      }, 1.05);
      tl.to(glowOrbRef.current.material, {
        opacity: 0.72,
        duration: 0.9,
        ease: 'power2.out',
      }, 1.05);
    }

    // 5. Glowing golden heart rises from the box
    if (risingHeartRef.current) {
      tl.to(risingHeartRef.current.position, {
        y: 1.68,
        duration: 1.4,
        ease: 'power2.out',
      }, 1.2);
      tl.to(risingHeartRef.current.scale, {
        x: 1.35,
        y: 1.35,
        z: 1.35,
        duration: 1.3,
        ease: 'back.out(1.4)',
      }, 1.2);
    }

    // 6. Final cinematic zoom toward the glowing heart
    tl.to(camera.position, {
      y: isMobile ? 2.25 : 1.7,
      z: isMobile ? 5.6 : 3.3,
      duration: 0.95,
      ease: 'power2.in',
    }, 2.15);

    return () => {
      tl.kill();
    };
  }, [isOpening, camera, onOpenComplete, isMobile]);

  // Subtle idle float & breathing sheen
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const baseScale = isMobile ? 0.68 : 1;
    if (rootRef.current && !isOpening) {
      rootRef.current.position.y = Math.sin(t * 1.15) * 0.08 + (isMobile ? 0.08 : 0.05);
      rootRef.current.rotation.y = Math.sin(t * 0.48) * 0.24;
      rootRef.current.rotation.x = 0.08 + Math.sin(t * 0.7) * 0.03;
      const targetScale = hovered ? baseScale * 1.045 : baseScale;
      rootRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
    }
    if (risingHeartRef.current && isOpening) {
      risingHeartRef.current.rotation.y += 0.025;
    }
  });

  const velvetMatProps = {
    color: '#63142E',
    roughness: 0.86,
    metalness: 0.12,
    bumpMap: velvetTex,
    bumpScale: 0.028,
    sheen: 0.95,
    sheenRoughness: 0.65,
    sheenColor: new THREE.Color('#B23A58'),
  };

  const goldMatProps = {
    color: '#D4AF37',
    metalness: 0.88,
    roughness: 0.22,
    emissive: '#5A420E',
    emissiveIntensity: 0.18,
  };

  const ribbonMatProps = {
    color: '#DFBE5A',
    metalness: 0.72,
    roughness: 0.28,
    emissive: '#4D3809',
    emissiveIntensity: 0.15,
  };

  return (
    <group
      ref={rootRef}
      rotation={[0.1, -0.18, 0]}
      onClick={(e) => {
        e.stopPropagation();
        if (!isOpening && onClickBox) onClickBox();
      }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Box base rotated flat like a luxury tabletop gift box */}
      <group rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.22, 0]}>
        <mesh geometry={baseGeo} castShadow receiveShadow>
          <meshPhysicalMaterial {...velvetMatProps} />
        </mesh>

        {/* Gold rim trim around top edge of base */}
        <mesh geometry={trimGeo} position={[0, 0, 0.36]}>
          <meshStandardMaterial {...goldMatProps} />
        </mesh>

        {/* Vertical satin ribbon band around base */}
        <mesh position={[0, 0.12, 0.0]} castShadow>
          <boxGeometry args={[0.26, 3.02, 0.95]} />
          <meshStandardMaterial {...ribbonMatProps} />
        </mesh>

        {/* Horizontal satin ribbon band around base */}
        <mesh position={[0, 0.18, 0.0]} castShadow>
          <boxGeometry args={[3.26, 0.24, 0.95]} />
          <meshStandardMaterial {...ribbonMatProps} />
        </mesh>
      </group>

      {/* Inner warm golden light orb (expands as box opens) */}
      <pointLight
        ref={innerLightRef}
        position={[0, 0.3, 0]}
        color="#FFE29A"
        intensity={0.35}
        distance={7}
      />
      <mesh ref={glowOrbRef} position={[0, 0.18, 0]} scale={[0.2, 0.2, 0.2]}>
        <sphereGeometry args={[0.55, 24, 24]} />
        <meshBasicMaterial
          color="#FFE9B5"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Rising glowing golden heart inside box */}
      <mesh
        ref={risingHeartRef}
        geometry={risingHeartGeo}
        position={[0, -0.08, 0]}
        scale={[0.25, 0.25, 0.25]}
      >
        <meshStandardMaterial
          color="#F5D77A"
          emissive="#D4AF37"
          emissiveIntensity={1.6}
          metalness={0.85}
          roughness={0.14}
        />
      </mesh>

      {/* Lid group */}
      <group ref={lidRef} position={[0, 0.28, 0]}>
        <group rotation={[-Math.PI / 2, 0, 0]}>
          <mesh geometry={lidGeo} castShadow receiveShadow>
            <meshPhysicalMaterial {...velvetMatProps} color="#58152D" />
          </mesh>

          {/* Champagne gold bevel trim under lid */}
          <mesh geometry={trimGeo} position={[0, 0, -0.15]}>
            <meshStandardMaterial {...goldMatProps} />
          </mesh>

          {/* Satin ribbon cross on lid */}
          <mesh position={[0, 0.12, 0.04]} castShadow>
            <boxGeometry args={[0.26, 3.16, 0.36]} />
            <meshStandardMaterial {...ribbonMatProps} />
          </mesh>
          <mesh position={[0, 0.18, 0.04]} castShadow>
            <boxGeometry args={[3.42, 0.24, 0.36]} />
            <meshStandardMaterial {...ribbonMatProps} />
          </mesh>
        </group>

        {/* Luxury golden ribbon bow */}
        <group ref={bowGroupRef} position={[0, 0.24, -0.05]}>
          {/* Left loop */}
          <mesh ref={ribbonLeftRef} position={[-0.36, 0.16, 0]} rotation={[0.25, 0.2, 0.45]} castShadow>
            <torusGeometry args={[0.28, 0.075, 14, 30]} />
            <meshStandardMaterial {...ribbonMatProps} />
          </mesh>
          {/* Right loop */}
          <mesh ref={ribbonRightRef} position={[0.36, 0.16, 0]} rotation={[0.25, -0.2, -0.45]} castShadow>
            <torusGeometry args={[0.28, 0.075, 14, 30]} />
            <meshStandardMaterial {...ribbonMatProps} />
          </mesh>
          {/* Ribbon tails */}
          <mesh position={[-0.22, 0.02, 0.38]} rotation={[1.38, 0.15, 0.35]}>
            <boxGeometry args={[0.16, 0.56, 0.03]} />
            <meshStandardMaterial {...ribbonMatProps} />
          </mesh>
          <mesh position={[0.22, 0.02, 0.38]} rotation={[1.38, -0.15, -0.35]}>
            <boxGeometry args={[0.16, 0.56, 0.03]} />
            <meshStandardMaterial {...ribbonMatProps} />
          </mesh>
          {/* Golden heart medallion centerpiece */}
          <mesh geometry={medallionGeo} position={[0, 0.12, 0.08]} rotation={[-0.35, 0, 0]}>
            <meshStandardMaterial
              color="#EAD7A1"
              metalness={0.94}
              roughness={0.14}
              emissive="#A67C23"
              emissiveIntensity={0.35}
            />
          </mesh>
        </group>
      </group>

      {/* Soft contact pedestal glow beneath box */}
      <mesh position={[0, -0.78, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.3, 48]} />
        <meshBasicMaterial
          color="#D4AF37"
          transparent
          opacity={0.08}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function GiftBoxScene({ isOpening, onOpenComplete, onClickBox }) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= 640
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const fallbackUI = (
    <div
      onClick={onClickBox}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        filter: 'drop-shadow(0 20px 35px rgba(0,0,0,0.55))',
      }}
    >
      <svg viewBox="0 0 220 200" width={isMobile ? '155' : '220'} height={isMobile ? '142' : '200'}>
        <defs>
          <linearGradient id="fallbackVelvet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7C1E3F" />
            <stop offset="55%" stopColor="#58152D" />
            <stop offset="100%" stopColor="#24131B" />
          </linearGradient>
          <linearGradient id="fallbackGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EAD7A1" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#B08D57" />
          </linearGradient>
        </defs>
        <path
          d="M110 180 C100 170 20 120 20 68 C20 36 46 18 74 22 C92 25 104 38 110 50 C116 38 128 25 146 22 C174 18 200 36 200 68 C200 120 120 170 110 180 Z"
          fill="url(#fallbackVelvet)"
          stroke="url(#fallbackGold)"
          strokeWidth="3.5"
        />
        <rect x="99" y="45" width="22" height="130" fill="url(#fallbackGold)" opacity="0.92" />
        <rect x="22" y="84" width="176" height="18" fill="url(#fallbackGold)" opacity="0.92" />
        <circle cx="110" cy="93" r="16" fill="#EAD7A1" stroke="#B08D57" strokeWidth="2" />
      </svg>
    </div>
  );

  return (
    <SceneErrorBoundary fallback={fallbackUI}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 4,
          overflow: 'visible',
        }}
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, isMobile ? 2.65 : 2.35, isMobile ? 9.2 : 6.8], fov: isMobile ? 40 : 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ width: '100%', height: '100%', display: 'block' }}
        >
          <ambientLight intensity={0.52} color="#FFF0DC" />
          <directionalLight
            position={[4, 6.5, 5]}
            intensity={2.2}
            color="#FFF3DC"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight position={[-4, 3, -3]} intensity={1.1} color="#F2C6CC" />
          <pointLight position={[0, -1.8, 2.6]} intensity={1.0} color="#D4AF37" />

          <LuxuryHeartBox
            isOpening={isOpening}
            onOpenComplete={onOpenComplete}
            onClickBox={onClickBox}
            isMobile={isMobile}
          />
          <GoldDust isOpening={isOpening} />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
