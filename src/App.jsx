import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';

// 3D Robot Component
const Robot3D = ({ animation = 'idle' }) => {
  const groupRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  
  useFrame((state) => {
    if (!groupRef.current) return;
    
    const t = state.clock.getElapsedTime();
    
    if (animation === 'idle') {
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.1;
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.05;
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
    } else if (animation === 'dance') {
      groupRef.current.position.y = Math.sin(t * 2) * 0.3;
      groupRef.current.rotation.y = Math.sin(t * 1.5) * 0.5;
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = Math.sin(t * 3) * 0.8;
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = -Math.sin(t * 3) * 0.8;
      }
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1, 1.5, 0.6]} />
        <meshStandardMaterial color="#3B82F6" metalness={0.8} roughness={0.2} emissive="#00D9FF" emissiveIntensity={0.2} />
      </mesh>
      <group ref={headRef} position={[0, 1.2, 0]}>
        <mesh>
          <boxGeometry args={[0.8, 0.8, 0.6]} />
          <meshStandardMaterial color="#60A5FA" metalness={0.9} roughness={0.1} emissive="#00D9FF" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[-0.2, 0.1, 0.31]}>
          <boxGeometry args={[0.15, 0.15, 0.05]} />
          <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1} />
        </mesh>
        <mesh position={[0.2, 0.1, 0.31]}>
          <boxGeometry args={[0.15, 0.15, 0.05]} />
          <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.4]} />
          <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0, 0.7, 0]}>
          <sphereGeometry args={[0.08]} />
          <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1} />
        </mesh>
      </group>
      <group ref={leftArmRef} position={[-0.7, 0.4, 0]}>
        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[0.25, 0.8, 0.25]} />
          <meshStandardMaterial color="#3B82F6" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>
      <group ref={rightArmRef} position={[0.7, 0.4, 0]}>
        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[0.25, 0.8, 0.25]} />
          <meshStandardMaterial color="#3B82F6" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>
      <mesh position={[-0.25, -1.2, 0]}>
        <boxGeometry args={[0.3, 0.8, 0.3]} />
        <meshStandardMaterial color="#2563EB" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0.25, -1.2, 0]}>
        <boxGeometry args={[0.3, 0.8, 0.3]} />
        <meshStandardMaterial color="#2563EB" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh rotation={[Math.PI/2, 0, 0]} position={[0, -1.6, 0]}>
        <torusGeometry args={[1.5, 0.02, 16, 100]} />
        <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={0.8} transparent opacity={0.6} />
      </mesh>
    </group>
  );
};

// Floating Particles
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
          <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={0.5} transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  );
};

// Modal Component
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
      <div 
        className="relative bg-gradient-to-br from-[#0A0E27] to-[#1E293B] border border-[#00D9FF]/30 rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-[#00D9FF] transition-colors text-2xl"
        >
          ✕
        </button>
        <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] bg-clip-text text-transparent">
          {title}
        </h2>
        <div className="text-white">{children}</div>
      </div>
    </div>
  );
};

// Notification Toast
const Toast = ({ message, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[100] animate-slide-up">
      <div className="bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
        <span className="text-2xl">✓</span>
        <span className="font-semibold">{message}</span>
      </div>
    </div>
  );
};

function App() {
  const [currentAnimation, setCurrentAnimation] = useState('idle');
  const [activeLanguage, setActiveLanguage] = useState(null);
  const [selectedLang, setSelectedLang] = useState('EN');
  const [stats, setStats] = useState({ megastore: 0, languages: 0, interactions: 0 });
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedCapability, setSelectedCapability] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  
  const statsRef = useRef(null);
  const interactiveRef = useRef(null);

  // Language content
  const content = {
    EN: {
      hero: {
        greeting: "¡Hola! I'm Tokyo",
        subtitle: "Your intelligent companion for tourism, hospitality, and interactive experiences. Deployed across Madrid's iconic venues.",
        startBtn: "Start Interaction ↓",
        demoBtn: "Watch Demo"
      },
      capabilities: {
        title: "Discover Tokyo's Capabilities"
      }
    },
    ES: {
      hero: {
        greeting: "¡Hola! Soy Tokyo",
        subtitle: "Tu compañero inteligente para turismo, hospitalidad y experiencias interactivas. Desplegado en lugares icónicos de Madrid.",
        startBtn: "Iniciar Interacción ↓",
        demoBtn: "Ver Demo"
      },
      capabilities: {
        title: "Descubre las Capacidades de Tokyo"
      }
    },
    FR: {
      hero: {
        greeting: "¡Hola! Je suis Tokyo",
        subtitle: "Votre compagnon intelligent pour le tourisme, l'hôtellerie et les expériences interactives. Déployé dans les lieux emblématiques de Madrid.",
        startBtn: "Démarrer l'Interaction ↓",
        demoBtn: "Voir la Démo"
      },
      capabilities: {
        title: "Découvrez les Capacités de Tokyo"
      }
    }
  };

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
    showNotification(`Playing greeting in ${lang}`);
    
    setTimeout(() => {
      setActiveLanguage(null);
      setCurrentAnimation('idle');
    }, 2000);
  };

  const scrollToInteractive = () => {
    interactiveRef.current?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      setCurrentAnimation('wave');
      setTimeout(() => setCurrentAnimation('idle'), 3000);
    }, 1000);
  };

  const handleLanguageChange = (lang) => {
    setSelectedLang(lang);
    showNotification(`Language changed to ${lang}`);
  };

  const showNotification = (message) => {
    setToastMessage(message);
    setShowToast(true);
  };

  const handleBooking = () => {
    setShowBookingModal(true);
  };

  const handleCapabilityClick = (cap) => {
    setSelectedCapability(cap);
    setCurrentAnimation('dance');
    setTimeout(() => setCurrentAnimation('idle'), 4000);
  };

  const handleSocialClick = (platform) => {
    showNotification(`Opening ${platform}...`);
    // In production, you'd open actual links:
    // window.open('https://linkedin.com/company/futuravive', '_blank');
  };

  const capabilities = [
    {
      icon: '🏨',
      title: 'Tourism & Hospitality',
      description: 'Guiding visitors at Madrid Tourism Center with multi-language support',
      badge: 'Live in Madrid',
      details: 'Tokyo assists 1000+ tourists daily at Madrid\'s main tourism center, providing information in 12 languages, giving directions, and offering personalized recommendations.'
    },
    {
      icon: '✈️',
      title: 'Airport & Transportation',
      description: 'Ordering taxis at Barajas T4, helping travelers 24/7',
      badge: 'Active 24/7',
      details: 'Deployed at Barajas Airport T4, Tokyo helps travelers order taxis through the PideTaxi app, provides flight information, and assists with special needs requests.'
    },
    {
      icon: '🎭',
      title: 'Events & Entertainment',
      description: 'RTVE red carpet appearances and interactive event experiences',
      badge: '500+ Events',
      details: 'Tokyo has been the star of over 500 events, including RTVE\'s red carpet, corporate launches, and trade shows, engaging attendees with interactive experiences.'
    },
    {
      icon: '🏥',
      title: 'Healthcare & Therapy',
      description: 'Cognitive exercises and companionship for elderly care',
      badge: 'Therapeutic AI',
      details: 'In healthcare settings, Tokyo provides cognitive stimulation exercises, medication reminders, and companionship for elderly patients, reducing loneliness and improving mental health.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0E27] via-[#1E293B] to-[#0A0E27] text-white overflow-x-hidden">
      {/* Toast Notification */}
      <Toast 
        message={toastMessage} 
        isVisible={showToast} 
        onClose={() => setShowToast(false)} 
      />

      {/* Demo Modal */}
      <Modal 
        isOpen={showDemoModal} 
        onClose={() => setShowDemoModal(false)}
        title="Watch Tokyo in Action"
      >
        <div className="space-y-4">
          <div className="aspect-video bg-gradient-to-br from-[#00D9FF]/20 to-[#8B5CF6]/20 rounded-xl flex items-center justify-center border border-[#00D9FF]/30">
            <div className="text-center">
              <div className="text-6xl mb-4">🎥</div>
              <p className="text-gray-300">Demo video would play here</p>
              <p className="text-sm text-gray-400 mt-2">Showing Tokyo's interactions at Madrid Tourism Center</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {['Tourism Demo', 'Airport Service', 'Event Highlight'].map((demo, i) => (
              <button 
                key={i}
                onClick={() => showNotification(`Playing: ${demo}`)}
                className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-[#00D9FF]/50 transition-all"
              >
                <div className="text-2xl mb-2">▶️</div>
                <div className="text-sm">{demo}</div>
              </button>
            ))}
          </div>
        </div>
      </Modal>

      {/* Booking Modal */}
      <Modal 
        isOpen={showBookingModal} 
        onClose={() => setShowBookingModal(false)}
        title="Book Tokyo for Your Event"
      >
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); showNotification('Booking request sent!'); setShowBookingModal(false); }}>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Company Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-[#00D9FF] focus:outline-none"
              placeholder="Your company"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Email</label>
            <input 
              type="email" 
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-[#00D9FF] focus:outline-none"
              placeholder="contact@company.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Event Type</label>
            <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-[#00D9FF] focus:outline-none">
              <option>Corporate Event</option>
              <option>Trade Show</option>
              <option>Tourism Center</option>
              <option>Healthcare Facility</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Message</label>
            <textarea 
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-[#00D9FF] focus:outline-none h-24"
              placeholder="Tell us about your event..."
            ></textarea>
          </div>
          <button 
            type="submit"
            className="w-full px-8 py-4 bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] rounded-xl font-semibold hover:shadow-lg hover:shadow-[#00D9FF]/50 transition-all"
          >
            Send Booking Request
          </button>
        </form>
      </Modal>

      {/* Capability Detail Modal */}
      <Modal 
        isOpen={selectedCapability !== null} 
        onClose={() => setSelectedCapability(null)}
        title={selectedCapability?.title || ''}
      >
        {selectedCapability && (
          <div className="space-y-4">
            <div className="text-6xl text-center mb-4">{selectedCapability.icon}</div>
            <div className="text-lg text-gray-300 leading-relaxed">{selectedCapability.details}</div>
            <div className="flex gap-2 flex-wrap">
              <span className="px-3 py-1 bg-[#00D9FF]/20 border border-[#00D9FF]/40 rounded-full text-sm">
                {selectedCapability.badge}
              </span>
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm">
                Available Now
              </span>
            </div>
            <button 
              onClick={handleBooking}
              className="w-full px-8 py-4 bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] rounded-xl font-semibold hover:shadow-lg transition-all mt-6"
            >
              Book This Service
            </button>
          </div>
        )}
      </Modal>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0E27]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] bg-clip-text text-transparent cursor-pointer">
            FUTURA VIVE
          </div>
          <div className="flex gap-4">
            {['ES', 'EN', 'FR'].map(lang => (
              <button 
                key={lang}
                onClick={() => handleLanguageChange(lang)}
                className={`px-3 py-1 text-sm border rounded-lg transition-all ${
                  selectedLang === lang 
                    ? 'border-[#00D9FF] bg-[#00D9FF]/10 text-[#00D9FF]' 
                    : 'border-white/20 hover:bg-white/10'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative pt-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(#00D9FF 1px, transparent 1px), linear-gradient(90deg, #00D9FF 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center z-10">
          <div className="text-center lg:text-left space-y-6">
            <div className="inline-block px-4 py-2 bg-[#00D9FF]/10 border border-[#00D9FF]/30 rounded-full text-[#00D9FF] text-sm mb-4">
              🤖 AI-Powered Social Robot
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-white via-[#00D9FF] to-[#8B5CF6] bg-clip-text text-transparent">
                {content[selectedLang].hero.greeting}
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-xl">
              {content[selectedLang].hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button 
                onClick={scrollToInteractive}
                className="px-8 py-4 bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] rounded-xl font-semibold hover:shadow-lg hover:shadow-[#00D9FF]/50 transition-all transform hover:scale-105"
              >
                {content[selectedLang].hero.startBtn}
              </button>
              <button 
                onClick={() => setShowDemoModal(true)}
                className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl font-semibold hover:bg-white/10 transition-all"
              >
                {content[selectedLang].hero.demoBtn}
              </button>
            </div>
          </div>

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
          </div>
        </div>
      </section>

      {/* Interactive Explorer */}
      <section ref={interactiveRef} className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              {content[selectedLang].capabilities.title} <span className="bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] bg-clip-text text-transparent">Capabilities</span>
            </h2>
            <p className="text-xl text-gray-300">Interact with voice samples in multiple languages</p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="h-[400px] relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0A0E27] to-[#1E293B]">
                <Canvas>
                  <PerspectiveCamera makeDefault position={[0, 0, 6]} />
                  <ambientLight intensity={0.6} />
                  <spotLight position={[5, 5, 5]} intensity={1} color="#00D9FF" />
                  <spotLight position={[-5, 5, -5]} intensity={0.5} color="#8B5CF6" />
                  <Suspense fallback={null}>
                    <Robot3D animation={currentAnimation} />
                  </Suspense>
                  <OrbitControls 
                    enableZoom={true} 
                    enablePan={false}
                    minDistance={4}
                    maxDistance={10}
                  />
                </Canvas>
              </div>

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
                      <div className={`text-2xl transition-transform ${activeLanguage === lang.code ? 'animate-pulse' : ''}`}>🔊</div>
                    </div>
                  </button>
                ))}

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
            <p className="text-xl text-gray-300">Real deployments across Spain's leading venues</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, index) => (
              <button
                key={index}
                onClick={() => handleCapabilityClick(cap)}
                className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#00D9FF]/50 transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-[#00D9FF]/20 text-left"
              >
                <div className="absolute top-4 right-4 px-3 py-1 bg-[#00D9FF]/20 border border-[#00D9FF]/40 rounded-full text-xs text-[#00D9FF]">
                  {cap.badge}
                </div>
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">{cap.icon}</div>
                <h3 className="text-xl font-bold mb-2">{cap.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{cap.description}</p>
                <div className="mt-4 text-[#00D9FF] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Click to learn more →
                </div>
              </button>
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
        <div className="absolute inset-0 bg-gradient-to-br from-[#00D9FF]/20 via-transparent to-[#8B5CF6]/20"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to bring Tokyo to <br />
            <span className="bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] bg-clip-text text-transparent">your venue?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">Join leading brands using Robot Tokyo for unforgettable experiences</p>
          
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <button 
              onClick={handleBooking}
              className="px-10 py-5 bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-[#00D9FF]/50 transition-all transform hover:scale-105"
            >
              Book Tokyo for Your Event
            </button>
            <button 
              onClick={() => { setShowBookingModal(true); showNotification('Opening demo scheduler...'); }}
              className="px-10 py-5 bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
            >
              Schedule a Demo
            </button>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 inline-block">
            <div className="text-sm text-gray-400 mb-2">Contact Futura VIVE</div>
            <a 
              href="mailto:roberto.menendez@futuravive.com"
              className="text-lg font-semibold mb-4 hover:text-[#00D9FF] transition-colors inline-block"
            >
              roberto.menendez@futuravive.com
            </a>
            <div className="flex gap-4 justify-center mt-4">
              <button 
                onClick={() => handleSocialClick('LinkedIn')}
                className="w-10 h-10 rounded-full bg-[#00D9FF]/20 border border-[#00D9FF]/40 flex items-center justify-center hover:bg-[#00D9FF]/30 transition-all hover:scale-110"
              >
                💼
              </button>
              <button 
                onClick={() => handleSocialClick('Instagram')}
                className="w-10 h-10 rounded-full bg-[#00D9FF]/20 border border-[#00D9FF]/40 flex items-center justify-center hover:bg-[#00D9FF]/30 transition-all hover:scale-110"
              >
                📷
              </button>
              <button 
                onClick={() => handleSocialClick('Website')}
                className="w-10 h-10 rounded-full bg-[#00D9FF]/20 border border-[#00D9FF]/40 flex items-center justify-center hover:bg-[#00D9FF]/30 transition-all hover:scale-110"
              >
                🌐
              </button>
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
}

export default App;