'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function RobotCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene setup
    const scene = new THREE.Scene();
    const width = mount.clientWidth || 400;
    const height = mount.clientHeight || 400;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    // Materials
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0a1628,
      metalness: 0.9,
      roughness: 0.15,
      envMapIntensity: 1.2,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      metalness: 0.6,
      roughness: 0.2,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.4,
    });
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      metalness: 0.3,
      roughness: 0.05,
      transparent: true,
      opacity: 0.75,
      emissive: 0x00b8cc,
      emissiveIntensity: 0.6,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x050d1a,
      metalness: 0.95,
      roughness: 0.1,
    });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0x7b61ff,
      emissive: 0x7b61ff,
      emissiveIntensity: 0.8,
      metalness: 0.3,
      roughness: 0.2,
    });

    const robot = new THREE.Group();

    // ── HEAD ──
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.55, 0);

    // Main head box
    const headGeo = new THREE.BoxGeometry(0.9, 0.75, 0.75, 2, 2, 2);
    const head = new THREE.Mesh(headGeo, bodyMat);
    head.castShadow = true;
    headGroup.add(head);

    // Head top ridge
    const ridgeGeo = new THREE.BoxGeometry(0.5, 0.12, 0.5);
    const ridge = new THREE.Mesh(ridgeGeo, darkMat);
    ridge.position.set(0, 0.43, 0);
    headGroup.add(ridge);

    // Antenna
    const antBase = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.18, 8), darkMat);
    antBase.position.set(0, 0.56, 0);
    headGroup.add(antBase);
    const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), accentMat);
    antTip.position.set(0, 0.68, 0);
    headGroup.add(antTip);

    // Visor (wide eye strip)
    const visorGeo = new THREE.BoxGeometry(0.72, 0.18, 0.05);
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 0.08, 0.38);
    headGroup.add(visor);

    // Eye pupils (two glowing dots inside visor)
    [-0.2, 0.2].forEach((x) => {
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), accentMat);
      pupil.position.set(x, 0.08, 0.41);
      headGroup.add(pupil);
    });

    // Mouth grille
    for (let i = -2; i <= 2; i++) {
      const grille = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.04), darkMat);
      grille.position.set(i * 0.1, -0.22, 0.38);
      headGroup.add(grille);
    }

    // Side ear panels
    [-0.5, 0.5].forEach((x) => {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.35, 0.55), darkMat);
      ear.position.set(x, 0, 0);
      headGroup.add(ear);
      const earAccent = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.12), accentMat);
      earAccent.position.set(x, 0.05, 0.1);
      headGroup.add(earAccent);
    });

    robot.add(headGroup);

    // ── NECK ──
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.22, 10), darkMat);
    neck.position.set(0, 1.12, 0);
    robot.add(neck);

    // ── TORSO ──
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.3, 0);

    const torsoGeo = new THREE.BoxGeometry(1.2, 1.1, 0.65);
    const torso = new THREE.Mesh(torsoGeo, bodyMat);
    torso.castShadow = true;
    torsoGroup.add(torso);

    // Chest panel
    const chestPanel = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.55, 0.06), darkMat);
    chestPanel.position.set(0, 0.1, 0.34);
    torsoGroup.add(chestPanel);

    // Chest core reactor
    const reactorRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 12, 32), accentMat);
    reactorRing.position.set(0, 0.1, 0.38);
    torsoGroup.add(reactorRing);
    const reactorCore = new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), visorMat);
    reactorCore.position.set(0, 0.1, 0.39);
    torsoGroup.add(reactorCore);

    // Chest accent lines
    [0.18, -0.18].forEach((x) => {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.45, 0.04), glowMat);
      line.position.set(x, 0.05, 0.35);
      torsoGroup.add(line);
    });

    // Shoulder connectors
    [-0.65, 0.65].forEach((x) => {
      const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.12, 12), darkMat);
      shoulder.rotation.z = Math.PI / 2;
      shoulder.position.set(x, 0.42, 0);
      torsoGroup.add(shoulder);
    });

    // Waist
    const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.18, 12), darkMat);
    waist.position.set(0, -0.62, 0);
    torsoGroup.add(waist);

    robot.add(torsoGroup);

    // ── ARMS ──
    const makeArm = (side: number) => {
      const armGroup = new THREE.Group();
      armGroup.position.set(side * 0.82, 0.42, 0);

      // Upper arm
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.55, 10), bodyMat);
      upper.position.set(0, -0.27, 0);
      upper.castShadow = true;
      armGroup.add(upper);

      // Elbow joint
      const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), darkMat);
      elbow.position.set(0, -0.58, 0);
      armGroup.add(elbow);

      // Forearm
      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.5, 10), bodyMat);
      fore.position.set(0, -0.88, 0);
      fore.castShadow = true;
      armGroup.add(fore);

      // Forearm accent band
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.06, 10), accentMat);
      band.position.set(0, -0.78, 0);
      armGroup.add(band);

      // Hand
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.14), darkMat);
      hand.position.set(0, -1.18, 0);
      hand.castShadow = true;
      armGroup.add(hand);

      // Fingers (3 small boxes)
      for (let f = -1; f <= 1; f++) {
        const finger = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.04), bodyMat);
        finger.position.set(f * 0.055, -1.34, 0);
        armGroup.add(finger);
      }

      return armGroup;
    };

    const leftArm = makeArm(-1);
    const rightArm = makeArm(1);
    // Slight outward tilt
    leftArm.rotation.z = 0.18;
    rightArm.rotation.z = -0.18;
    robot.add(leftArm);
    robot.add(rightArm);

    // ── LEGS ──
    const makeLeg = (side: number) => {
      const legGroup = new THREE.Group();
      legGroup.position.set(side * 0.3, -0.55, 0);

      // Hip
      const hip = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), darkMat);
      hip.position.set(0, 0, 0);
      legGroup.add(hip);

      // Upper leg
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.6, 10), bodyMat);
      upper.position.set(0, -0.38, 0);
      upper.castShadow = true;
      legGroup.add(upper);

      // Knee
      const knee = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), darkMat);
      knee.position.set(0, -0.72, 0);
      legGroup.add(knee);

      // Lower leg
      const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.55, 10), bodyMat);
      lower.position.set(0, -1.06, 0);
      lower.castShadow = true;
      legGroup.add(lower);

      // Shin accent
      const shin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.3, 0.06), accentMat);
      shin.position.set(0.04, -1.0, 0.08);
      legGroup.add(shin);

      // Foot
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.35), darkMat);
      foot.position.set(0, -1.38, 0.06);
      foot.castShadow = true;
      legGroup.add(foot);

      return legGroup;
    };

    robot.add(makeLeg(-1));
    robot.add(makeLeg(1));

    // Position robot
    robot.position.set(0, -0.3, 0);
    scene.add(robot);

    // ── LIGHTING ──
    const ambient = new THREE.AmbientLight(0x0a1628, 1.5);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x00e5ff, 2.5);
    keyLight.position.set(3, 4, 3);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x7b61ff, 1.2);
    fillLight.position.set(-3, 2, -2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x00e5ff, 1.8);
    rimLight.position.set(0, -2, -4);
    scene.add(rimLight);

    const pointLight = new THREE.PointLight(0x00e5ff, 2, 6);
    pointLight.position.set(0, 1.5, 2);
    scene.add(pointLight);

    // ── MOUSE TRACKING ──
    const mouse = { x: 0, y: 0 };
    const targetRot = { x: 0, y: 0 };
    const currentRot = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRot.y = mouse.x * 0.45;
      targetRot.x = mouse.y * 0.25;
    };

    // ── SCROLL TRACKING ──
    let scrollY = 0;
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll, { passive: true });

    // ── ANIMATION ──
    let frameId: number;
    let t = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.016;

      // Lerp rotation toward mouse target
      currentRot.x += (targetRot.x - currentRot.x) * 0.06;
      currentRot.y += (targetRot.y - currentRot.y) * 0.06;

      robot.rotation.y = currentRot.y;
      robot.rotation.x = currentRot.x * 0.4;

      // Idle hover bob
      robot.position.y = -0.3 + Math.sin(t * 0.8) * 0.06;

      // Scroll-driven: zoom/tilt
      const scrollFactor = scrollY * 0.0008;
      camera.position.z = 5 - scrollFactor * 1.2;
      camera.position.y = 0.5 + scrollFactor * 0.4;

      // Antenna tip pulse
      antTip.scale.setScalar(1 + Math.sin(t * 3) * 0.15);

      // Reactor glow pulse
      reactorRing.material.emissiveIntensity = 0.3 + Math.sin(t * 2) * 0.2;

      // Arm idle swing
      leftArm.rotation.x = Math.sin(t * 0.9) * 0.08;
      rightArm.rotation.x = Math.sin(t * 0.9 + Math.PI) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    // ── RESIZE ──
    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full"
      style={{ minHeight: '380px' }}
      aria-label="Interactive 3D robot"
    />
  );
}
