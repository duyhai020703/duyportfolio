import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeSceneProps {
  theme: 'light' | 'dark';
}

export default function ThreeScene({ theme }: ThreeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = theme === 'dark';

    const scene = new THREE.Scene();
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Outer wireframe icosahedron
    const outerGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x38bdf8 : 0x0288d1,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.52 : 0.45,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    group.add(outerMesh);

    // Inner glowing core
    const innerGeo = new THREE.OctahedronGeometry(0.78, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x818cf8 : 0x4f46e5,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.85 : 0.72,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // Orbiting rings
    const ringGeo = new THREE.TorusGeometry(2.05, 0.015, 12, 90);
    const ringMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x14b8a6 : 0x0d9488,
      transparent: true,
      opacity: isDark ? 0.55 : 0.42,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2.4;
    ring1.rotation.y = Math.PI / 8;
    group.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -Math.PI / 5;
    ring2.scale.setScalar(0.86);
    group.add(ring2);

    // Orbiting particle cloud
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.8 + Math.random() * 1.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: isDark ? 0x7dd3fc : 0x0284c7,
      size: 0.045,
      transparent: true,
      opacity: isDark ? 0.85 : 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);

    const target = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      target.x = ((e.clientX / window.innerWidth) * 2 - 1) * 0.45;
      target.y = ((e.clientY / window.innerHeight) * 2 - 1) * 0.45;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      if (!reducedMotion) {
        outerMesh.rotation.y = elapsed * 0.28;
        outerMesh.rotation.x = elapsed * 0.16;

        innerMesh.rotation.y = -elapsed * 0.52;
        innerMesh.rotation.z = elapsed * 0.34;

        ring1.rotation.z = elapsed * 0.22;
        ring2.rotation.z = -elapsed * 0.18;

        particles.rotation.y = elapsed * 0.12;
        particles.rotation.x = Math.sin(elapsed * 0.3) * 0.15;

        group.rotation.y += (target.x - group.rotation.y) * 0.05;
        group.rotation.x += (target.y - group.rotation.x) * 0.05;
      }
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return <div ref={containerRef} className="three-hero-scene" aria-hidden="true" />;
}

