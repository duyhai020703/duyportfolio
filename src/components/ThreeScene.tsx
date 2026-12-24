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
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 320;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 6.2;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: window.innerWidth >= 768,
      powerPreference: 'low-power',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // Subtle lights for 3D depth on nucleus & tech models
    const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 0.75 : 0.9);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(isDark ? 0x61dafb : 0x0288d1, 2.2, 20);
    pointLight.position.set(3, 3, 4);
    scene.add(pointLight);
    const rimLight = new THREE.PointLight(isDark ? 0x818cf8 : 0x4f46e5, 1.4, 20);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // =========================================
    // 1. Central 3D ReactJS Logo
    // =========================================
    const reactGroup = new THREE.Group();
    masterGroup.add(reactGroup);

    const reactColor = isDark ? 0x61dafb : 0x0288d1;

    // Nucleus sphere
    const nucleusGeo = track(new THREE.SphereGeometry(0.32, 20, 20));
    const nucleusMat = track(
      new THREE.MeshStandardMaterial({
        color: reactColor,
        emissive: reactColor,
        emissiveIntensity: isDark ? 0.6 : 0.25,
        roughness: 0.25,
        metalness: 0.3,
      })
    );
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    reactGroup.add(nucleus);

    // Soft halo around nucleus
    const haloGeo = track(new THREE.SphereGeometry(0.46, 24, 24));
    const haloMat = track(
      new THREE.MeshBasicMaterial({
        color: reactColor,
        transparent: true,
        opacity: isDark ? 0.16 : 0.12,
      })
    );
    reactGroup.add(new THREE.Mesh(haloGeo, haloMat));

    // 3 Elliptical Electron Orbits + orbiting electrons
    const orbitGeo = track(new THREE.TorusGeometry(1.55, 0.042, 12, 64));
    const orbitMat = track(
      new THREE.MeshStandardMaterial({
        color: reactColor,
        emissive: reactColor,
        emissiveIntensity: isDark ? 0.35 : 0.15,
        roughness: 0.3,
        metalness: 0.4,
      })
    );

    const electronGeo = track(new THREE.SphereGeometry(0.09, 16, 16));
    const electronMat = track(
      new THREE.MeshBasicMaterial({
        color: isDark ? 0xbae6fd : 0x0369a1,
      })
    );

    const electronPivots: Array<{ mesh: THREE.Mesh; speed: number; offset: number }> = [];
    const orbitAngles = [0, Math.PI / 3, -Math.PI / 3];

    orbitAngles.forEach((angle, idx) => {
      const orbitWrapper = new THREE.Group();
      orbitWrapper.rotation.z = angle;

      const ellipse = new THREE.Group();
      ellipse.scale.set(1, 0.4, 1);

      const ring = new THREE.Mesh(orbitGeo, orbitMat);
      ellipse.add(ring);

      const electron = new THREE.Mesh(electronGeo, electronMat);
      ellipse.add(electron);
      electronPivots.push({
        mesh: electron,
        speed: 1.5 + idx * 0.28,
        offset: idx * ((Math.PI * 2) / 3),
      });

      orbitWrapper.add(ellipse);
      reactGroup.add(orbitWrapper);
    });

    // =========================================
    // 2. Orbiting 3D Database Model (PostgreSQL / SQL)
    // =========================================
    const dbGroup = new THREE.Group();
    const dbColor = isDark ? 0x818cf8 : 0x4f46e5;
    const diskGeo = track(new THREE.CylinderGeometry(0.38, 0.38, 0.14, 28));
    const diskMat = track(
      new THREE.MeshStandardMaterial({
        color: dbColor,
        emissive: dbColor,
        emissiveIntensity: isDark ? 0.25 : 0.1,
        transparent: true,
        opacity: 0.9,
        roughness: 0.35,
        metalness: 0.45,
      })
    );
    const diskEdgeMat = track(
      new THREE.MeshBasicMaterial({
        color: isDark ? 0xc7d2fe : 0x3730a3,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    );

    [-0.22, 0, 0.22].forEach((y) => {
      const disk = new THREE.Mesh(diskGeo, diskMat);
      disk.position.y = y;
      dbGroup.add(disk);
      const wire = new THREE.Mesh(diskGeo, diskEdgeMat);
      wire.position.y = y;
      wire.scale.setScalar(1.01);
      dbGroup.add(wire);
    });
    dbGroup.position.set(2.05, 1.05, 0.3);
    masterGroup.add(dbGroup);

    // =========================================
    // 3. Orbiting 3D Container / Node Cube (Docker / Backend)
    // =========================================
    const cubeGroup = new THREE.Group();
    const cubeColor = isDark ? 0x2dd4bf : 0x0d9488;

    const outerBoxGeo = track(new THREE.BoxGeometry(0.68, 0.68, 0.68));
    const outerBoxMat = track(
      new THREE.MeshBasicMaterial({
        color: cubeColor,
        wireframe: true,
        transparent: true,
        opacity: isDark ? 0.85 : 0.75,
      })
    );
    cubeGroup.add(new THREE.Mesh(outerBoxGeo, outerBoxMat));

    const innerBoxGeo = track(new THREE.BoxGeometry(0.36, 0.36, 0.36));
    const innerBoxMat = track(
      new THREE.MeshStandardMaterial({
        color: cubeColor,
        emissive: cubeColor,
        emissiveIntensity: isDark ? 0.35 : 0.15,
        roughness: 0.3,
        metalness: 0.5,
        transparent: true,
        opacity: 0.85,
      })
    );
    const innerBox = new THREE.Mesh(innerBoxGeo, innerBoxMat);
    cubeGroup.add(innerBox);

    cubeGroup.position.set(-2.05, -0.95, 0.4);
    masterGroup.add(cubeGroup);

    // =========================================
    // 4. Ambient 3D Particle Dust
    // =========================================
    const particleCount = 48;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.1 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = track(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = track(
      new THREE.PointsMaterial({
        color: isDark ? 0x7dd3fc : 0x0284c7,
        size: 0.04,
        transparent: true,
        opacity: isDark ? 0.75 : 0.55,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    masterGroup.add(particles);

    const target = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      target.x = ((e.clientX / window.innerWidth) * 2 - 1) * 0.4;
      target.y = ((e.clientY / window.innerHeight) * 2 - 1) * 0.35;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden || !isVisible) return;
      const elapsed = clock.getElapsedTime();
      if (!reducedMotion) {
        // React logo gentle spin + pulsing nucleus
        reactGroup.rotation.y = elapsed * 0.45;
        reactGroup.rotation.x = Math.sin(elapsed * 0.4) * 0.2;
        const pulse = 1 + Math.sin(elapsed * 2.5) * 0.07;
        nucleus.scale.setScalar(pulse);

        // Orbiting electrons along each ellipse
        electronPivots.forEach(({ mesh, speed, offset }) => {
          const a = elapsed * speed + offset;
          mesh.position.set(Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0);
        });

        // Database stack floating & rotating
        dbGroup.rotation.y = -elapsed * 0.7;
        dbGroup.position.y = 1.05 + Math.sin(elapsed * 1.4) * 0.22;

        // Container cube floating & spinning
        cubeGroup.rotation.x = elapsed * 0.6;
        cubeGroup.rotation.y = elapsed * 0.85;
        innerBox.rotation.y = -elapsed * 1.2;
        cubeGroup.position.y = -0.95 + Math.cos(elapsed * 1.3) * 0.22;

        // Particle dust drift
        particles.rotation.y = elapsed * 0.08;

        // Smooth mouse parallax
        masterGroup.rotation.y += (target.x - masterGroup.rotation.y) * 0.05;
        masterGroup.rotation.x += (target.y - masterGroup.rotation.x) * 0.05;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return <div ref={containerRef} className="three-hero-scene" aria-hidden="true" />;
}
