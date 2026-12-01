'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import type { KPIDataPoint } from '../hooks/useKPIData';

interface DynamicKPICardProps {
  data?: KPIDataPoint;
  animated?: boolean;
  reducedMotion?: boolean;
  isLive?: boolean;
}

const easings = {
  easeOutCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  easeOutQuart: (t: number) => 1 - Math.pow(1 - t, 4),
  easeOutExpo: (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
};

function getPath(points: { x: number; y: number }[]): string {
  if (points.length < 2) return '';
  let path = `M${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const p0 = points[i - 1];
    const p1 = points[i];
    const cpX = (p0.x + p1.x) / 2;
    path += ` Q${cpX},${p0.y} ${p1.x},${p1.y}`;
  }
  return path;
}

function normalizeHistory(history: number[], min?: number, max?: number): number[] {
  if (history.length === 0) return [];
  const dataMin = min ?? Math.min(...history);
  const dataMax = max ?? Math.max(...history);
  const range = dataMax - dataMin || 1;
  return history.map(v => (v - dataMin) / range);
}

function createLinePoints(
  history: number[],
  width: number,
  height: number,
  padding: { left: number; top: number; right: number; bottom: number }
): { x: number; y: number }[] {
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const normalized = normalizeHistory(history);
  
  return normalized.map((v, i) => ({
    x: padding.left + (i / (normalized.length - 1)) * chartWidth,
    y: padding.top + (1 - v) * chartHeight,
  }));
}

// MAE Card - Neon Cyan Line Chart
export function MAECard({ data, animated = true, reducedMotion = false, isLive = false }: DynamicKPICardProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);
  const [hovered, setHovered] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (!animated || reducedMotion) {
      setProgress(1);
      return;
    }
    const start = performance.now();
    const duration = 1200;
    function animate(now: number) {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      setProgress(easings.easeOutExpo(p));
      if (p < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }, [animated, reducedMotion]);

  // Live pulse animation
  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => setPulse(p => !p), 2000);
    return () => clearInterval(interval);
  }, [isLive]);

  const width = 140;
  const height = 60;
  const padding = { top: 8, right: 8, bottom: 20, left: 8 };

  const points = useMemo(() => {
    const history = data?.history ?? [5.58];
    return createLinePoints(history, width, height, padding);
  }, [data?.history]);

  const visiblePoints = points.slice(0, Math.max(2, Math.floor(points.length * progress)));
  const path = getPath(visiblePoints);
  const areaPath = visiblePoints.length > 1
    ? `${path} L${visiblePoints[visiblePoints.length - 1].x},${height - padding.bottom} L${padding.left},${height - padding.bottom} Z`
    : '';

  const displayValue = data?.value?.toFixed(2) ?? '5.58';
  const trend = data?.trend ?? 0;
  const trendColor = trend >= 0 ? '#10B981' : '#EF4444';
  const trendText = trend >= 0 ? `+${(trend * 100).toFixed(1)}%` : `${(trend * 100).toFixed(1)}%`;

  return (
    <div
      role="listitem"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '1.5rem 1.25rem',
        background: 'rgba(10, 12, 18, 0.7)',
        border: '1px solid rgba(6, 182, 212, 0.15)',
        borderRadius: 16,
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        backdropFilter: 'blur(20px)',
        position: 'relative',
        overflow: 'hidden',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 12px 40px rgba(6, 182, 212, 0.15), 0 0 0 1px rgba(6, 182, 212, 0.2)'
          : '0 4px 24px rgba(0, 0, 0, 0.3)',
        borderColor: hovered ? 'rgba(6, 182, 212, 0.4)' : 'rgba(6, 182, 212, 0.15)',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, opacity: hovered ? 0.08 : 0.04, background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.3), transparent)' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #06B6D4, #00FFFF)', opacity: hovered ? 1 : 0.6 }} />

      {/* Live indicator */}
      {isLive && (
        <div
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontSize: '0.5rem',
            fontWeight: 600,
            color: '#00FFFF',
            fontFamily: 'var(--font-mono)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#00FFFF',
              animation: pulse ? 'pulse 1s ease-in-out infinite' : 'none',
              boxShadow: '0 0 8px #00FFFF',
            }}
          />
          LIVE
        </div>
      )}

      <svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ display: 'block', margin: '0 auto', filter: hovered ? 'drop-shadow(0 0 8px rgba(6, 182, 212, 0.4))' : 'none', transition: 'filter 0.3s ease' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="maeAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="maeLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="50%" stopColor="#00FFFF" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <filter id="maeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d={areaPath}
          fill="url(#maeAreaGrad)"
          opacity={0.6}
        />
        <path
          d={path}
          stroke="url(#maeLineGrad)"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          filter="url(#maeGlow)"
        />

        {visiblePoints.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.x}
            cy={pt.y}
            r={idx === visiblePoints.length - 1 ? 4.5 : 2.5}
            fill={idx === visiblePoints.length - 1 ? '#00FFFF' : '#06B6D4'}
            opacity={progress > 0.3 ? 1 : 0}
            style={{
              transition: 'opacity 0.3s ease, r 0.2s ease',
              filter: idx === visiblePoints.length - 1 ? 'drop-shadow(0 0 6px #00FFFF)' : 'none',
            }}
          />
        ))}

        {visiblePoints.length > 1 && (
          <text
            x={visiblePoints[visiblePoints.length - 1].x + 8}
            y={visiblePoints[visiblePoints.length - 1].y + 4}
            fill="#06B6D4"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fontWeight="600"
            opacity={progress}
            style={{ transition: 'opacity 0.3s ease' }}
          >
            {displayValue}
          </text>
        )}
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', position: 'relative', zIndex: 1 }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-pure)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          MAE
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, color: '#00FFFF', lineHeight: 1, letterSpacing: '-0.02em', textShadow: '0 0 20px rgba(6, 182, 212, 0.5)' }}>
          {displayValue}
        </div>
        <div style={{ 
          fontFamily: 'var(--font-body)', 
          fontSize: '0.625rem', 
          color: trendColor, 
          lineHeight: 1.3, 
          textTransform: 'uppercase', 
          letterSpacing: '0.05em',
          display: 'flex',
          alignItems: 'center',
          gap: '0.25rem',
        }}>
          <span>{trend >= 0 ? '▲' : '▼'}</span>
          <span>{trendText}</span>
          <span style={{ color: 'var(--text-muted)' }}>{data?.description ?? 'Mean Absolute Error'}</span>
        </div>
      </div>
    </div>
  );
}

// MAPE Card - Teal Area Chart with Glowing Points
export function MAPECard({ data, animated = true, reducedMotion = false, isLive = false }: DynamicKPICardProps) {
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);
  const [hovered, setHovered] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (!animated || reducedMotion) {
      setProgress(1);
      return;
    }
    const start = performance.now();
    const duration = 1300;
    function animate(now: number) {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      setProgress(easings.easeOutExpo(p));
      if (p < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }, [animated, reducedMotion]);

  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => setPulse(p => !p), 2000);
    return () => clearInterval(interval);
  }, [isLive]);

  const width = 140;
  const height = 60;
  const padding = { top: 8, right: 8, bottom: 20, left: 8 };

  const points = useMemo(() => {
    const history = data?.history ?? [4.41];
    return createLinePoints(history, width, height, padding);
  }, [data?.history]);

  const visibleCount = Math.max(2, Math.floor(points.length * progress));
  const visiblePoints = points.slice(0, visibleCount);

  const areaPath = visiblePoints.length > 1
    ? `M${padding.left},${height - padding.bottom} ${getPath(visiblePoints)} L${visiblePoints[visiblePoints.length - 1].x},${height - padding.bottom} Z`
    : '';

  const linePath = getPath(visiblePoints);

  const displayValue = data?.value?.toFixed(2) ?? '4.41';
  const trend = data?.trend ?? 0;
  const trendColor = trend >= 0 ? '#10B981' : '#EF4444';
  const trendText = trend >= 0 ? `+${(trend * 100).toFixed(1)}%` : `${(trend * 100).toFixed(1)}%`;

  return (
    <div
      role="listitem"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '1.5rem 1.25rem',
        background: 'rgba(10, 12, 18, 0.7)',
        border: '1px solid rgba(20, 184, 166, 0.15)',
        borderRadius: 16,
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        backdropFilter: 'blur(20px)',
        position: 'relative',
        overflow: 'hidden',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 12px 40px rgba(20, 184, 166, 0.15), 0 0 0 1px rgba(20, 184, 166, 0.2)'
          : '0 4px 24px rgba(0, 0, 0, 0.3)',
        borderColor: hovered ? 'rgba(20, 184, 166, 0.4)' : 'rgba(20, 184, 166, 0.15)',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, opacity: hovered ? 0.08 : 0.04, background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.3), transparent)' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #14B8A6, #06FFE0)', opacity: hovered ? 1 : 0.6 }} />

      {isLive && (
        <div
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontSize: '0.5rem',
            fontWeight: 600,
            color: '#06FFE0',
            fontFamily: 'var(--font-mono)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#06FFE0',
              animation: pulse ? 'pulse 1s ease-in-out infinite' : 'none',
              boxShadow: '0 0 8px #06FFE0',
            }}
          />
          LIVE
        </div>
      )}

      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block', margin: '0 auto', filter: hovered ? 'drop-shadow(0 0 8px rgba(20, 184, 166, 0.4))' : 'none', transition: 'filter 0.3s ease' }} aria-hidden="true">
        <defs>
          <linearGradient id="mapeAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14B8A6" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#14B8A6" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="mapeLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="50%" stopColor="#06FFE0" />
            <stop offset="100%" stopColor="#14B8A6" />
          </linearGradient>
          <filter id="mapeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="pointGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#06FFE0" stopOpacity={1} />
            <stop offset="70%" stopColor="#14B8A6" stopOpacity={0.5} />
            <stop offset="100%" stopColor="#14B8A6" stopOpacity={0} />
          </radialGradient>
        </defs>

        <path d={areaPath} fill="url(#mapeAreaGrad)" opacity={0.7} />
        <path d={linePath} stroke="url(#mapeLineGrad)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" filter="url(#mapeGlow)" />

        {visiblePoints.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r={3.5}
            fill="url(#pointGlow)"
            stroke="#06FFE0"
            strokeWidth={1.5}
            opacity={progress > 0.25 ? 1 : 0}
            style={{
              transition: 'opacity 0.2s ease, r 0.2s ease',
              filter: 'drop-shadow(0 0 4px rgba(6, 255, 224, 0.6))',
            }}
          />
        ))}

        {visibleCount > points.length - 3 && (
          <text
            x={points[points.length - 1].x + 8}
            y={points[points.length - 1].y + 4}
            fill="#14B8A6"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fontWeight="600"
            opacity={progress}
            style={{ transition: 'opacity 0.3s ease' }}
          >
            {displayValue}%
          </text>
        )}
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', position: 'relative', zIndex: 1 }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-pure)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          MAPE
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, color: '#06FFE0', lineHeight: 1, letterSpacing: '-0.02em', textShadow: '0 0 20px rgba(20, 184, 166, 0.5)' }}>
          {displayValue}%
        </div>
        <div style={{ 
          fontFamily: 'var(--font-body)', 
          fontSize: '0.625rem', 
          color: trendColor, 
          lineHeight: 1.3, 
          textTransform: 'uppercase', 
          letterSpacing: '0.05em',
          display: 'flex',
          alignItems: 'center',
          gap: '0.25rem',
        }}>
          <span>{trend >= 0 ? '▲' : '▼'}</span>
          <span>{trendText}</span>
          <span style={{ color: 'var(--text-muted)' }}>{data?.description ?? 'Mean Abs. Percentage Error'}</span>
        </div>
      </div>
    </div>
  );
}

// Error Reduction Card - Circular Progress
export function ErrorReductionCard({ data, animated = true, reducedMotion = false, isLive = false }: DynamicKPICardProps) {
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);
  const [hovered, setHovered] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (!animated || reducedMotion) {
      setProgress(1);
      return;
    }
    const start = performance.now();
    const duration = 1500;
    function animate(now: number) {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      setProgress(easings.easeOutCubic(p));
      if (p < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }, [animated, reducedMotion]);

  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => setPulse(p => !p), 2000);
    return () => clearInterval(interval);
  }, [isLive]);

  const size = 120;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetValue = data?.value ?? 78;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference * (1 - (targetValue / 100) * progress);

  const angle = -Math.PI / 2 + (targetValue / 100) * progress * 2 * Math.PI;
  const centerX = size / 2;
  const centerY = size / 2;
  const handleX = centerX + Math.cos(angle) * radius;
  const handleY = centerY + Math.sin(angle) * radius;

  const displayValue = Math.round(targetValue);
  const trend = data?.trend ?? 0;
  const trendColor = trend >= 0 ? '#10B981' : '#EF4444';
  const trendText = trend >= 0 ? `+${(trend * 100).toFixed(1)}%` : `${(trend * 100).toFixed(1)}%`;

  return (
    <div
      role="listitem"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '1.5rem 1.25rem',
        background: 'rgba(10, 12, 18, 0.7)',
        border: '1px solid rgba(16, 185, 129, 0.15)',
        borderRadius: 16,
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        backdropFilter: 'blur(20px)',
        position: 'relative',
        overflow: 'hidden',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 12px 40px rgba(16, 185, 129, 0.15), 0 0 0 1px rgba(16, 185, 129, 0.2)'
          : '0 4px 24px rgba(0, 0, 0, 0.3)',
        borderColor: hovered ? 'rgba(16, 185, 129, 0.4)' : 'rgba(16, 185, 129, 0.15)',
        alignItems: 'center',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, opacity: hovered ? 0.08 : 0.04, background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.3), transparent)' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #10B981, #34D399)', opacity: hovered ? 1 : 0.6 }} />

      {isLive && (
        <div
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontSize: '0.5rem',
            fontWeight: 600,
            color: '#34D399',
            fontFamily: 'var(--font-mono)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#34D399',
              animation: pulse ? 'pulse 1s ease-in-out infinite' : 'none',
              boxShadow: '0 0 8px #34D399',
            }}
          />
          LIVE
        </div>
      )}

      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ filter: hovered ? 'drop-shadow(0 0 16px rgba(16, 185, 129, 0.4))' : 'none', transition: 'filter 0.3s ease' }} aria-hidden="true">
        <defs>
          <linearGradient id="errBgGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(16, 185, 129, 0.1)" />
            <stop offset="100%" stopColor="rgba(16, 185, 129, 0.02)" />
          </linearGradient>
          <linearGradient id="errProgGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="50%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#06FFE0" />
          </linearGradient>
          <radialGradient id="handleGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34D399" stopOpacity={1} />
            <stop offset="60%" stopColor="#10B981" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
          </radialGradient>
          <filter id="errGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle
          cx={centerX}
          cy={centerY}
          r={radius}
          fill="none"
          stroke="url(#errBgGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        <circle
          cx={centerX}
          cy={centerY}
          r={radius}
          fill="none"
          stroke="url(#errProgGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          transform={`rotate(-90 ${centerX} ${centerY})`}
          filter="url(#errGlow)"
          style={{
            transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />

        <circle
          cx={handleX}
          cy={handleY}
          r={strokeWidth * 0.9}
          fill="url(#handleGlow)"
          filter="url(#errGlow)"
          style={{
            transition: 'cx 0.8s cubic-bezier(0.16, 1, 0.3, 1), cy 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            opacity: progress > 0.1 ? 1 : 0,
          }}
        />

        <text
          x={centerX}
          y={centerY + 4}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="var(--font-mono)"
          fontSize="24"
          fontWeight="700"
          fill="#34D399"
          style={{ textShadow: '0 0 20px rgba(16, 185, 129, 0.6)' }}
        >
          {displayValue}%
        </text>
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-pure)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          ERROR REDUCTION
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, color: '#34D399', lineHeight: 1, letterSpacing: '-0.02em', textShadow: '0 0 20px rgba(16, 185, 129, 0.5)' }}>
          {displayValue}%
        </div>
        <div style={{ 
          fontFamily: 'var(--font-body)', 
          fontSize: '0.625rem', 
          color: trendColor, 
          lineHeight: 1.3, 
          textTransform: 'uppercase', 
          letterSpacing: '0.05em',
          display: 'flex',
          alignItems: 'center',
          gap: '0.25rem',
        }}>
          <span>{trend >= 0 ? '▲' : '▼'}</span>
          <span>{trendText}</span>
          <span style={{ color: 'var(--text-muted)' }}>{data?.description ?? 'vs Baseline Models'}</span>
        </div>
      </div>
    </div>
  );
}

// R² Score Card - Radial Gauge
export function R2ScoreCard({ data, animated = true, reducedMotion = false, isLive = false }: DynamicKPICardProps) {
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);
  const [hovered, setHovered] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (!animated || reducedMotion) {
      setProgress(1);
      return;
    }
    const start = performance.now();
    const duration = 1600;
    function animate(now: number) {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      setProgress(easings.easeOutQuart(p));
      if (p < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }, [animated, reducedMotion]);

  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => setPulse(p => !p), 2000);
    return () => clearInterval(interval);
  }, [isLive]);

  const size = 120;
  const centerX = size / 2;
  const centerY = size / 2;
  const outerRadius = 48;
  const innerRadius = 36;

  const targetValue = data?.value ?? 92.56;
  const angle = -Math.PI / 2 + (targetValue / 100) * progress * 2 * Math.PI;
  const largeArc = (targetValue * progress) > 50 ? 1 : 0;

  const startX = centerX + Math.cos(-Math.PI / 2) * outerRadius;
  const startY = centerY + Math.sin(-Math.PI / 2) * outerRadius;
  const endX = centerX + Math.cos(angle) * outerRadius;
  const endY = centerY + Math.sin(angle) * outerRadius;
  const innerEndX = centerX + Math.cos(angle) * innerRadius;
  const innerEndY = centerY + Math.sin(angle) * innerRadius;
  const innerStartX = centerX + Math.cos(-Math.PI / 2) * innerRadius;
  const innerStartY = centerY + Math.sin(-Math.PI / 2) * innerRadius;

  const arcPath = `
    M ${startX} ${startY}
    A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${endX} ${endY}
    L ${innerEndX} ${innerEndY}
    A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${innerStartX} ${innerStartY}
    Z
  `;

  const tickCount = 20;
  const ticks = useMemo(() => Array.from({ length: tickCount }, (_, i) => {
    const tickAngle = -Math.PI / 2 + (i / (tickCount - 1)) * (targetValue / 100) * 2 * Math.PI * progress;
    const isMajor = i % 5 === 0;
    const tickLength = isMajor ? 10 : 6;
    const x1 = centerX + Math.cos(tickAngle) * (outerRadius + 2);
    const y1 = centerY + Math.sin(tickAngle) * (outerRadius + 2);
    const x2 = centerX + Math.cos(tickAngle) * (outerRadius + 2 + tickLength);
    const y2 = centerY + Math.sin(tickAngle) * (outerRadius + 2 + tickLength);
    return { x1, y1, x2, y2, isMajor, opacity: progress > (i / (tickCount - 1)) * 0.8 ? 1 : 0 };
  }), [targetValue, progress]);

  const displayValue = targetValue.toFixed(2);
  const trend = data?.trend ?? 0;
  const trendColor = trend >= 0 ? '#10B981' : '#EF4444';
  const trendText = trend >= 0 ? `+${(trend * 100).toFixed(1)}%` : `${(trend * 100).toFixed(1)}%`;

  return (
    <div
      role="listitem"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '1.5rem 1.25rem',
        background: 'rgba(10, 12, 18, 0.7)',
        border: '1px solid rgba(99, 102, 241, 0.15)',
        borderRadius: 16,
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        backdropFilter: 'blur(20px)',
        position: 'relative',
        overflow: 'hidden',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 12px 40px rgba(99, 102, 241, 0.15), 0 0 0 1px rgba(99, 102, 241, 0.2)'
          : '0 4px 24px rgba(0, 0, 0, 0.3)',
        borderColor: hovered ? 'rgba(99, 102, 241, 0.4)' : 'rgba(99, 102, 241, 0.15)',
        alignItems: 'center',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, opacity: hovered ? 0.08 : 0.04, background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), transparent)' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #6366F1, #818CF8)', opacity: hovered ? 1 : 0.6 }} />

      {isLive && (
        <div
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontSize: '0.5rem',
            fontWeight: 600,
            color: '#818CF8',
            fontFamily: 'var(--font-mono)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#818CF8',
              animation: pulse ? 'pulse 1s ease-in-out infinite' : 'none',
              boxShadow: '0 0 8px #818CF8',
            }}
          />
          LIVE
        </div>
      )}

      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ filter: hovered ? 'drop-shadow(0 0 16px rgba(99, 102, 241, 0.4))' : 'none', transition: 'filter 0.3s ease' }} aria-hidden="true">
        <defs>
          <linearGradient id="r2TrackGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(99, 102, 241, 0.1)" />
            <stop offset="100%" stopColor="rgba(99, 102, 241, 0.02)" />
          </linearGradient>
          <linearGradient id="r2ArcGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#A5B4FC" />
          </linearGradient>
          <radialGradient id="r2CenterGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(99, 102, 241, 0.3)" />
            <stop offset="70%" stopColor="rgba(99, 102, 241, 0.1)" />
            <stop offset="100%" stopColor="rgba(99, 102, 241, 0)" />
          </radialGradient>
          <filter id="r2Glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle
          cx={centerX}
          cy={centerY}
          r={outerRadius + 2}
          fill="none"
          stroke="url(#r2TrackGrad)"
          strokeWidth={innerRadius * 2}
          strokeLinecap="butt"
        />

        <path
          d={arcPath}
          fill="url(#r2ArcGrad)"
          filter="url(#r2Glow)"
          opacity={progress}
          style={{ transition: 'opacity 0.5s ease' }}
        />

        <circle
          cx={centerX}
          cy={centerY}
          r={innerRadius - 2}
          fill="url(#r2CenterGrad)"
        />

        {ticks.map((tick, i) => (
          <line
            key={i}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke="#6366F1"
            strokeWidth={tick.isMajor ? 2 : 1}
            strokeLinecap="round"
            opacity={tick.opacity}
            style={{ transition: 'opacity 0.3s ease' }}
          />
        ))}

        <circle
          cx={endX}
          cy={endY}
          r={6}
          fill="#818CF8"
          filter="url(#r2Glow)"
          opacity={progress > 0.5 ? 1 : 0}
          style={{ transition: 'opacity 0.3s ease' }}
        />
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-pure)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          R² SCORE
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, color: '#818CF8', lineHeight: 1, letterSpacing: '-0.02em', textShadow: '0 0 20px rgba(99, 102, 241, 0.5)' }}>
          {displayValue}%
        </div>
        <div style={{ 
          fontFamily: 'var(--font-body)', 
          fontSize: '0.625rem', 
          color: trendColor, 
          lineHeight: 1.3, 
          textTransform: 'uppercase', 
          letterSpacing: '0.05em',
          display: 'flex',
          alignItems: 'center',
          gap: '0.25rem',
        }}>
          <span>{trend >= 0 ? '▲' : '▼'}</span>
          <span>{trendText}</span>
          <span style={{ color: 'var(--text-muted)' }}>{data?.description ?? 'Coefficient of Determination'}</span>
        </div>
      </div>
    </div>
  );
}