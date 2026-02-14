import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function ThreeScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Configuration de la scène
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Variables pour le contrôle de la souris
    let mouseX = 0;
    let mouseY = 0;
    const targetRotationX = 0;
    const targetRotationY = 0;
    let currentRotationX = 0;
    let currentRotationY = 0;

    // Gestion du mouvement de la souris
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Lumières
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffb3ba, 1, 100);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xc9a88f, 0.5, 100);
    pointLight2.position.set(-10, -10, -10);
    scene.add(pointLight2);

    const spotLight = new THREE.SpotLight(0xffc7d4, 1);
    spotLight.position.set(0, 10, 0);
    spotLight.angle = 0.3;
    spotLight.penumbra = 1;
    scene.add(spotLight);

    // Particules
    const particleCount = 1000;
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesPositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
      particlesPositions[i] = (Math.random() - 0.5) * 20;
    }

    particlesGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlesPositions, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      color: 0xc9a88f,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Torus wireframe
    const torusGeometry = new THREE.TorusGeometry(3, 0.4, 32, 100);
    const torusMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4a5a5,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.z = -3;
    scene.add(torus);

    // Sphères flottantes avec animation
    const spheres: THREE.Mesh[] = [];
    const sphereData = [
      { position: [-3, 2, 0], color: 0xffd700, speed: 0.01 },
      { position: [3, -2, 2], color: 0xc9a88f, speed: 0.012 },
      { position: [0, 3, -2], color: 0xffb3ba, speed: 0.008 },
      { position: [-4, -3, 1], color: 0xffd700, speed: 0.013 },
      { position: [4, 1, -1], color: 0xffc7d4, speed: 0.009 },
      { position: [2, 3, 1], color: 0xffd700, speed: 0.011 },
      { position: [-2, -1, -2], color: 0xd4a5a5, speed: 0.014 },
      { position: [1, -3, 0], color: 0xffd700, speed: 0.01 },
    ];

    sphereData.forEach((data) => {
      const geometry = new THREE.SphereGeometry(0.8, 64, 64);
      const material = new THREE.MeshStandardMaterial({
        color: data.color,
        roughness: 0.2,
        metalness: 0.1,
      });
      const sphere = new THREE.Mesh(geometry, material);
      sphere.position.set(...data.position);
      sphere.userData.speed = data.speed;
      sphere.userData.initialY = data.position[1];
      spheres.push(sphere);
      scene.add(sphere);
    });

    // Animation
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Rotation des particules
      particlesMesh.rotation.y = elapsedTime * 0.05;

      // Rotation du torus
      torus.rotation.x = elapsedTime * 0.2;
      torus.rotation.y = elapsedTime * 0.3;

      // Animation des sphères
      spheres.forEach((sphere, index) => {
        sphere.position.y = sphere.userData.initialY + Math.sin(elapsedTime * sphere.userData.speed * 100) * 0.5;
        sphere.rotation.x += 0.01;
        sphere.rotation.y += 0.01;
      });

      // Contrôle de la caméra avec la souris (360 degrés)
      currentRotationX += (mouseY * Math.PI - currentRotationX) * 0.05;
      currentRotationY += (mouseX * Math.PI - currentRotationY) * 0.05;

      const radius = 10;
      camera.position.x = Math.sin(currentRotationY) * Math.cos(currentRotationX) * radius;
      camera.position.y = Math.sin(currentRotationX) * radius;
      camera.position.z = Math.cos(currentRotationY) * Math.cos(currentRotationX) * radius;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    // Gestion du redimensionnement
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Nettoyage
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      torusGeometry.dispose();
      torusMaterial.dispose();
      spheres.forEach(sphere => {
        sphere.geometry.dispose();
        (sphere.material as THREE.Material).dispose();
      });
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0" />;
}