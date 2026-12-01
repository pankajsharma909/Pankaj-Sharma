'use client';

import { useEffect, useRef, useState } from 'react';

export function TechBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    setMounted(true);
    const htmlTheme = document.documentElement.getAttribute('data-theme') as 'dark' | 'light' | null;
    if (htmlTheme) setTheme(htmlTheme);
    
    const handleThemeChange = () => {
      const t = document.documentElement.getAttribute('data-theme') as 'dark' | 'light' | null;
      if (t) setTheme(t);
    };
    window.addEventListener('scroll', handleThemeChange, { passive: true });
    return () => window.removeEventListener('scroll', handleThemeChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = 0;
    let height = 0;
    const canvasEl = canvas;
    const context = ctx;
    let time = 0;

    // Data Science Elements
    const scatterPoints: ScatterPoint[] = [];
    const lineCharts: LineChart[] = [];
    const neuralNodes: NeuralNode[] = [];
    const neuralLinks: NeuralLink[] = [];
    const matrixColumns: MatrixColumn[] = [];
    const formulaParticles: FormulaParticle[] = [];
    const decisionNodes: DecisionNode[] = [];
    const clusterCenters: ClusterCenter[] = [];
    const dataPoints: ClusterPoint[] = [];
    
    let mouseX = 0.5;
    let mouseY = 0.5;

    interface ScatterPoint {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      radius: number;
      color: string;
      opacity: number;
      velocityX: number;
      velocityY: number;
      label: string;
      pulsePhase: number;
    }

    interface LineChart {
      points: { x: number; y: number }[];
      color: string;
      opacity: number;
      phase: number;
      thickness: number;
      animatePhase: number;
    }

    interface NeuralNode {
      x: number;
      y: number;
      layer: number;
      radius: number;
      activation: number;
      bias: number;
      pulsePhase: number;
    }

    interface NeuralLink {
      from: number;
      to: number;
      weight: number;
      flow: number;
    }

    interface MatrixColumn {
      x: number;
      chars: { char: string; y: number; opacity: number; speed: number }[];
      color: string;
    }

    interface FormulaParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      formula: string;
      opacity: number;
      size: number;
      rotation: number;
      rotationSpeed: number;
      life: number;
      maxLife: number;
      color: string;
    }

    interface DecisionNode {
      x: number;
      y: number;
      level: number;
      feature: string;
      threshold: number;
      isLeaf: boolean;
      value: string;
      opacity: number;
      pulsePhase: number;
      children: number[];
      parent: number | null;
    }

    interface ClusterCenter {
      x: number;
      y: number;
      radius: number;
      color: string;
      pulsePhase: number;
      points: number[];
    }

    interface ClusterPoint {
      x: number;
      y: number;
      targetX: number;
      targetY: number;
      cluster: number;
      radius: number;
      opacity: number;
      velocityX: number;
      velocityY: number;
    }

    const colors = theme === 'dark' ? {
      bg: '#020305',
      grid: 'rgba(0, 200, 200, 0.03)',
      primary: '#00CCCC',
      secondary: '#22A8D8',
      accent: '#18B8C8',
      gold: '#D4A01C',
      emerald: '#0D9668',
      purple: '#8B44D6',
      orange: '#D65F14',
      red: '#CC3C3C',
      dim: 'rgba(0, 180, 180, 0.08)',
      text: 'rgba(0, 180, 180, 0.25)',
      textBright: 'rgba(0, 200, 200, 0.45)',
      scatter: ['#00CCCC', '#22A8D8', '#18B8C8', '#0D9668', '#D4A01C', '#8B44D6'],
      chart: ['#00CCCC', '#0D9668', '#D4A01C', '#8B44D6', '#D65F14'],
      matrix: ['#00CCCC', '#22A8D8', '#18B8C8'],
    } : {
      bg: '#E8EDF2',
      grid: 'rgba(6, 120, 150, 0.05)',
      primary: '#067A92',
      secondary: '#0590A8',
      accent: '#1898A8',
      gold: '#A07004',
      emerald: '#047854',
      purple: '#6B28B8',
      orange: '#C8480A',
      red: '#B82626',
      dim: 'rgba(6, 120, 150, 0.1)',
      text: 'rgba(6, 120, 150, 0.35)',
      textBright: 'rgba(6, 140, 170, 0.55)',
      scatter: ['#067A92', '#0590A8', '#1898A8', '#047854', '#A07004', '#6B28B8'],
      chart: ['#067A92', '#047854', '#A07004', '#6B28B8', '#C8480A'],
      matrix: ['#067A92', '#0590A8', '#1898A8'],
    };

    const formulas = [
      'y = mx + b',
      'Σ(x - μ)² / N',
      'ŷ = β₀ + β₁x',
      'L = -Σ y log(ŷ)',
      '∇θ J(θ)',
      'σ(z) = 1/(1+e⁻ᶻ)',
      'R² = 1 - SSres/SStot',
      'P(A|B) = P(B|A)P(A)/P(B)',
      'H(X) = -Σ p(x) log p(x)',
      'argmin ||Xw - y||²',
      'softmax(zᵢ) = eᶻᵢ/Σeᶻⱼ',
      'MSE = 1/n Σ(y - ŷ)²',
    ];

    const features = [
      'age', 'income', 'score', 'ratio', 'count', 'mean', 'std', 'var',
      'corr', 'skew', 'kurt', 'entropy', 'gini', 'gain', 'split', 'leaf'
    ];

    // Global animation speed multiplier (0.3 = slower, 1.0 = normal, 2.0 = faster)
    const SPEED = 0.35;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvasEl.width = width * devicePixelRatio;
      canvasEl.height = height * devicePixelRatio;
      canvasEl.style.width = width + 'px';
      canvasEl.style.height = height + 'px';
      context.scale(devicePixelRatio, devicePixelRatio);
      initAll();
    }

    function initAll() {
      initScatter();
      initLineCharts();
      initNeuralNet();
      initMatrix();
      initDecisionTree();
      initClusters();
    }

    function initScatter() {
      scatterPoints.length = 0;
      const count = 80;
      for (let i = 0; i < count; i++) {
        const margin = 100;
        const x = margin + Math.random() * (width - margin * 2);
        const y = margin + Math.random() * (height - margin * 2);
        scatterPoints.push({
          x, y,
          baseX: x, baseY: y,
          radius: 2 + Math.random() * 3,
          color: colors.scatter[Math.floor(Math.random() * colors.scatter.length)],
          opacity: 0.3 + Math.random() * 0.5,
          velocityX: (Math.random() - 0.5) * 0.3,
          velocityY: (Math.random() - 0.5) * 0.3,
          label: '',
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
    }

    function initLineCharts() {
      lineCharts.length = 0;
      const chartCount = 3;
      for (let c = 0; c < chartCount; c++) {
        const points: { x: number; y: number }[] = [];
        const pointCount = 20;
        const chartWidth = width * 0.6;
        const chartHeight = height * 0.3;
        const startX = (width - chartWidth) / 2 + (c - 1) * width * 0.4;
        const startY = height * 0.2 + c * height * 0.3;
        
        for (let i = 0; i < pointCount; i++) {
          const x = startX + (i / (pointCount - 1)) * chartWidth;
          const baseY = startY + chartHeight * 0.5;
          const noise = (Math.random() - 0.5) * chartHeight * 0.6;
          const trend = (i / (pointCount - 1) - 0.5) * chartHeight * 0.3 * (c % 2 === 0 ? 1 : -1);
          points.push({ x, y: baseY + noise + trend });
        }
        
        lineCharts.push({
          points,
          color: colors.chart[c % colors.chart.length],
          opacity: 0.4 + Math.random() * 0.3,
          phase: Math.random() * Math.PI * 2,
          thickness: 1.5 + Math.random() * 1.5,
          animatePhase: 0,
        });
      }
    }

    function initNeuralNet() {
      neuralNodes.length = 0;
      neuralLinks.length = 0;
      
      const layers = [4, 6, 5, 3];
      const layerSpacing = width / (layers.length + 1);
      const nodeRadius = 8;
      
      layers.forEach((layerSize, layerIdx) => {
        const startY = (height - (layerSize - 1) * 40) / 2;
        for (let i = 0; i < layerSize; i++) {
          const x = (layerIdx + 1) * layerSpacing + (Math.random() - 0.5) * 10;
          const y = startY + i * 40 + (Math.random() - 0.5) * 10;
          neuralNodes.push({
            x, y,
            layer: layerIdx,
            radius: nodeRadius,
            activation: Math.random(),
            bias: Math.random() - 0.5,
            pulsePhase: Math.random() * Math.PI * 2,
          });
        }
      });
      
      // Create links between adjacent layers
      let startIdx = 0;
      for (let l = 0; l < layers.length - 1; l++) {
        const currentLayerSize = layers[l];
        const nextLayerSize = layers[l + 1];
        for (let i = 0; i < currentLayerSize; i++) {
          for (let j = 0; j < nextLayerSize; j++) {
            if (Math.random() < 0.4) {
              neuralLinks.push({
                from: startIdx + i,
                to: startIdx + currentLayerSize + j,
                weight: (Math.random() - 0.5) * 2,
                flow: Math.random(),
              });
            }
          }
        }
        startIdx += currentLayerSize;
      }
    }

    function initMatrix() {
      matrixColumns.length = 0;
      const charSet = '01[]{}()<>=+-*/%&|^~!@#$';
      const colCount = Math.floor(width / 25);
      
      for (let i = 0; i < colCount; i++) {
        const x = i * 25 + Math.random() * 10;
        const charCount = Math.floor(height / 20) + 5;
        const chars = [];
        for (let j = 0; j < charCount; j++) {
          chars.push({
            char: charSet[Math.floor(Math.random() * charSet.length)],
            y: j * 20 + Math.random() * 100 - 50,
            opacity: Math.random() * 0.3,
            speed: 0.5 + Math.random() * 1.5,
          });
        }
        matrixColumns.push({
          x,
          chars,
          color: colors.matrix[Math.floor(Math.random() * colors.matrix.length)],
        });
      }
    }

    function initDecisionTree() {
      decisionNodes.length = 0;
      
      const rootX = width * 0.15;
      const rootY = height * 0.5;
      const spacingX = 180;
      const spacingY = 80;
      
      function addNode(x: number, y: number, level: number, parentIdx: number | null = null) {
        const idx = decisionNodes.length;
        const isLeaf = level >= 3 || Math.random() < 0.2;
        
        decisionNodes.push({
          x, y,
          level,
          feature: isLeaf ? '' : features[Math.floor(Math.random() * features.length)],
          threshold: isLeaf ? 0 : Math.random() * 100,
          isLeaf,
          value: isLeaf ? ['Class A', 'Class B', 'Class C'][Math.floor(Math.random() * 3)] : '',
          opacity: 0.5 + Math.random() * 0.3,
          pulsePhase: Math.random() * Math.PI * 2,
          children: [],
          parent: parentIdx,
        });
        
        if (parentIdx !== null) {
          decisionNodes[parentIdx].children.push(idx);
        }
        
        if (!isLeaf) {
          addNode(x + spacingX, y - spacingY / 2, level + 1, idx);
          addNode(x + spacingX, y + spacingY / 2, level + 1, idx);
        }
      }
      
      addNode(rootX, rootY, 0);
    }

    function initClusters() {
      clusterCenters.length = 0;
      dataPoints.length = 0;
      
      const clusterCount = 4;
      for (let i = 0; i < clusterCount; i++) {
        clusterCenters.push({
          x: width * 0.8 + (Math.random() - 0.5) * width * 0.3,
          y: height * (0.2 + i * 0.2) + (Math.random() - 0.5) * 60,
          radius: 60 + Math.random() * 40,
          color: colors.scatter[i % colors.scatter.length],
          pulsePhase: Math.random() * Math.PI * 2,
          points: [],
        });
      }
      
      const pointCount = 120;
      for (let i = 0; i < pointCount; i++) {
        const cluster = Math.floor(Math.random() * clusterCount);
        const center = clusterCenters[cluster];
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * center.radius * 0.8;
        
        dataPoints.push({
          x: width + 50,
          y: Math.random() * height,
          targetX: center.x + Math.cos(angle) * radius,
          targetY: center.y + Math.sin(angle) * radius,
          cluster,
          radius: 2 + Math.random() * 2,
          opacity: 0,
          velocityX: 0,
          velocityY: 0,
        });
        clusterCenters[cluster].points.push(i);
      }
    }

    function spawnFormulaParticle() {
      if (formulaParticles.length > 15) return;
      if (Math.random() > 0.02) return;
      
      const side = Math.floor(Math.random() * 4);
      let x, y, vx, vy;
      
      switch (side) {
        case 0: x = Math.random() * width; y = -30; vx = (Math.random() - 0.5) * 0.3; vy = Math.random() * 0.5 + 0.2; break;
        case 1: x = width + 30; y = Math.random() * height; vx = -(Math.random() * 0.5 + 0.2); vy = (Math.random() - 0.5) * 0.3; break;
        case 2: x = Math.random() * width; y = height + 30; vx = (Math.random() - 0.5) * 0.3; vy = -(Math.random() * 0.5 + 0.2); break;
        default: x = -30; y = Math.random() * height; vx = Math.random() * 0.5 + 0.2; vy = (Math.random() - 0.5) * 0.3;
      }
      
      formulaParticles.push({
        x, y, vx, vy,
        formula: formulas[Math.floor(Math.random() * formulas.length)],
        opacity: 0,
        size: 10 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.01,
        life: 0,
        maxLife: 200 + Math.random() * 150,
        color: colors.scatter[Math.floor(Math.random() * colors.scatter.length)],
      });
    }

    function update() {
      time += 0.016 * SPEED;
      
      // Scatter points
      scatterPoints.forEach(p => {
        p.pulsePhase += 0.02 * SPEED;
        p.x += p.velocityX;
        p.y += p.velocityY;
        
        // Mouse attraction
        const dx = mouseX * width - p.x;
        const dy = mouseY * height - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          p.velocityX += dx * 0.0002 * SPEED;
          p.velocityY += dy * 0.0002 * SPEED;
        }
        
        // Return to base
        p.velocityX += (p.baseX - p.x) * 0.001 * SPEED;
        p.velocityY += (p.baseY - p.y) * 0.001 * SPEED;
        p.velocityX *= 0.99;
        p.velocityY *= 0.99;
        
        p.opacity = 0.3 + Math.sin(p.pulsePhase) * 0.2;
      });
      
      // Line charts
      lineCharts.forEach(chart => {
        chart.animatePhase += 0.01 * SPEED;
        chart.points.forEach((pt, i) => {
          const wave = Math.sin(time * 2 * SPEED + i * 0.5 + chart.phase) * 15;
          pt.y = pt.y * 0.99 + (pt.y + wave) * 0.01;
        });
      });
      
      // Neural network
      neuralNodes.forEach(node => {
        node.pulsePhase += 0.03 * SPEED;
        node.activation = 0.5 + Math.sin(node.pulsePhase) * 0.3;
      });
      
      neuralLinks.forEach(link => {
        link.flow = (link.flow + 0.01 * SPEED) % 1;
      });
      
      // Matrix
      matrixColumns.forEach(col => {
        col.chars.forEach(c => {
          c.y += c.speed * SPEED;
          c.opacity = 0.1 + Math.sin(time * c.speed * SPEED + c.y * 0.1) * 0.15;
          if (c.y > height + 50) {
            c.y = -50;
            c.char = '01[]{}()<>=+-*/%&|^~!@#$'[Math.floor(Math.random() * 26)];
            c.speed = 0.5 + Math.random() * 1.5;
          }
        });
      });
      
      // Decision tree
      decisionNodes.forEach(node => {
        node.pulsePhase += 0.015 * SPEED;
        node.opacity = 0.5 + Math.sin(node.pulsePhase) * 0.2;
      });
      
      // Clusters
      clusterCenters.forEach(c => {
        c.pulsePhase += 0.02 * SPEED;
        c.radius = 60 + Math.sin(c.pulsePhase) * 10;
      });
      
      dataPoints.forEach(p => {
        const dx = p.targetX - p.x;
        const dy = p.targetY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist > 5) {
          p.velocityX += dx * 0.02 * SPEED;
          p.velocityY += dy * 0.02 * SPEED;
        } else {
          p.velocityX *= 0.9;
          p.velocityY *= 0.9;
          p.opacity = Math.min(1, p.opacity + 0.02 * SPEED);
        }
        
        p.x += p.velocityX;
        p.y += p.velocityY;
        p.velocityX *= 0.98;
        p.velocityY *= 0.98;
      });
      
      // Formula particles
      spawnFormulaParticle();
      for (let i = formulaParticles.length - 1; i >= 0; i--) {
        const fp = formulaParticles[i];
        fp.life++;
        fp.x += fp.vx * SPEED;
        fp.y += fp.vy * SPEED;
        fp.rotation += fp.rotationSpeed * SPEED;
        
        if (fp.life < 40) fp.opacity = fp.life / 40;
        else if (fp.life > fp.maxLife - 40) fp.opacity = (fp.maxLife - fp.life) / 40;
        else fp.opacity = 1;
        
        if (fp.life >= fp.maxLife || fp.x < -100 || fp.x > width + 100 || fp.y < -100 || fp.y > height + 100) {
          formulaParticles.splice(i, 1);
        }
      }
    }

    function draw() {
      // Clear
      context.fillStyle = colors.bg;
      context.fillRect(0, 0, width, height);
      
      // Subtle grid
      context.strokeStyle = colors.grid;
      context.lineWidth = 0.4;
      const gridSize = 60;
      for (let x = 0; x <= width; x += gridSize) {
        context.globalAlpha = 0.15 + Math.sin(time * SPEED + x * 0.01) * 0.1;
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
      }
      for (let y = 0; y <= height; y += gridSize) {
        context.globalAlpha = 0.15 + Math.sin(time * SPEED + y * 0.01) * 0.1;
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }
      context.globalAlpha = 1;
      
      // Draw clusters
      clusterCenters.forEach(center => {
        context.globalAlpha = 0.05;
        context.fillStyle = center.color;
        context.beginPath();
        context.arc(center.x, center.y, center.radius, 0, Math.PI * 2);
        context.fill();
        
        context.globalAlpha = 0.15;
        context.strokeStyle = center.color;
        context.lineWidth = 0.8;
        context.setLineDash([12, 6]);
        context.lineDashOffset = time * 20 * SPEED;
        context.beginPath();
        context.arc(center.x, center.y, center.radius, 0, Math.PI * 2);
        context.stroke();
        context.setLineDash([]);
      });
      
      // Draw cluster points
      dataPoints.forEach(p => {
        if (p.opacity < 0.01) return;
        const center = clusterCenters[p.cluster];
        context.globalAlpha = p.opacity * 0.5;
        context.fillStyle = center.color;
        context.beginPath();
        context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        context.fill();
      });
      
      // Draw scatter plot
      scatterPoints.forEach(p => {
        context.globalAlpha = p.opacity * 0.6;
        context.fillStyle = p.color;
        context.beginPath();
        context.arc(p.x, p.y, p.radius + Math.sin(p.pulsePhase) * 0.8, 0, Math.PI * 2);
        context.fill();
        
        // Crosshair for some points
        if (p.radius > 3) {
          context.globalAlpha = p.opacity * 0.25;
          context.strokeStyle = p.color;
          context.lineWidth = 0.7;
          context.beginPath();
          context.moveTo(p.x - 6, p.y);
          context.lineTo(p.x + 6, p.y);
          context.moveTo(p.x, p.y - 6);
          context.lineTo(p.x, p.y + 6);
          context.stroke();
        }
      });
      
      // Draw line charts
      lineCharts.forEach(chart => {
        context.globalAlpha = chart.opacity * 0.5;
        context.strokeStyle = chart.color;
        context.lineWidth = chart.thickness * 0.8;
        context.lineCap = 'round';
        context.lineJoin = 'round';
        context.beginPath();
        chart.points.forEach((pt, i) => {
          if (i === 0) context.moveTo(pt.x, pt.y);
          else context.lineTo(pt.x, pt.y);
        });
        context.stroke();
        
        // Area fill
        context.globalAlpha = chart.opacity * 0.04;
        context.fillStyle = chart.color;
        context.lineTo(chart.points[chart.points.length - 1].x, height);
        context.lineTo(chart.points[0].x, height);
        context.closePath();
        context.fill();
      });
      
      // Draw neural network links
      neuralLinks.forEach(link => {
        const from = neuralNodes[link.from];
        const to = neuralNodes[link.to];
        if (!from || !to) return;
        
        const weightAbs = Math.abs(link.weight);
        context.globalAlpha = weightAbs * 0.08 * (0.5 + Math.sin(time * 5 * SPEED + link.flow * Math.PI * 2) * 0.3);
        context.strokeStyle = link.weight > 0 ? colors.primary : colors.red;
        context.lineWidth = 0.4 + weightAbs * 1.0;
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.lineTo(to.x, to.y);
        context.stroke();
        
        // Data flow particle
        const fx = from.x + (to.x - from.x) * link.flow;
        const fy = from.y + (to.y - from.y) * link.flow;
        context.globalAlpha = 0.35;
        context.fillStyle = link.weight > 0 ? colors.gold : colors.red;
        context.beginPath();
        context.arc(fx, fy, 1.5, 0, Math.PI * 2);
        context.fill();
      });
      
      // Draw neural nodes
      neuralNodes.forEach(node => {
        const pulse = Math.sin(node.pulsePhase) * 0.3 + 0.7;
        context.globalAlpha = 0.35 * pulse;
        context.fillStyle = colors.primary;
        context.beginPath();
        context.arc(node.x, node.y, node.radius * node.activation * pulse, 0, Math.PI * 2);
        context.fill();
        
        // Outer ring
        context.globalAlpha = 0.15 * pulse;
        context.strokeStyle = colors.secondary;
        context.lineWidth = 1.0;
        context.beginPath();
        context.arc(node.x, node.y, node.radius * 1.5, 0, Math.PI * 2);
        context.stroke();
        
        // Layer label
        if (node.layer === 0) {
          context.globalAlpha = 0.2;
          context.fillStyle = colors.text;
          context.font = '9px monospace';
          context.textAlign = 'center';
          context.fillText('INPUT', node.x, node.y - node.radius - 10);
        } else if (node.layer === neuralNodes.filter(n => n.layer === node.layer).length - 1) {
        }
      });
      
      // Draw decision tree
      decisionNodes.forEach((node) => {
        if (node.parent !== null) {
          const parent = decisionNodes[node.parent];
          context.globalAlpha = 0.1;
          context.strokeStyle = colors.dim;
          context.lineWidth = 0.8;
          context.setLineDash([6, 6]);
          context.beginPath();
          context.moveTo(parent.x, parent.y);
          context.lineTo(node.x, node.y);
          context.stroke();
          context.setLineDash([]);
        }
        
        const pulse = Math.sin(node.pulsePhase) * 0.2 + 0.8;
        const isLeaf = node.isLeaf;
        
        context.globalAlpha = node.opacity * pulse * 0.6;
        context.fillStyle = isLeaf ? colors.emerald : colors.primary;
        context.strokeStyle = colors.secondary;
        context.lineWidth = 1.0;
        
        if (isLeaf) {
          // Hexagon for leaf
          context.beginPath();
          for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
            const x = node.x + Math.cos(angle) * 20;
            const y = node.y + Math.sin(angle) * 20;
            if (i === 0) context.moveTo(x, y);
            else context.lineTo(x, y);
          }
          context.closePath();
          context.fill();
          context.stroke();
          
          context.globalAlpha = 0.4;
          context.fillStyle = colors.textBright;
          context.font = '8px monospace';
          context.textAlign = 'center';
          context.fillText(node.value, node.x, node.y + 3);
        } else {
          // Rectangle for decision
          const w = 100;
          const h = 30;
          const x = node.x - w/2;
          const y = node.y - h/2;
          if (context.roundRect) {
            context.roundRect(x, y, w, h, 5);
          } else {
            context.rect(x, y, w, h);
          }
          context.fill();
          context.stroke();
          
          context.globalAlpha = 0.4;
          context.fillStyle = colors.textBright;
          context.font = '8px monospace';
          context.textAlign = 'center';
          context.fillText(`${node.feature} ≤ ${node.threshold.toFixed(0)}`, node.x, node.y + 3);
        }
      });
      
      // Draw matrix rain
      matrixColumns.forEach(col => {
        context.font = '12px monospace';
        context.textAlign = 'center';
        col.chars.forEach(c => {
          context.globalAlpha = c.opacity * 0.5;
          context.fillStyle = col.color;
          context.fillText(c.char, col.x, c.y);
        });
      });
      
      // Draw formula particles
      formulaParticles.forEach(fp => {
        context.save();
        context.translate(fp.x, fp.y);
        context.rotate(fp.rotation);
        context.globalAlpha = fp.opacity * 0.35;
        context.fillStyle = fp.color;
        context.font = `${fp.size}px monospace`;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(fp.formula, 0, 0);
        
        // Glow
        context.globalAlpha = fp.opacity * 0.1;
        context.shadowColor = fp.color;
        context.shadowBlur = 10;
        context.fillText(fp.formula, 0, 0);
        context.shadowBlur = 0;
        context.restore();
      });
      
      // Mouse center pulse
      context.globalAlpha = 0.05 + Math.sin(time * 2 * SPEED) * 0.03;
      context.strokeStyle = colors.primary;
      context.lineWidth = 0.7;
      context.setLineDash([10, 5]);
      context.lineDashOffset = -time * 30 * SPEED;
      context.beginPath();
      context.arc(mouseX * width, mouseY * height, 55 + Math.sin(time * 3 * SPEED) * 12, 0, Math.PI * 2);
      context.stroke();
      context.setLineDash([]);
      
      // Crosshair at mouse
      context.globalAlpha = 0.15;
      context.strokeStyle = colors.primary;
      context.lineWidth = 0.4;
      context.beginPath();
      context.moveTo(mouseX * width - 18, mouseY * height);
      context.lineTo(mouseX * width + 18, mouseY * height);
      context.moveTo(mouseX * width, mouseY * height - 18);
      context.lineTo(mouseX * width, mouseY * height + 18);
      context.stroke();
      
      context.globalAlpha = 1;
    }

    function animate() {
      update();
      draw();
      animationId = requestAnimationFrame(animate);
    }

    function handleMouseMove(e: MouseEvent) {
      mouseX = e.clientX / width;
      mouseY = e.clientY / height;
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [theme, mounted]);

  if (!mounted) {
    return (
      <div style={{ 
        position: 'fixed', 
        inset: 0, 
        zIndex: -1, 
        background: theme === 'dark' ? '#030508' : '#F0F4F8' 
      }} />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        width: '100vw',
        height: '100vh',
      }}
      aria-hidden="true"
    />
  );
}

export default TechBackground;