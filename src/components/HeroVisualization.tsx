'use client';

import { useEffect, useState } from 'react';

interface HeroVisualizationProps {
  className?: string;
  style?: React.CSSProperties;
}

export function HeroVisualization({ className = '', style = {} }: HeroVisualizationProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div 
        className={className}
        style={{
          ...style,
          width: '100%',
          aspectRatio: '1 / 1',
          minHeight: '380px',
          maxHeight: '520px',
          background: 'transparent',
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <svg
      className={`${className} hero-viz-svg`}
      style={{
        ...style,
        width: '100%',
        height: '100%',
        maxHeight: '520px',
        display: 'block',
      }}
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      role="img"
      aria-label="Animated data science visualization with neural network, charts, and metrics"
    >
      <defs>
        {/* Gradients */}
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#050505" />
          <stop offset="100%" stopColor="#0A0A0A" />
        </linearGradient>
        
        <linearGradient id="connGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.2" />
        </linearGradient>
        
        <linearGradient id="connGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
        </linearGradient>
        
        <linearGradient id="areaGrad1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
        </linearGradient>
        
        <linearGradient id="areaGrad2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
        </linearGradient>
        
        <radialGradient id="nodeGradInput" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00FFFF" />
          <stop offset="70%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#06B6D4" />
        </radialGradient>
        
        <radialGradient id="nodeGradHidden" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="70%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#0D9488" />
        </radialGradient>
        
        <radialGradient id="nodeGradOutput" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="70%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#CA8A04" />
        </radialGradient>
        
        <radialGradient id="glowGradCyan" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.6" />
          <stop offset="70%" stopColor="#06B6D4" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
        </radialGradient>
        
        <radialGradient id="glowGradTeal" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.5" />
          <stop offset="70%" stopColor="#14B8A6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
        </radialGradient>
        
        <radialGradient id="glowGradGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.6" />
          <stop offset="70%" stopColor="#EAB308" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#EAB308" stopOpacity="0" />
        </radialGradient>
        
        <radialGradient id="glowGradEmerald" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.5" />
          <stop offset="70%" stopColor="#10B981" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        
        <radialGradient id="glowGradPurple" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.5" />
          <stop offset="70%" stopColor="#7C3AED" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
        
        {/* Filters */}
        <filter id="glowCyan" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        
        <filter id="glowTeal" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        
        <filter id="glowGold" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        
        <filter id="glowEmerald" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        
        <filter id="glowPurple" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        
        <filter id="dropShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feOffset dx="0" dy="2" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      
      {/* Background */}
      <rect width="400" height="400" fill="url(#bgGrad)" />
      
      {/* Subtle grid pattern */}
      <g stroke="rgba(6, 182, 212, 0.03)" strokeWidth="0.5" opacity="0.5">
        <line x1="0" y1="0" x2="400" y2="0" />
        <line x1="0" y1="50" x2="400" y2="50" />
        <line x1="0" y1="100" x2="400" y2="100" />
        <line x1="0" y1="150" x2="400" y2="150" />
        <line x1="0" y1="200" x2="400" y2="200" />
        <line x1="0" y1="250" x2="400" y2="250" />
        <line x1="0" y1="300" x2="400" y2="300" />
        <line x1="0" y1="350" x2="400" y2="350" />
        <line x1="0" y1="400" x2="400" y2="400" />
        <line x1="0" y1="0" x2="0" y2="400" />
        <line x1="50" y1="0" x2="50" y2="400" />
        <line x1="100" y1="0" x2="100" y2="400" />
        <line x1="150" y1="0" x2="150" y2="400" />
        <line x1="200" y1="0" x2="200" y2="400" />
        <line x1="250" y1="0" x2="250" y2="400" />
        <line x1="300" y1="0" x2="300" y2="400" />
        <line x1="350" y1="0" x2="350" y2="400" />
        <line x1="400" y1="0" x2="400" y2="400" />
      </g>
      
      {/* Floating Orbs */}
      <g filter="url(#glowCyan)" opacity="0.15">
        <circle cx="80" cy="80" r="120">
          <animate attributeName="r" values="100;130;100" dur="8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.1;0.2;0.1" dur="8s" repeatCount="indefinite" />
        </circle>
        <circle cx="320" cy="80" r="100">
          <animate attributeName="r" values="80;110;80" dur="10s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.08;0.15;0.08" dur="10s" repeatCount="indefinite" />
        </circle>
        <circle cx="350" cy="320" r="90">
          <animate attributeName="r" values="70;100;70" dur="12s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.06;0.12;0.06" dur="12s" repeatCount="indefinite" />
        </circle>
        <circle cx="50" cy="350" r="80">
          <animate attributeName="r" values="60;90;60" dur="9s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.05;0.1;0.05" dur="9s" repeatCount="indefinite" />
        </circle>
      </g>
      
      {/* Neural Network Connections */}
      <g strokeWidth="0.6" strokeLinecap="round" opacity="0.35">
        {/* Input to Hidden 1 */}
        <g stroke="url(#connGrad1)">
          <line x1="60" y1="60" x2="160" y2="40" />
          <line x1="60" y1="60" x2="160" y2="65" />
          <line x1="60" y1="60" x2="160" y2="90" />
          <line x1="60" y1="160" x2="160" y2="40" />
          <line x1="60" y1="160" x2="160" y2="65" />
          <line x1="60" y1="160" x2="160" y2="90" />
          <line x1="60" y1="260" x2="160" y2="40" />
          <line x1="60" y1="260" x2="160" y2="65" />
          <line x1="60" y1="260" x2="160" y2="90" />
        </g>
        
        {/* Hidden 1 to Hidden 2 */}
        <g stroke="url(#connGrad2)">
          <line x1="160" y1="40" x2="260" y2="55" />
          <line x1="160" y1="65" x2="260" y2="80" />
          <line x1="160" y1="90" x2="260" y2="105" />
          <line x1="160" y1="40" x2="260" y2="145" />
          <line x1="160" y1="65" x2="260" y2="170" />
          <line x1="160" y1="90" x2="260" y2="195" />
        </g>
        
        {/* Hidden 2 to Output */}
        <g stroke="url(#connGrad1)">
          <line x1="260" y1="55" x2="350" y2="90" />
          <line x1="260" y1="80" x2="350" y2="130" />
          <line x1="260" y1="105" x2="350" y2="170" />
          <line x1="260" y1="145" x2="350" y2="90" />
          <line x1="260" y1="170" x2="350" y2="130" />
          <line x1="260" y1="195" x2="350" y2="170" />
        </g>
      </g>
      
      {/* Flowing Particles on Connections */}
      <g>
        {/* Particle 1 - Input to Hidden 1 */}
        <circle r="3" fill="#00FFFF" filter="url(#glowCyan)">
          <animateMotion path="M60,60 Q110,52 160,40" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite" />
          <animate attributeName="r" values="2;4;2" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle r="3" fill="#00FFFF" filter="url(#glowCyan)">
          <animateMotion path="M60,160 Q110,112 160,65" dur="3.5s" repeatCount="indefinite" begin="0.5s" />
          <animate attributeName="opacity" values="0;1;0" dur="3.5s" repeatCount="indefinite" />
          <animate attributeName="r" values="2;4;2" dur="3.5s" repeatCount="indefinite" />
        </circle>
        
        {/* Particle 2 - Hidden 1 to Hidden 2 */}
        <circle r="2.5" fill="#06FFE0" filter="url(#glowTeal)">
          <animateMotion path="M160,65 Q210,72 260,80" dur="2.8s" repeatCount="indefinite" begin="0.3s" />
          <animate attributeName="opacity" values="0;1;0" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="r" values="1.5;3;1.5" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle r="2.5" fill="#06FFE0" filter="url(#glowTeal)">
          <animateMotion path="M160,90 Q210,97 260,105" dur="3.2s" repeatCount="indefinite" begin="0.8s" />
          <animate attributeName="opacity" values="0;1;0" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="r" values="1.5;3;1.5" dur="3.2s" repeatCount="indefinite" />
        </circle>
        
        {/* Particle 3 - Hidden 2 to Output */}
        <circle r="2.5" fill="#F59E0B" filter="url(#glowGold)">
          <animateMotion path="M260,55 Q305,72 350,90" dur="2.5s" repeatCount="indefinite" begin="0.2s" />
          <animate attributeName="opacity" values="0;1;0" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="r" values="1.5;3;1.5" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle r="2.5" fill="#F59E0B" filter="url(#glowGold)">
          <animateMotion path="M260,145 Q305,117 350,90" dur="3s" repeatCount="indefinite" begin="1s" />
          <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite" />
          <animate attributeName="r" values="1.5;3;1.5" dur="3s" repeatCount="indefinite" />
        </circle>
      </g>
      
      {/* Neural Network Nodes */}
      <g>
        {/* Input Layer */}
        <g transform="translate(60, 60)">
          <circle className="viz-node" r="14" fill="url(#nodeGradInput)" filter="url(#glowCyan)">
            <animate attributeName="r" values="14;17;14" dur="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" repeatCount="indefinite" />
          </circle>
        </g>
        <g transform="translate(60, 160)">
          <circle className="viz-node" r="14" fill="url(#nodeGradInput)" filter="url(#glowCyan)">
            <animate attributeName="r" values="14;17;14" dur="3s" repeatCount="indefinite" begin="0.1s" />
            <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" repeatCount="indefinite" begin="0.1s" />
          </circle>
        </g>
        <g transform="translate(60, 260)">
          <circle className="viz-node" r="14" fill="url(#nodeGradInput)" filter="url(#glowCyan)">
            <animate attributeName="r" values="14;17;14" dur="3s" repeatCount="indefinite" begin="0.2s" />
            <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" repeatCount="indefinite" begin="0.2s" />
          </circle>
        </g>
        
        {/* Hidden Layer 1 */}
        <g transform="translate(160, 40)">
          <circle className="viz-node" r="12" fill="url(#nodeGradHidden)" filter="url(#glowTeal)">
            <animate attributeName="r" values="12;15;12" dur="2.8s" repeatCount="indefinite" begin="0.3s" />
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2.8s" repeatCount="indefinite" begin="0.3s" />
          </circle>
        </g>
        <g transform="translate(160, 65)">
          <circle className="viz-node" r="12" fill="url(#nodeGradHidden)" filter="url(#glowTeal)">
            <animate attributeName="r" values="12;15;12" dur="2.8s" repeatCount="indefinite" begin="0.4s" />
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2.8s" repeatCount="indefinite" begin="0.4s" />
          </circle>
        </g>
        <g transform="translate(160, 90)">
          <circle className="viz-node" r="12" fill="url(#nodeGradHidden)" filter="url(#glowTeal)">
            <animate attributeName="r" values="12;15;12" dur="2.8s" repeatCount="indefinite" begin="0.5s" />
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2.8s" repeatCount="indefinite" begin="0.5s" />
          </circle>
        </g>
        
        {/* Hidden Layer 2 */}
        <g transform="translate(260, 55)">
          <circle className="viz-node" r="12" fill="url(#nodeGradHidden)" filter="url(#glowTeal)">
            <animate attributeName="r" values="12;15;12" dur="3s" repeatCount="indefinite" begin="0.6s" />
            <animate attributeName="opacity" values="0.7;1;0.7" dur="3s" repeatCount="indefinite" begin="0.6s" />
          </circle>
        </g>
        <g transform="translate(260, 80)">
          <circle className="viz-node" r="12" fill="url(#nodeGradHidden)" filter="url(#glowTeal)">
            <animate attributeName="r" values="12;15;12" dur="3s" repeatCount="indefinite" begin="0.7s" />
            <animate attributeName="opacity" values="0.7;1;0.7" dur="3s" repeatCount="indefinite" begin="0.7s" />
          </circle>
        </g>
        <g transform="translate(260, 105)">
          <circle className="viz-node" r="12" fill="url(#nodeGradHidden)" filter="url(#glowTeal)">
            <animate attributeName="r" values="12;15;12" dur="3s" repeatCount="indefinite" begin="0.8s" />
            <animate attributeName="opacity" values="0.7;1;0.7" dur="3s" repeatCount="indefinite" begin="0.8s" />
          </circle>
        </g>
        <g transform="translate(260, 145)">
          <circle className="viz-node" r="12" fill="url(#nodeGradHidden)" filter="url(#glowTeal)">
            <animate attributeName="r" values="12;15;12" dur="3s" repeatCount="indefinite" begin="0.9s" />
            <animate attributeName="opacity" values="0.7;1;0.7" dur="3s" repeatCount="indefinite" begin="0.9s" />
          </circle>
        </g>
        <g transform="translate(260, 170)">
          <circle className="viz-node" r="12" fill="url(#nodeGradHidden)" filter="url(#glowTeal)">
            <animate attributeName="r" values="12;15;12" dur="3s" repeatCount="indefinite" begin="1.0s" />
            <animate attributeName="opacity" values="0.7;1;0.7" dur="3s" repeatCount="indefinite" begin="1.0s" />
          </circle>
        </g>
        <g transform="translate(260, 195)">
          <circle className="viz-node" r="12" fill="url(#nodeGradHidden)" filter="url(#glowTeal)">
            <animate attributeName="r" values="12;15;12" dur="3s" repeatCount="indefinite" begin="1.1s" />
            <animate attributeName="opacity" values="0.7;1;0.7" dur="3s" repeatCount="indefinite" begin="1.1s" />
          </circle>
        </g>
        
        {/* Output Layer */}
        <g transform="translate(350, 90)">
          <circle className="viz-node" r="16" fill="url(#nodeGradOutput)" filter="url(#glowGold)">
            <animate attributeName="r" values="16;20;16" dur="3.5s" repeatCount="indefinite" begin="1.2s" />
            <animate attributeName="opacity" values="0.8;1;0.8" dur="3.5s" repeatCount="indefinite" begin="1.2s" />
          </circle>
        </g>
        <g transform="translate(350, 170)">
          <circle className="viz-node" r="16" fill="url(#nodeGradOutput)" filter="url(#glowGold)">
            <animate attributeName="r" values="16;20;16" dur="3.5s" repeatCount="indefinite" begin="1.3s" />
            <animate attributeName="opacity" values="0.8;1;0.8" dur="3.5s" repeatCount="indefinite" begin="1.3s" />
          </circle>
        </g>
      </g>
      
      {/* Floating Math Symbols */}
      <g font-family="var(--font-mono)" font-size="20" font-weight="300" opacity="0.12">
        <text x="40" y="50">Σ
          <animate attributeName="opacity" values="0;0.15;0" dur="8s" repeatCount="indefinite" />
          <animate attributeName="transform" values="translate(0,0);translate(15,-15);translate(0,0)" dur="8s" repeatCount="indefinite" />
        </text>
        <text x="340" y="40">∫
          <animate attributeName="opacity" values="0;0.12;0" dur="8s" repeatCount="indefinite" begin="0.5s" />
          <animate attributeName="transform" values="translate(0,0);translate(-15,-10);translate(0,0)" dur="8s" repeatCount="indefinite" begin="0.5s" />
        </text>
        <text x="360" y="280">∂
          <animate attributeName="opacity" values="0;0.1;0" dur="8s" repeatCount="indefinite" begin="1s" />
          <animate attributeName="transform" values="translate(0,0);translate(-15,10);translate(0,0)" dur="8s" repeatCount="indefinite" begin="1s" />
        </text>
        <text x="30" y="360">∇
          <animate attributeName="opacity" values="0;0.12;0" dur="8s" repeatCount="indefinite" begin="1.5s" />
          <animate attributeName="transform" values="translate(0,0);translate(15,10);translate(0,0)" dur="8s" repeatCount="indefinite" begin="1.5s" />
        </text>
        <text x="50" y="300">μ
          <animate attributeName="opacity" values="0;0.1;0" dur="8s" repeatCount="indefinite" begin="2s" />
          <animate attributeName="transform" values="translate(0,0);translate(10,-10);translate(0,0)" dur="8s" repeatCount="indefinite" begin="2s" />
        </text>
        <text x="330" y="340">σ
          <animate attributeName="opacity" values="0;0.12;0" dur="8s" repeatCount="indefinite" begin="2.5s" />
          <animate attributeName="transform" values="translate(0,0);translate(-15,10);translate(0,0)" dur="8s" repeatCount="indefinite" begin="2.5s" />
        </text>
        <text x="200" y="30">θ
          <animate attributeName="opacity" values="0;0.1;0" dur="8s" repeatCount="indefinite" begin="3s" />
          <animate attributeName="transform" values="translate(0,0);translate(15,-5);translate(0,0)" dur="8s" repeatCount="indefinite" begin="3s" />
        </text>
        <text x="380" y="200">λ
          <animate attributeName="opacity" values="0;0.12;0" dur="8s" repeatCount="indefinite" begin="3.5s" />
          <animate attributeName="transform" values="translate(0,0);translate(-10,-15);translate(0,0)" dur="8s" repeatCount="indefinite" begin="3.5s" />
        </text>
      </g>
      
      {/* Mini Charts - Bottom Left */}
      <g transform="translate(40, 300)">
        <defs>
          <linearGradient id="chartArea1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M10,70 Q50,40 100,50 T190,30" fill="url(#chartArea1)" stroke="none" opacity="0.7" />
        <path d="M10,70 Q50,40 100,50 T190,30" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="190" cy="30" r="4" fill="#00FFFF" />
        <text x="95" y="95" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="600" fill="#06B6D4">LOSS ↓</text>
      </g>
      
      {/* Mini Charts - Bottom Right */}
      <g transform="translate(240, 300)">
        <defs>
          <linearGradient id="chartArea2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M10,60 Q50,50 100,40 T190,20" fill="url(#chartArea2)" stroke="none" opacity="0.7" />
        <path d="M10,60 Q50,50 100,40 T190,20" fill="none" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="190" cy="20" r="4" fill="#06FFE0" />
        <text x="95" y="95" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="600" fill="#14B8A6">ACCURACY ↑</text>
      </g>
      
      {/* Floating Metric Cards */}
      <g transform="translate(20, 100)">
        <rect x="0" y="0" width="150" height="70" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(6,182,212,0.15)" strokeWidth="1" />
        <rect x="0" y="0" width="150" height="3" rx="10" fill="#EAB308" />
        <text x="75" y="22" text-anchor="middle" font-family="var(--font-heading)" font-size="9" font-weight="600" fill="white">MAE</text>
        <text x="75" y="42" text-anchor="middle" font-family="var(--font-mono)" font-size="18" font-weight="700" fill="#EAB308">5.58</text>
        <text x="75" y="58" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="500" fill="#EAB308">▼ 78%</text>
        <path d="M10,55 Q40,45 75,50 T140,35" fill="none" stroke="#EAB308" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
        <circle cx="140" cy="35" r="3" fill="#EAB308" />
      </g>
      
      <g transform="translate(230, 100)">
        <rect x="0" y="0" width="150" height="70" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(20,184,166,0.15)" strokeWidth="1" />
        <rect x="0" y="0" width="150" height="3" rx="10" fill="#06FFE0" />
        <text x="75" y="22" text-anchor="middle" font-family="var(--font-heading)" font-size="9" font-weight="600" fill="white">MAPE</text>
        <text x="75" y="42" text-anchor="middle" font-family="var(--font-mono)" font-size="18" font-weight="700" fill="#06FFE0">4.41%</text>
        <text x="75" y="58" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="500" fill="#06FFE0">▼ 44%</text>
        <path d="M10,55 Q40,40 75,45 T140,30" fill="none" stroke="#06FFE0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
        <circle cx="140" cy="30" r="3" fill="#06FFE0" />
      </g>
      
      <g transform="translate(20, 180)">
        <rect x="0" y="0" width="150" height="70" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(16,185,129,0.15)" strokeWidth="1" />
        <rect x="0" y="0" width="150" height="3" rx="10" fill="#34D399" />
        <text x="75" y="22" text-anchor="middle" font-family="var(--font-heading)" font-size="9" font-weight="600" fill="white">ERROR RED.</text>
        <text x="75" y="42" text-anchor="middle" font-family="var(--font-mono)" font-size="18" font-weight="700" fill="#34D399">78%</text>
        <text x="75" y="58" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="500" fill="#34D399">▲ 15%</text>
        <path d="M10,55 Q40,35 75,40 T140,25" fill="none" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
        <circle cx="140" cy="25" r="3" fill="#34D399" />
      </g>
      
      <g transform="translate(230, 180)">
        <rect x="0" y="0" width="150" height="70" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(99,102,241,0.15)" strokeWidth="1" />
        <rect x="0" y="0" width="150" height="3" rx="10" fill="#818CF8" />
        <text x="75" y="22" text-anchor="middle" font-family="var(--font-heading)" font-size="9" font-weight="600" fill="white">R² SCORE</text>
        <text x="75" y="42" text-anchor="middle" font-family="var(--font-mono)" font-size="18" font-weight="700" fill="#818CF8">92.56%</text>
        <text x="75" y="58" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="500" fill="#818CF8">▲ 2.1%</text>
        <path d="M10,55 Q40,35 75,40 T140,20" fill="none" stroke="#818CF8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
        <circle cx="140" cy="20" r="3" fill="#818CF8" />
      </g>
    </svg>
  );
}

export default HeroVisualization;