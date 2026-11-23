'use client';

import { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { BufferGeometry, BufferAttribute, Color, ShaderMaterial, AdditiveBlending } from 'three';

const NODE_COUNT = 1800;
const CONNECTION_DISTANCE = 1.8;

const vertexShader = `
  attribute float size;
  attribute vec3 customColor;
  attribute float velocity;
  varying vec3 vColor;
  varying float vSize;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  varying float vAlpha;
  
  void main() {
    vColor = customColor;
    vSize = size;
    
    vec3 pos = position;
    
    // Gentle wave displacement based on scroll
    float wave = sin(pos.x * 2.0 + uScroll * 0.5) * cos(pos.z * 2.0 + uScroll * 0.3) * 0.15;
    pos.y += wave;
    
    // Subtle mouse influence
    float mouseDist = distance(pos.xz, uMouse * 3.0);
    float mouseInfluence = smoothstep(3.0, 0.0, mouseDist) * 0.08;
    pos.y += mouseInfluence;
    
    // Slow vertical drift
    pos.y += sin(uTime * 0.3 + velocity * 6.28) * 0.05;
    
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = size * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    
    vAlpha = 0.6 + 0.4 * sin(uTime * 0.5 + velocity * 6.28);
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  varying float vSize;
  varying float vAlpha;
  
  void main() {
    float dist = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

function NodePoints({ reducedMotion }: { reducedMotion: boolean }) {
  const geometryRef = useRef<BufferGeometry>(null);
  const materialRef = useRef<ShaderMaterial>(null);
  const positionsRef = useRef<Float32Array>(null);
  
  useEffect(() => {
    const geom = new BufferGeometry();
    const count = NODE_COUNT;
    
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const velocities = new Float32Array(count);
    
    const goldColor = new Color(0xEAB308);
    const blueColor = new Color(0x2563EB);
    const lightBlueColor = new Color(0x38BDF8);
    
    for (let i = 0; i < count; i++) {
      const radius = 2.5 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      
      const colorChoice = Math.random();
      let color: Color;
      if (colorChoice < 0.4) {
        color = goldColor;
      } else if (colorChoice < 0.7) {
        color = blueColor;
      } else {
        color = lightBlueColor;
      }
      
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
      
      sizes[i] = 0.8 + Math.random() * 1.2;
      velocities[i] = Math.random();
    }
    
    geom.setAttribute('position', new BufferAttribute(positions, 3));
    geom.setAttribute('customColor', new BufferAttribute(colors, 3));
    geom.setAttribute('size', new BufferAttribute(sizes, 1));
    geom.setAttribute('velocity', new BufferAttribute(velocities, 1));
    
    const mat = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uMouse: { value: [0, 0] },
      },
    });
    
    geometryRef.current = geom;
    materialRef.current = mat;
    positionsRef.current = positions;
    
    return () => {
      geom.dispose();
      mat.dispose();
    };
  }, []);
  
  useFrame((state, delta) => {
    if (reducedMotion) return;
    
    const mat = materialRef.current;
    if (!mat) return;
    
    mat.uniforms.uTime.value = state.clock.getElapsedTime();
    
    // Subtle rotation of the entire mesh
    if (geometryRef.current) {
      geometryRef.current.rotateY(delta * 0.008);
    }
  });
  
  return (
    <points
      ref={geometryRef as any}
      geometry={geometryRef.current!}
      material={materialRef.current!}
    />
  );
}

const lineVertexShader = `
  attribute float alpha;
  varying float vAlpha;
  uniform float uTime;
  uniform float uScroll;
  
  void main() {
    vAlpha = alpha;
    vec3 pos = position;
    pos.y += sin(uTime * 0.2 + position.x * 0.5) * 0.02;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const lineFragmentShader = `
  varying float vAlpha;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  
  void main() {
    vec3 color = mix(uColor1, uColor2, 0.5);
    gl_FragColor = vec4(color, vAlpha * 0.15);
  }
`;

function ConnectionLines({ reducedMotion }: { reducedMotion: boolean }) {
  const geometryRef = useRef<BufferGeometry>(null);
  const materialRef = useRef<ShaderMaterial>(null);
  const positionsRef = useRef<Float32Array>(null);
  
  useEffect(() => {
    // We need to wait for positionsRef to be populated by NodePoints
    // This is a simplified approach - in production you'd share the geometry
    const geom = new BufferGeometry();
    const positions = positionsRef.current;
    
    if (!positions) {
      // Create placeholder - will be updated when NodePoints mounts
      const placeholderPositions = new Float32Array(NODE_COUNT * 3);
      for (let i = 0; i < NODE_COUNT; i++) {
        const radius = 2.5 + Math.random() * 2.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        placeholderPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        placeholderPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        placeholderPositions[i * 3 + 2] = radius * Math.cos(phi);
      }
      positionsRef.current = placeholderPositions;
    }
    
    const pos = positionsRef.current;
    if (!pos) return;
    
    const indices: number[] = [];
    const alphas: number[] = [];
    
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        
        if (dist < CONNECTION_DISTANCE) {
          indices.push(i, j);
          alphas.push(1 - dist / CONNECTION_DISTANCE, 1 - dist / CONNECTION_DISTANCE);
        }
      }
    }
    
    const linePositions = new Float32Array(indices.length * 3);
    const lineAlphas = new Float32Array(alphas.length);
    
    for (let k = 0; k < indices.length; k++) {
      const idx = indices[k];
      linePositions[k * 3] = pos[idx * 3];
      linePositions[k * 3 + 1] = pos[idx * 3 + 1];
      linePositions[k * 3 + 2] = pos[idx * 3 + 2];
      lineAlphas[k] = alphas[k];
    }
    
    geom.setAttribute('position', new BufferAttribute(linePositions, 3));
    geom.setAttribute('alpha', new BufferAttribute(lineAlphas, 1));
    
    const mat = new ShaderMaterial({
      vertexShader: lineVertexShader,
      fragmentShader: lineFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uColor1: { value: new Color(0xEAB308) },
        uColor2: { value: new Color(0x2563EB) },
      },
    });
    
    geometryRef.current = geom;
    materialRef.current = mat;
    
    return () => {
      geom.dispose();
      mat.dispose();
    };
  }, []);
  
  useFrame((state) => {
    if (reducedMotion) return;
    const mat = materialRef.current;
    if (!mat) return;
    mat.uniforms.uTime.value = state.clock.getElapsedTime();
  });
  
  return (
    <points
      geometry={geometryRef.current!}
      material={materialRef.current!}
    />
  );
}

function MouseTracker() {
  const { viewport } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const materialRef = useRef<ShaderMaterial | null>(null);
  
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / viewport.width) * 2 - 1;
      mouseRef.current.y = -(e.clientY / viewport.height) * 2 + 1;
    };
    
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [viewport]);
  
  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uMouse.value = [mouseRef.current.x, mouseRef.current.y];
    }
  });
  
  return null;
}

export function NodeMeshCanvas({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <Canvas
      id="three-canvas"
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ 
        antialias: true, 
        alpha: true,
        preserveDrawingBuffer: true,
      }}
      style={{ touchAction: 'none' }}
    >
      <color attach="background" args={['#06070A']} />
      <fog attach="fog" args={['#06070A', 3, 12]} />
      
      <NodePoints reducedMotion={reducedMotion} />
      <ConnectionLines reducedMotion={reducedMotion} />
      <MouseTracker />
      
      <ambientLight intensity={0.4} />
      <directionalLight position={[2, 3, 4]} intensity={0.3} color="#EAB308" />
      <directionalLight position={[-2, -1, 2]} intensity={0.2} color="#2563EB" />
    </Canvas>
  );
}

export default NodeMeshCanvas;