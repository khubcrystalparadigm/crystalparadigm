"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface LabelProps {
  show: boolean;
  title: string;
  desc: string;
  style: React.CSSProperties;
}

function EngineLabel({ show, title, desc, style }: LabelProps) {
  return (
    <div
      style={style}
      className={`absolute transition-all duration-700 ease-out z-20 hidden md:flex items-center gap-3 whitespace-nowrap pointer-events-none ${
        show ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
      }`}
    >
      <div className="flex flex-col items-start bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-purple-100/80 shadow-md shadow-purple-500/5">
        <span className="text-[11px] font-bold text-primary font-heading uppercase tracking-wider">{title}</span>
        <span className="text-[10px] text-text-secondary font-medium mt-0.5">{desc}</span>
      </div>
      <div className="w-12 h-[1px] bg-gradient-to-r from-primary/40 to-transparent order-first" />
    </div>
  );
}

export function TurbineEngine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress relative to the screen viewport
      const start = rect.top - windowHeight;
      const end = rect.bottom;
      const progress = Math.max(0, Math.min(1, -start / (end - start)));
      setScrollPercent(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // â”€â”€ 1. Setup Scene, Camera and WebGL Renderer â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const scene = new THREE.Scene();
    
    // Soft ambient atmospheric background color to match design system
    scene.background = null; 

    const width = container.clientWidth;
    const height = container.clientHeight;
    
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 8); // Centered looking down Z axis

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // â”€â”€ 2. Premium Materials (Apple-Hardware Render Style) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x8a95a5,
      metalness: 0.95,
      roughness: 0.18,
    });

    const nickelSuperalloyMat = new THREE.MeshStandardMaterial({
      color: 0x5a6375,
      metalness: 0.9,
      roughness: 0.28,
    });

    const polishedGoldMat = new THREE.MeshStandardMaterial({
      color: 0xccb08c,
      metalness: 0.88,
      roughness: 0.15,
    });

    const glassCasingMat = new THREE.MeshPhysicalMaterial({
      color: 0xeef2f7,
      metalness: 0.1,
      roughness: 0.1,
      transparent: true,
      opacity: 0.35,
      transmission: 0.9,
      ior: 1.5,
      side: THREE.DoubleSide
    });

    const interiorCeramicMat = new THREE.MeshStandardMaterial({
      color: 0xfbfbfb,
      roughness: 0.65,
      metalness: 0.05,
      emissive: new THREE.Color(0x8a5cf5), // Deep purple glowing TBC
      emissiveIntensity: 0,
    });

    const shaftMat = new THREE.MeshStandardMaterial({
      color: 0x272d37,
      metalness: 0.9,
      roughness: 0.3,
    });

    // â”€â”€ 3. Procedural Engine Components Assembly â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const engineGroup = new THREE.Group();
    scene.add(engineGroup);

    // Dynamic animation groups (for chronological separation timeline)
    const intakeConeGroup = new THREE.Group();
    const frontFanGroup = new THREE.Group();
    const compressorGroup = new THREE.Group();
    const shaftGroup = new THREE.Group();
    const combustionGroup = new THREE.Group();
    const turbineGroup = new THREE.Group();
    const nozzleGroup = new THREE.Group();
    const casingLeft = new THREE.Group();
    const casingRight = new THREE.Group();

    engineGroup.add(intakeConeGroup);
    engineGroup.add(frontFanGroup);
    engineGroup.add(compressorGroup);
    engineGroup.add(shaftGroup);
    engineGroup.add(combustionGroup);
    engineGroup.add(turbineGroup);
    engineGroup.add(nozzleGroup);
    engineGroup.add(casingLeft);
    engineGroup.add(casingRight);

    // Helper: Add rim ring details to components for high complexity
    const addRibs = (group: THREE.Group, radius: number, depth: number, count: number, material: THREE.Material) => {
      for (let i = 0; i < count; i++) {
        const torusGeom = new THREE.TorusGeometry(radius, 0.02, 8, 48);
        const ring = new THREE.Mesh(torusGeom, material);
        ring.rotation.x = Math.PI / 2;
        ring.position.z = -depth / 2 + (depth / (count - 1)) * i;
        group.add(ring);
      }
    };

    // A. Front Intake Cone
    const coneGeom = new THREE.ConeGeometry(0.3, 0.7, 32);
    coneGeom.rotateX(Math.PI / 2); // align along Z
    const intakeCone = new THREE.Mesh(coneGeom, polishedGoldMat);
    intakeConeGroup.add(intakeCone);
    intakeConeGroup.position.z = 2.4;

    // B. Front Fan Stages (Large curved blades)
    const fanHubGeom = new THREE.CylinderGeometry(0.35, 0.35, 0.18, 32);
    fanHubGeom.rotateX(Math.PI / 2);
    const fanHub = new THREE.Mesh(fanHubGeom, titaniumMat);
    frontFanGroup.add(fanHub);

    // 18 Curved blades
    const numBlades = 18;
    for (let i = 0; i < numBlades; i++) {
      const angle = (i / numBlades) * Math.PI * 2;
      const bladeGeom = new THREE.BoxGeometry(0.015, 0.85, 0.16);
      bladeGeom.translate(0, 0.42, 0); // extend outwards
      const blade = new THREE.Mesh(bladeGeom, titaniumMat);
      
      blade.rotation.z = angle;
      blade.rotation.y = 0.35; // twist angle for aerodynamics
      frontFanGroup.add(blade);
    }
    frontFanGroup.position.z = 2.05;

    // C. Compressor Stages
    const compStages = 3;
    for (let s = 0; s < compStages; s++) {
      const stageGroup = new THREE.Group();
      stageGroup.position.z = 1.4 - s * 0.4;

      const scale = 1.0 - s * 0.08;
      const discGeom = new THREE.CylinderGeometry(0.32 * scale, 0.32 * scale, 0.1, 32);
      discGeom.rotateX(Math.PI / 2);
      const disc = new THREE.Mesh(discGeom, nickelSuperalloyMat);
      stageGroup.add(disc);

      const numCompBlades = 22 - s * 2;
      for (let i = 0; i < numCompBlades; i++) {
        const angle = (i / numCompBlades) * Math.PI * 2;
        const bGeom = new THREE.BoxGeometry(0.01, 0.45 * scale, 0.08);
        bGeom.translate(0, 0.22 * scale, 0);
        const b = new THREE.Mesh(bGeom, titaniumMat);
        b.rotation.z = angle;
        b.rotation.y = 0.45;
        stageGroup.add(b);
      }
      compressorGroup.add(stageGroup);
    }

    // D. Main Central Shaft
    const shaftGeom = new THREE.CylinderGeometry(0.12, 0.12, 4.4, 32);
    shaftGeom.rotateX(Math.PI / 2);
    const mainShaft = new THREE.Mesh(shaftGeom, shaftMat);
    shaftGroup.add(mainShaft);
    shaftGroup.position.z = 0.2;

    // E. Combustion Section
    const innerCombustionGeom = new THREE.CylinderGeometry(0.36, 0.36, 0.9, 32, 1, true);
    innerCombustionGeom.rotateX(Math.PI / 2);
    const innerCeramicShield = new THREE.Mesh(innerCombustionGeom, interiorCeramicMat);
    combustionGroup.add(innerCeramicShield);

    const outerCombustionGeom = new THREE.CylinderGeometry(0.68, 0.68, 0.9, 32, 1, true);
    outerCombustionGeom.rotateX(Math.PI / 2);
    const outerCombustion = new THREE.Mesh(outerCombustionGeom, polishedGoldMat);
    combustionGroup.add(outerCombustion);

    addRibs(combustionGroup, 0.68, 0.9, 3, titaniumMat);
    combustionGroup.position.z = -0.3;

    // F. Turbine Stages
    const turbStages = 2;
    for (let t = 0; t < turbStages; t++) {
      const stageGroup = new THREE.Group();
      stageGroup.position.z = -1.0 - t * 0.45;

      const scale = 0.85 + t * 0.05;
      const tDiscGeom = new THREE.CylinderGeometry(0.35 * scale, 0.35 * scale, 0.08, 32);
      tDiscGeom.rotateX(Math.PI / 2);
      const tDisc = new THREE.Mesh(tDiscGeom, nickelSuperalloyMat);
      stageGroup.add(tDisc);

      const numTurbBlades = 26;
      for (let i = 0; i < numTurbBlades; i++) {
        const angle = (i / numTurbBlades) * Math.PI * 2;
        const bGeom = new THREE.BoxGeometry(0.008, 0.35 * scale, 0.06);
        bGeom.translate(0, 0.17 * scale, 0);
        const b = new THREE.Mesh(bGeom, nickelSuperalloyMat);
        b.rotation.z = angle;
        b.rotation.y = 0.6;
        stageGroup.add(b);
      }
      turbineGroup.add(stageGroup);
    }

    // G. Rear Exhaust Nozzle
    const nozzleGeom = new THREE.CylinderGeometry(0.25, 0.14, 0.7, 32);
    nozzleGeom.rotateX(Math.PI / 2);
    const nozzle = new THREE.Mesh(nozzleGeom, titaniumMat);
    nozzleGroup.add(nozzle);
    nozzleGroup.position.z = -2.1;

    // H. Outer Casing (Left and Right halves)
    // Left Half Casing
    const casingLeftGeom = new THREE.CylinderGeometry(1.05, 1.05, 4.2, 48, 1, true, 0, Math.PI);
    casingLeftGeom.rotateX(Math.PI / 2);
    const leftCasingPanel = new THREE.Mesh(casingLeftGeom, glassCasingMat);
    casingLeft.add(leftCasingPanel);
    addRibs(casingLeft, 1.05, 4.2, 6, titaniumMat);
    casingLeft.position.z = 0.2;

    // Right Half Casing
    const casingRightGeom = new THREE.CylinderGeometry(1.05, 1.05, 4.2, 48, 1, true, Math.PI, Math.PI);
    casingRightGeom.rotateX(Math.PI / 2);
    const rightCasingPanel = new THREE.Mesh(casingRightGeom, glassCasingMat);
    casingRight.add(rightCasingPanel);
    addRibs(casingRight, 1.05, 4.2, 6, titaniumMat);
    casingRight.position.z = 0.2;

    // Position overall engine slightly back to frame nicely in screen
    engineGroup.position.set(0, 0.1, -1.2);
    engineGroup.rotation.y = -Math.PI / 4; // default angle to reveal 3D depth
    engineGroup.rotation.x = Math.PI / 18;

    // â”€â”€ 4. Floating Ambient Particles â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const particleCount = 60;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    interface ParticleSpeed {
      x: number;
      y: number;
      z: number;
    }
    const particleSpeeds: ParticleSpeed[] = [];

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 5;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1.5;
      particleSpeeds.push({
        y: Math.random() * 0.005 + 0.002,
        x: (Math.random() - 0.5) * 0.002,
        z: (Math.random() - 0.5) * 0.002
      });
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    
    const pMaterial = new THREE.PointsMaterial({
      color: 0x9f7aea,
      size: 0.05,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particleGeometry, pMaterial);
    scene.add(particleSystem);

    // â”€â”€ 5. Lighting Setup (Premium Studio Lighting & Colors) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight1.position.set(5, 8, 5);
    scene.add(dirLight1);

    // Cyan reflection fill
    const fillLight = new THREE.PointLight(0x00d2ff, 2.5, 15);
    fillLight.position.set(-6, -2, 4);
    scene.add(fillLight);

    // Purple rim glow light
    const rimLight = new THREE.PointLight(0x8a5cf5, 3.5, 12);
    rimLight.position.set(4, 2, -3);
    scene.add(rimLight);

    // Central internal glow point light (brightens when exploded)
    const combustionLight = new THREE.PointLight(0xa78bfa, 0, 5);
    combustionLight.position.set(0, 0, -0.3);
    combustionGroup.add(combustionLight);

    // â”€â”€ 6. Mouse Parallax & Smooth Interactions Tracking â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Target rotation limits (-5Â° to +5Â°)
      targetX = ((y / rect.height) - 0.5) * (Math.PI / 18);
      targetY = ((x / rect.width) - 0.5) * (Math.PI / 18);
    };

    container.addEventListener("mousemove", handleMouseMove);

    // â”€â”€ 7. Animation Loop with watch assembly Timeline â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    let explosionProgress = 0.0;
    let animationFrameId: number;

    const animate = () => {
      // A. Smooth Lerp Mouse Parallax with Easing
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      
      // Apply parallax base to overall engineGroup
      engineGroup.rotation.x = Math.PI / 18 + currentX;
      engineGroup.rotation.y = -Math.PI / 4 + currentY;

      // Apply slow, baseline rotation representing continuous operation
      frontFanGroup.rotation.z += 0.02 + explosionProgress * 0.015;
      compressorGroup.children.forEach((child, index) => {
        child.rotation.z += (0.025 + index * 0.005);
      });
      turbineGroup.children.forEach((child, index) => {
        child.rotation.z += (0.035 - index * 0.005);
      });

      // B. Smooth Lerp Explosion Timeline
      const targetProgress = container.matches(":hover") ? 1.0 : 0.0;
      explosionProgress += (targetProgress - explosionProgress) * 0.06;

      // Apply assembly transitions using timeline stages (0.0 to 1.5s scaled)
      // Step 1: Front intake cone slides forward (delay: 0.0 - 0.4s)
      const t1 = Math.max(0, Math.min(1, explosionProgress / 0.3));
      intakeConeGroup.position.z = 2.4 + t1 * 0.6;

      // Step 2: Front fan separates (delay: 0.3s - 0.7s)
      const t2 = Math.max(0, Math.min(1, (explosionProgress - 0.2) / 0.3));
      frontFanGroup.position.z = 2.05 + t2 * 0.5;

      // Step 3: Compressor stages separate (delay: 0.5s - 0.9s)
      const t3 = Math.max(0, Math.min(1, (explosionProgress - 0.33) / 0.3));
      compressorGroup.children.forEach((stage, idx) => {
        // Stage 1, 2 and 3 offsets
        const baseZ = 1.4 - idx * 0.4;
        stage.position.z = baseZ + t3 * (0.35 * (3 - idx));
      });

      // Step 4: Turbine stages and Nozzle separate (delay: 0.9s - 1.3s)
      const t4 = Math.max(0, Math.min(1, (explosionProgress - 0.6) / 0.3));
      turbineGroup.children.forEach((stage, idx) => {
        const baseZ = -1.0 - idx * 0.45;
        stage.position.z = baseZ - t4 * (0.3 * (idx + 1));
      });
      nozzleGroup.position.z = -2.1 - t4 * 0.7;

      // Step 5: Casing splits left/right (delay: 1.1s - 1.5s)
      const t5 = Math.max(0, Math.min(1, (explosionProgress - 0.73) / 0.27));
      casingLeft.position.x = -t5 * 0.75;
      casingRight.position.x = t5 * 0.75;

      // Step 6: Internal ceramic coating glow (delay: 1.3s - 1.5s)
      const t6 = Math.max(0, Math.min(1, (explosionProgress - 0.85) / 0.15));
      interiorCeramicMat.emissiveIntensity = t6 * 2.2;
      combustionLight.intensity = t6 * 4.0;

      // Step 7: Apply scroll zoom and rotation transition
      const targetZoom = 8.0 - scrollPercent * 2.5; // Zoom in as scroll moves down
      camera.position.z += (targetZoom - camera.position.z) * 0.1;
      engineGroup.rotation.y += scrollPercent * 0.8;

      // C. Move particles
      const positions = particleSystem.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += particleSpeeds[i].y;
        positions[i * 3] += particleSpeeds[i].x;
        positions[i * 3 + 2] += particleSpeeds[i].z;

        // Reset if float too high
        if (positions[i * 3 + 1] > 2.5) {
          positions[i * 3 + 1] = -2.5;
          positions[i * 3] = (Math.random() - 0.5) * 5;
        }
      }
      particleSystem.geometry.attributes.position.needsUpdate = true;
      pMaterial.opacity = 0.15 + explosionProgress * 0.2; // glow particles boost when exploded

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // â”€â”€ 8. Resize Handler â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const handleResize = () => {
      if (!container || !canvas) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // Clean up
    return () => {
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      
      // Memory cleanup: dispose geometries and materials
      coneGeom.dispose();
      fanHubGeom.dispose();
      casingLeftGeom.dispose();
      casingRightGeom.dispose();
      innerCombustionGeom.dispose();
      outerCombustionGeom.dispose();
      particleGeometry.dispose();
      
      titaniumMat.dispose();
      nickelSuperalloyMat.dispose();
      polishedGoldMat.dispose();
      glassCasingMat.dispose();
      interiorCeramicMat.dispose();
      shaftMat.dispose();
      pMaterial.dispose();
      
      renderer.dispose();
    };
  }, [scrollPercent]);

  return (
    <div 
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full aspect-square flex items-center justify-center p-4 sm:p-6 select-none"
    >
      {/* Blueprint turbine vector design behind the 3D model (<10% opacity) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06] select-none">
        <svg width="90%" height="90%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="46" stroke="var(--primary)" strokeWidth="0.25" strokeDasharray="2,2" />
          <circle cx="50" cy="50" r="38" stroke="var(--primary)" strokeWidth="0.25" />
          <circle cx="50" cy="50" r="28" stroke="var(--primary)" strokeWidth="0.5" strokeDasharray="4,4" />
          <circle cx="50" cy="50" r="14" stroke="var(--primary)" strokeWidth="0.25" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="var(--primary)" strokeWidth="0.1" strokeDasharray="1,2" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="var(--primary)" strokeWidth="0.1" strokeDasharray="1,2" />
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * Math.PI) / 12;
            const x2 = 50 + 38 * Math.cos(angle);
            const y2 = 50 + 38 * Math.sin(angle);
            return <line key={i} x1="50" y1="50" x2={x2} y2={y2} stroke="var(--primary)" strokeWidth="0.15" opacity="0.6" />;
          })}
        </svg>
      </div>

      {/* Decorative concentric rings */}
      <div className="absolute inset-0 border border-purple-100/30 rounded-full pointer-events-none animate-breath" />
      <div className="absolute inset-8 border border-primary/10 border-dashed rounded-full pointer-events-none animate-slow-rotate" />
      
      {/* Dynamic atmospheric radial background glow */}
      <div className="absolute inset-16 bg-gradient-to-tr from-primary/10 via-purple-500/5 to-blue-500/10 rounded-full blur-[50px] opacity-75 pointer-events-none animate-pulse-glow" />

      {/* Render Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full relative z-10 block cursor-grab active:cursor-grabbing outline-none"
        style={{ maxWidth: "100%", maxHeight: "100%" }}
      />

      {/* Structured Floating Labels (watch assembly labels) */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <EngineLabel
          show={isHovered}
          title="Intake Cone & Front Fan"
          desc="Titanium Superalloy Blades"
          style={{ top: "8%", left: "4%" }}
        />
        <EngineLabel
          show={isHovered}
          title="Split-Panel Outer Casing"
          desc="Glass-Ceramic Matrix Composite"
          style={{ top: "18%", right: "4%" }}
        />
        <EngineLabel
          show={isHovered}
          title="Multi-Stage Compressor"
          desc="Functionally Graded Disc Array"
          style={{ top: "45%", left: "2%" }}
        />
        <EngineLabel
          show={isHovered}
          title="Combustion & Thermal Shield"
          desc="LZO Ceramic (1400Â°C Active Shield)"
          style={{ bottom: "28%", right: "2%" }}
        />
        <EngineLabel
          show={isHovered}
          title="Refractory Alloy Turbine"
          desc="9-Element High Entropy Core"
          style={{ bottom: "8%", left: "6%" }}
        />
      </div>

      {/* Centered Instruction Badge */}
      <div className={`absolute bottom-4 z-20 text-[11px] font-medium tracking-wide px-4 py-1.5 bg-white/70 hover:bg-white/90 backdrop-blur-md rounded-full border border-purple-100/50 text-text-secondary shadow-sm transition-all duration-300 ${isHovered ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}>
        Hover engine to explore layers
      </div>
    </div>
  );
}
