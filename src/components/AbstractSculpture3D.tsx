import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

/**
 * Custom abstract 3D sculpture built with Three.js.
 * Features a softly sculpted iridescent ribbon-knot core surrounded by delicate
 * orbital hairline rings and ambient particles, reacting to pointer tilt and theme.
 */
export const AbstractSculpture3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const reducedMotion = useReducedMotionPreference();
  const [webglFailed, setWebglFailed] = useState(false);

  const themeRef = useRef(theme);
  themeRef.current = theme;

  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;
    const isMobile = window.innerWidth < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.6);

    // Lighting setup tuned for soft editorial reflections
    const ambientLight = new THREE.AmbientLight(0xfff6f2, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffe6ee, 2.4);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc9879b, 2.1);
    rimLight.position.set(-5, -3, 3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xfaf5f0, 1.8, 18);
    fillLight.position.set(0, 3, 2.5);
    scene.add(fillLight);

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // Central organic sculptural torus knot
    const knotSegments = isMobile ? 140 : 220;
    const radialSegments = isMobile ? 28 : 42;
    const coreGeometry = new THREE.TorusKnotGeometry(1.12, 0.34, knotSegments, radialSegments, 2, 3);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: themeRef.current === 'dark' ? 0xd89aa9 : 0xebb9c7,
      roughness: 0.24,
      metalness: themeRef.current === 'dark' ? 0.32 : 0.12,
      clearcoat: 0.9,
      clearcoatRoughness: 0.16,
      sheen: 0.85,
      sheenRoughness: 0.35,
      sheenColor: new THREE.Color(0xfffdf9),
      iridescence: 0.45,
      iridescenceIOR: 1.35,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    sculptureGroup.add(coreMesh);

    // Fine wireframe aura tracing the core form
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: themeRef.current === 'dark' ? 0xdfa6b6 : 0xc9879b,
      wireframe: true,
      transparent: true,
      opacity: themeRef.current === 'dark' ? 0.11 : 0.08,
    });
    const wireMesh = new THREE.Mesh(coreGeometry, wireMaterial);
    wireMesh.scale.setScalar(1.035);
    sculptureGroup.add(wireMesh);

    // Two delicate orbital rings
    const ringGeo1 = new THREE.TorusGeometry(1.92, 0.011, 16, 120);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: themeRef.current === 'dark' ? 0xdfa6b6 : 0xc9879b,
      roughness: 0.3,
      metalness: 0.65,
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 3.2, Math.PI / 6, 0);
    sculptureGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.22, 0.008, 16, 120);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: themeRef.current === 'dark' ? 0xf4ede9 : 0x77706f,
      roughness: 0.4,
      metalness: 0.5,
      transparent: true,
      opacity: 0.32,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 3.6, Math.PI / 4.5, 0);
    sculptureGroup.add(ring2);

    // Subtle floating orbital pearls
    const pearlCount = isMobile ? 26 : 44;
    const positions = new Float32Array(pearlCount * 3);
    for (let i = 0; i < pearlCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / pearlCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.0 + (i % 4) * 0.24;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: themeRef.current === 'dark' ? 0xdfa6b6 : 0xc9879b,
      size: 0.045,
      transparent: true,
      opacity: 0.72,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    sculptureGroup.add(particles);

    // Pointer interaction state
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotionRef.current) return;
      const rect = container.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      pointerTarget.x = Math.max(-1, Math.min(1, nx)) * 0.42;
      pointerTarget.y = Math.max(-1, Math.min(1, ny)) * 0.35;
    };

    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    // Resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    // Pause rendering when scrolled offscreen
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const isDark = themeRef.current === 'dark';
      // Smoothly interpolate theme colors
      const targetCoreColor = new THREE.Color(isDark ? 0xd291a3 : 0xebb7c5);
      const targetWireColor = new THREE.Color(isDark ? 0xdfa6b6 : 0xc9879b);
      coreMaterial.color.lerp(targetCoreColor, 0.08);
      coreMaterial.metalness = THREE.MathUtils.lerp(
        coreMaterial.metalness,
        isDark ? 0.34 : 0.12,
        0.08
      );
      wireMaterial.color.lerp(targetWireColor, 0.08);
      wireMaterial.opacity = THREE.MathUtils.lerp(
        wireMaterial.opacity,
        isDark ? 0.12 : 0.075,
        0.08
      );
      ringMat1.color.lerp(targetWireColor, 0.08);
      particleMat.color.lerp(targetWireColor, 0.08);

      if (!reducedMotionRef.current) {
        const elapsed = clock.getElapsedTime();
        pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.05;
        pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.05;

        coreMesh.rotation.y = elapsed * 0.22 + pointerCurrent.x;
        coreMesh.rotation.x = Math.sin(elapsed * 0.3) * 0.18 - pointerCurrent.y;
        wireMesh.rotation.copy(coreMesh.rotation);

        ring1.rotation.z = elapsed * 0.16;
        ring2.rotation.z = -elapsed * 0.12;
        particles.rotation.y = elapsed * 0.08;
        sculptureGroup.position.y = Math.sin(elapsed * 0.9) * 0.08;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      coreGeometry.dispose();
      coreMaterial.dispose();
      wireMaterial.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <div className="relative h-64 w-64 sm:h-80 sm:w-80 rounded-full border border-[var(--border-strong)] bg-gradient-to-br from-[var(--accent-blush)]/40 via-[var(--bg-surface)] to-[var(--accent-rose)]/30 shadow-2xl flex items-center justify-center">
          <div className="h-44 w-44 rounded-full border border-[var(--accent-rose)]/50 rotate-45" />
          <span className="absolute font-serif-display text-6xl italic text-[var(--accent-rose)]">
            G
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive abstract 3D sculpture"
      role="img"
      className="relative h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
};
