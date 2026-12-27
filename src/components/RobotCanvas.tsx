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
    camera.position.set(0, 1.05, 3.9);
    camera.lookAt(0, 0.95, 0);

    let renderer: THREE.WebGLRenderer;
    // Without WebGL the dock stays empty, and the rest of the site keeps working.
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Materials
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x5b2be0,
      metalness: 0.05,
      roughness: 0.55,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0x8fdcff,
      metalness: 0.05,
      roughness: 0.4,
      emissive: 0x8fdcff,
      emissiveIntensity: 0.35,
    });
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x150a40,
      metalness: 0.1,
      roughness: 0.25,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x2c1c78,
      metalness: 0.1,
      roughness: 0.6,
    });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.05,
      roughness: 0.5,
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
    const ambient = new THREE.HemisphereLight(0xffffff, 0xa99cf5, 2.2);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(3, 4, 3);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.8);
    fillLight.position.set(-3, 2, -2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xb9d8ff, 0.8);
    rimLight.position.set(0, -2, -4);
    scene.add(rimLight);

    // ── MOUSE TRACKING ──
    const mouse = { x: 0, y: 0 };
    const targetRot = { x: 0, y: 0 };
    const currentRot = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRot.y = Math.max(-0.7, Math.min(0.7, mouse.x * 0.08));
      targetRot.x = Math.max(-0.3, Math.min(0.35, mouse.y * 0.05));
    };

    // ── REACTIONS ──
    let cheer = 0;
    const onCheer = () => { cheer = 1.4; };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('robot:cheer', onCheer);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── ANIMATION ──
    let frameId = 0;
    let t = 0;
    let last = 0;

    const animate = (now = 0) => {
      if (!still) frameId = requestAnimationFrame(animate);
      // 30 frames a second is plenty for a small dock
      if ((now && now - last < 32) || !mount.clientWidth) return;
      last = now;
      t += 0.032;
      currentRot.x += (targetRot.x - currentRot.x) * 0.12;
      currentRot.y += (targetRot.y - currentRot.y) * 0.12;
      robot.rotation.y = currentRot.y;
      headGroup.rotation.y = currentRot.y * 0.6;
      headGroup.rotation.x = -currentRot.x;
      cheer = Math.max(0, cheer - 0.032);
      robot.position.y = -0.3 + Math.sin(t * 1.6) * 0.03 + Math.abs(Math.sin(cheer * 6)) * 0.25 * Math.min(1, cheer);
      antTip.scale.setScalar(1 + Math.sin(t * 3) * 0.15);
      leftArm.rotation.z = 0.18 + (cheer ? -2.4 * Math.min(1, cheer) : 0);
      rightArm.rotation.z = -0.18 + (cheer ? 2.4 * Math.min(1, cheer) : 0);
      renderer.render(scene, camera);
    };
    animate();

    // ── RESIZE ──
    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    // The dock is hidden during a flight, so follow its real size.
    const sizes = new ResizeObserver(handleResize);
    sizes.observe(mount);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('robot:cheer', onCheer);
      sizes.disconnect();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="robot" aria-hidden="true" />;
}
