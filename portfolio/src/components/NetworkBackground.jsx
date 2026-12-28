import { useEffect, useRef } from "react";

const DESKTOP_NODE_COUNT = 50;
const MOBILE_NODE_COUNT = 20;
const MOBILE_BREAKPOINT = 640;
const MAX_DISTANCE = 140;
const LINE_BASE_OPACITY = 0.12;
const NODE_OPACITY = 0.25;
const MIN_SPEED = 0.1;
const MAX_SPEED = 0.28;

const parseRgb = (colorString) => {
  const match = colorString.match(/[\d.]+/g);
  if (!match || match.length < 3) return null;
  const r = Number(match[0]);
  const g = Number(match[1]);
  const b = Number(match[2]);
  if ([r, g, b].some((v) => Number.isNaN(v))) return null;
  return { r, g, b };
};

const createNode = (width, height) => {
  const angle = Math.random() * Math.PI * 2;
  const speed = MIN_SPEED + Math.random() * (MAX_SPEED - MIN_SPEED);
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: 1.5 + Math.random() * 1.2,
  };
};

const NetworkBackground = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Read accent color token directly from Tailwind's computed `text-accent` class
    const accent = parseRgb(window.getComputedStyle(canvas).color);
    if (!accent) return;

    let width = 0;
    let height = 0;
    let nodes = [];
    let targetCount = 0;
    let rafId = null;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connecting lines between nearby nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < MAX_DISTANCE) {
            const alpha = LINE_BASE_OPACITY * (1 - dist / MAX_DISTANCE);
            ctx.strokeStyle = `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${alpha.toFixed(4)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      ctx.fillStyle = `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${NODE_OPACITY})`;
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stepNodes = () => {
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0) {
          node.x = 0;
          node.vx = Math.abs(node.vx);
        } else if (node.x > width) {
          node.x = width;
          node.vx = -Math.abs(node.vx);
        }

        if (node.y < 0) {
          node.y = 0;
          node.vy = Math.abs(node.vy);
        } else if (node.y > height) {
          node.y = height;
          node.vy = -Math.abs(node.vy);
        }
      }
    };

    const stopAnimation = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = () => {
      stepNodes();
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const syncAnimation = () => {
      stopAnimation();
      if (width === 0 || height === 0) return;

      if (prefersReducedMotion) {
        drawFrame();
        return;
      }

      if (isVisible && isTabVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.floor(rect.width);
      const nextHeight = Math.floor(rect.height);
      if (nextWidth === 0 || nextHeight === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(nextWidth * dpr);
      canvas.height = Math.round(nextHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextCount =
        window.innerWidth < MOBILE_BREAKPOINT
          ? MOBILE_NODE_COUNT
          : DESKTOP_NODE_COUNT;

      if (nodes.length === 0 || nextCount !== targetCount) {
        nodes = Array.from({ length: nextCount }, () =>
          createNode(nextWidth, nextHeight)
        );
        targetCount = nextCount;
      } else if (width > 0 && height > 0) {
        const scaleX = nextWidth / width;
        const scaleY = nextHeight / height;
        nodes = nodes.map((node) => ({
          ...node,
          x: node.x * scaleX,
          y: node.y * scaleY,
        }));
      }

      width = nextWidth;
      height = nextHeight;

      drawFrame();
      syncAnimation();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        syncAnimation();
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncAnimation();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleMotionChange = (event) => {
      prefersReducedMotion = event.matches;
      syncAnimation();
    };
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener("change", handleMotionChange);
    } else {
      motionQuery.addListener(handleMotionChange);
    }

    resize();

    return () => {
      stopAnimation();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener("change", handleMotionChange);
      } else {
        motionQuery.removeListener(handleMotionChange);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full text-accent"
      />
      {/* Fade out gently around the left-aligned Hero text */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg/90 via-bg/50 to-transparent" />
      {/* Fade out smoothly at the bottom edge */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
};

export default NetworkBackground;
