import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, MeshDistortMaterial } from '@react-three/drei';

// 3D Robot Component
const Robot3D = ({ isInteractive = false, animation = 'idle' }) => {
  const groupRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  
  useFrame((state) => {
    if (!groupRef.current) return;
    
    const t = state.clock.getElapsedTime();
    
    if (animation === 'idle') {
      // Gentle floating animation
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.1;
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.05;
      
      // Head bobbing
      if (headRef.current) {
        headRef.current.rotation.x = Math.sin(t * 0.8) * 0.05;
      }
    } else if (animation === 'wave') {
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = Math.sin(t * 3) * 0.5 - 0.5;
      }
    } else if (animation === 'greet') {
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 2) * 0.3;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1, 1.5, 0.6]} />
        <meshStandardMaterial 
          color="#3B82F6" 
          metalness={0.8} 
          roughness={0.2}
          emissive="#00D9FF"
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* Head */}
      <group ref={headRef} position={[0, 1.2, 0]}>
        <mesh>
          <boxGeometry args={[0.8, 0.8, 0.6]} />
          <meshStandardMaterial 
            color="#60A5FA" 
            metalness={0.9} 
            roughness={0.1}
            emissive="#00D9FF"
            emissiveIntensity={0.3}
          />
        </mesh>
        
        {/* Eyes */}
        <mesh position={[-0.2, 0.1, 0.31]}>
          <boxGeometry args={[0.15, 0.15, 0.05]} />
          <meshStandardMaterial 
            color="#00D9FF" 
            emissive="#00D9FF"
            emissiveIntensity={1}
          />
        </mesh>
        <mesh position={[0.2, 0.1, 0.31]}>
          <boxGeometry args={[0.15, 0.15, 0.05]} />
          <meshStandardMaterial 
            color="#00D9FF" 
            emissive="#00D9FF"
            emissiveIntensity={1}
          />
        </mesh>
        
        {/* Antenna */}
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.4]} />
          <meshStandardMaterial 
            color="#00D9FF" 
            emissive="#00D9FF"
            emissiveIntensity={0.8}
          />
        </mesh>
        <mesh position={[0, 0.7, 0]}>
          <sphereGeometry args={[0.08]} />
          <meshStandardMaterial 
            color="#00D9FF" 
            emissive="#00D9FF"
            emissiveIntensity={1}
          />
        </mesh>
      </group>
      
      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.7, 0.4, 0]}>
        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[0.25, 0.8, 0.25]} />
          <meshStandardMaterial 
            color="#3B82F6" 
            metalness={0.7} 
            roughness={0.3}
          />
        </mesh>
      </group>
      
      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.7, 0.4, 0]}>
        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[0.25, 0.8, 0.25]} />
          <meshStandardMaterial 
            color="#3B82F6" 
            metalness={0.7} 
            roughness={0.3}
          />
        </mesh>
      </group>
      
      {/* Legs */}
      <mesh position={[-0.25, -1.2, 0]}>
        <boxGeometry args={[0.3, 0.8, 0.3]} />
        <meshStandardMaterial 
          color="#2563EB" 
          metalness={0.6} 
          roughness={0.4}
        />
      </mesh>
      <mesh position={[0.25, -1.2, 0]}>
        <boxGeometry args={[0.3, 0.8, 0.3]} />
        <meshStandardMaterial 
          color="#2563EB" 
          metalness={0.6} 
          roughness={0.4}
        />
      </mesh>
      
      {/* Hologram Ring Effect */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.6, 0]}>
        <torusGeometry args={[1.5, 0.02, 16, 100]} />
        <meshStandardMaterial 
          color="#00D9FF" 
          emissive="#00D9FF"
          emissiveIntensity={0.8}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  );
};

// Floating Particles Background
const FloatingParticles = () => {
  const particlesRef = useRef();
  
  useFrame((state) => {
    if (!particlesRef.current) return;
    particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
  });

  const particles = Array.from({ length: 50 }, (_, i) => {
    const x = (Math.random() - 0.5) * 20;
    const y = (Math.random() - 0.5) * 20;
    const z = (Math.random() - 0.5) * 20;
    return { x, y, z, scale: Math.random() * 0.5 + 0.1 };
  });

  return (
    <group ref={particlesRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]} scale={p.scale}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial 
            color="#00D9FF" 
            emissive="#00D9FF"
            emissiveIntensity={0.5}
            transparent
            opacity={0.4}
          />
        </mesh>
      ))}
    </group>
  );
};

// Main App Component
const MeetTokyoApp = () => {
  const [currentAnimation, setCurrentAnimation] = useState('idle');
  const [activeLanguage, setActiveLanguage] = useState(null);
  const [stats, setStats] = useState({ megastore: 0, languages: 0, interactions: 0 });
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const statsRef = useRef(null);

  // Animate stats counter when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isStatsVisible) {
          setIsStatsVisible(true);
          animateStats();
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [isStatsVisible]);

  const animateStats = () => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setStats({
        megastore: Math.floor(500 * progress),
        languages: Math.floor(12 * progress),
        interactions: Math.floor(1000 * progress)
      });

      if (step >= steps) clearInterval(timer);
    }, interval);
  };

  const playVoice = (lang) => {
    setActiveLanguage(lang);
    setCurrentAnimation('greet');
    
    // Simulate voice playback
    setTimeout(() => {
      setActiveLanguage(null);
      setCurrentAnimation('idle');
    }, 2000);
  };

  const capabilities = [
    {
      icon: '🏨',
      title: 'Tourism & Hospitality',
      description: 'Guiding visitors at Madrid Tourism Center with multi-language support',
      badge: 'Live in Madrid'
    },
    {
      icon: '✈️',
      title: 'Airport & Transportation',
      description: 'Ordering taxis at Barajas T4, helping travelers 24/7',
      badge: 'Active 24/7'
    },
    {
      icon: '🎭',
      title: 'Events & Entertainment',
      description: 'RTVE red carpet appearances and interactive event experiences',
      badge: '500+ Events'
    },
    {
      icon: '🏥',
      title: 'Healthcare & Therapy',
      description: 'Cognitive exercises and companionship for elderly care',
      badge: 'Therapeutic AI'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0E27] via-[#1E293B] to-[#0A0E27] text-white overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0E27]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] bg-clip-text text-transparent">
            FUTURA VIVE
          </div>
          <div className="flex gap-4">
            <button className="px-3 py-1 text-sm border border-[#00D9FF]/30 rounded-lg hover:bg-[#00D9FF]/10 transition-all">
              ES
            </button>
            <button className="px-3 py-1 text-sm border border-white/20 rounded-lg hover:bg-white/10 transition-all">
              EN
            </button>
            <button className="px-3 py-1 text-sm border border-white/20 rounded-lg hover:bg-white/10 transition-all">
              FR
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative pt-20">
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(#00D9FF 1px, transparent 1px), linear-gradient(90deg, #00D9FF 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center z-10">
          {/* Left: Text */}
          <div className="text-center lg:text-left space-y-6">
            <div className="inline-block px-4 py-2 bg-[#00D9FF]/10 border border-[#00D9FF]/30 rounded-full text-[#00D9FF] text-sm mb-4">
              🤖 AI-Powered Social Robot
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-white via-[#00D9FF] to-[#8B5CF6] bg-clip-text text-transparent">
                ¡Hola!
              </span>
              <br />
              I'm Tokyo
            </h1>
            <p className="text-xl text-gray-300 max-w-xl">
              Your intelligent companion for tourism, hospitality, and interactive experiences. Deployed across Madrid's iconic venues.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button className="px-8 py-4 bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] rounded-xl font-semibold hover:shadow-lg hover:shadow-[#00D9FF]/50 transition-all transform hover:scale-105">
                Start Interaction ↓
              </button>
              <button className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl font-semibold hover:bg-white/10 transition-all">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Right: 3D Robot */}
          <div className="h-[500px] lg:h-[600px] relative">
            <Canvas>
              <PerspectiveCamera makeDefault position={[0, 0, 8]} />
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} color="#00D9FF" />
              <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8B5CF6" />
              <Suspense fallback={null}>
                <Robot3D animation={currentAnimation} />
                <FloatingParticles />
              </Suspense>
              <OrbitControls 
                enableZoom={false} 
                enablePan={false}
                autoRotate={currentAnimation === 'idle'}
                autoRotateSpeed={0.5}
              />
            </Canvas>
            
            {/* Holographic effect overlay */}
            <div className="absolute inset-0 bg-gradient-radial from-[#00D9FF]/20 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#00D9FF] rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#00D9FF] rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Interactive Explorer Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Discover Tokyo's <span className="bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] bg-clip-text text-transparent">Capabilities</span>
            </h2>
            <p className="text-xl text-gray-300">
              Interact with voice samples in multiple languages
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* 3D Robot Viewer */}
              <div className="h-[400px] relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0A0E27] to-[#1E293B]">
                <Canvas>
                  <PerspectiveCamera makeDefault position={[0, 0, 6]} />
                  <ambientLight intensity={0.6} />
                  <spotLight position={[5, 5, 5]} intensity={1} color="#00D9FF" />
                  <spotLight position={[-5, 5, -5]} intensity={0.5} color="#8B5CF6" />
                  <Suspense fallback={null}>
                    <Robot3D isInteractive animation={currentAnimation} />
                  </Suspense>
                  <OrbitControls 
                    enableZoom={true} 
                    enablePan={false}
                    minDistance={4}
                    maxDistance={10}
                  />
                </Canvas>
                
                {/* Instructions overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#0A0E27]/90 backdrop-blur-sm border border-[#00D9FF]/30 rounded-xl p-4">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-[#00D9FF]">🔄</span>
                    <span>Drag to rotate</span>
                    <span className="text-[#00D9FF]">•</span>
                    <span className="text-[#00D9FF]">🔍</span>
                    <span>Scroll to zoom</span>
                  </div>
                </div>
              </div>

              {/* Voice Samples */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold mb-6">Voice Samples</h3>
                
                {[
                  { code: 'ES', name: 'Spanish', greeting: '¡Hola! Bienvenido' },
                  { code: 'EN', name: 'English', greeting: 'Hello! Welcome' },
                  { code: 'FR', name: 'French', greeting: 'Bonjour! Bienvenue' },
                  { code: 'PT', name: 'Portuguese', greeting: 'Olá! Bem-vindo' }
                ].map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => playVoice(lang.code)}
                    className={`w-full p-4 rounded-xl border transition-all transform hover:scale-105 ${
                      activeLanguage === lang.code
                        ? 'bg-gradient-to-r from-[#00D9FF]/20 to-[#3B82F6]/20 border-[#00D9FF]'
                        : 'bg-white/5 border-white/10 hover:border-[#00D9FF]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00D9FF] to-[#3B82F6] flex items-center justify-center text-xl font-bold">
                          {lang.code}
                        </div>
                        <div className="text-left">
                          <div className="font-semibold">{lang.name}</div>
                          <div className="text-sm text-gray-400">{lang.greeting}</div>
                        </div>
                      </div>
                      <div className={`text-2xl transition-transform ${activeLanguage === lang.code ? 'animate-pulse' : ''}`}>
                        🔊
                      </div>
                    </div>
                  </button>
                ))}

                {/* Status indicator */}
                <div className="flex items-center gap-2 text-sm text-gray-400 mt-6">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                  <span>AI Active • Processing Natural Language</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              What Tokyo <span className="bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] bg-clip-text text-transparent">Can Do</span>
            </h2>
            <p className="text-xl text-gray-300">
              Real deployments across Spain's leading venues
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, index) => (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#00D9FF]/50 transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-[#00D9FF]/20"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-[#00D9FF]/20 border border-[#00D9FF]/40 rounded-full text-xs text-[#00D9FF]">
                  {cap.badge}
                </div>

                {/* Icon */}
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">
                  {cap.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-2">{cap.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {cap.description}
                </p>

                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#00D9FF]/0 to-[#8B5CF6]/0 group-hover:from-[#00D9FF]/10 group-hover:to-[#8B5CF6]/10 rounded-2xl transition-all pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0E27]/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Tokyo in <span className="bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] bg-clip-text text-transparent">Numbers</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { value: stats.megastore, suffix: 'm²', label: 'Robot Megastore', sublabel: 'Largest in Europe' },
              { value: stats.languages, suffix: '+', label: 'Languages', sublabel: 'Multi-lingual AI' },
              { value: stats.interactions, suffix: '+', label: 'Daily Interactions', sublabel: 'Active deployments' }
            ].map((stat, index) => (
              <div key={index} className="text-center p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">
                <div className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] bg-clip-text text-transparent mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-xl font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-gray-400">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00D9FF]/20 via-transparent to-[#8B5CF6]/20"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to bring Tokyo to <br />
            <span className="bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] bg-clip-text text-transparent">
              your venue?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join leading brands using Robot Tokyo for unforgettable experiences
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <button className="px-10 py-5 bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-[#00D9FF]/50 transition-all transform hover:scale-105">
              Book Tokyo for Your Event
            </button>
            <button className="px-10 py-5 bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl font-bold text-lg hover:bg-white/10 transition-all">
              Schedule a Demo
            </button>
          </div>

          {/* Contact */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 inline-block">
            <div className="text-sm text-gray-400 mb-2">Contact Futura VIVE</div>
            <div className="text-lg font-semibold mb-4">
              roberto.menendez@futuravive.com
            </div>
            <div className="flex gap-4 justify-center">
              <a href="#" className="w-10 h-10 rounded-full bg-[#00D9FF]/20 border border-[#00D9FF]/40 flex items-center justify-center hover:bg-[#00D9FF]/30 transition-all">
                💼
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#00D9FF]/20 border border-[#00D9FF]/40 flex items-center justify-center hover:bg-[#00D9FF]/30 transition-all">
                📷
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#00D9FF]/20 border border-[#00D9FF]/40 flex items-center justify-center hover:bg-[#00D9FF]/30 transition-all">
                🌐
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10 text-center text-gray-400 text-sm">
        <div className="max-w-7xl mx-auto">
          <p>© 2025 Futura VIVE - Leading the robotics revolution in Spain</p>
          <p className="mt-2">Mockup created by Omega • AI Agents • 3D Web • Apps</p>
        </div>
      </footer>
    </div>
  );
};

export default MeetTokyoApp;