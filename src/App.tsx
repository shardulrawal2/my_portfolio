/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Github, Instagram, Linkedin, Mail, Menu, X, Moon, Sun, Leaf } from 'lucide-react';
import { ShardulAI } from './components/ShardulAI';

// --- Components ---

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'a' || target.tagName.toLowerCase() === 'button' || target.closest('a') || target.closest('button') || target.closest('.cursor-pointer')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 rounded-full pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center hidden md:flex"
      animate={{
        x: mousePosition.x - 12,
        y: mousePosition.y - 12,
        scale: isHovering ? 2.5 : 1,
        backgroundColor: isHovering ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0.5)',
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
    >
      {isHovering && <span className="text-[4px] text-black font-bold">VIEW</span>}
    </motion.div>
  );
};

const PageLoadReveal = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[200] bg-bg-container flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-6xl font-serif font-bold text-text-primary flex items-center gap-4"
            >
              <div className="w-4 h-4 bg-text-primary rounded-full animate-bounce" />
              SHARDUL RAWAL
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </>
  );
};

const MagneticButton = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = e.currentTarget.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      className={`relative ${className}`}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
};

const BackgroundAnimation = ({ theme }: { theme: string }) => {
  if (theme === 'dark') {
    return (
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[#050505] opacity-50"></div>
        {/* Moon */}
        <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-white opacity-80 shadow-[0_0_50px_20px_rgba(255,255,255,0.2)]"></div>
        <div className="absolute top-16 right-16 w-32 h-32 rounded-full bg-[#050505] opacity-90"></div>
        
        {[...Array(400)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              opacity: Math.random() * 0.5 + 0.3,
            }}
            animate={{ opacity: [Math.random() * 0.5 + 0.3, 1, Math.random() * 0.5 + 0.3] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, ease: "easeInOut", delay: Math.random() * 2 }}
          />
        ))}
      </div>
    );
  }
  
  if (theme === 'monochrome') {
    return (
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-gray-200">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      </div>
    );
  }
  
  // Day mode (light)
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-gradient-to-b from-blue-300 to-blue-100">
      {/* Sun */}
      <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-yellow-400 opacity-90 shadow-[0_0_60px_30px_rgba(250,204,21,0.4)]"></div>
      
      {/* Clouds */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`cloud-${i}`}
          className="absolute bg-white rounded-full opacity-80 blur-[2px]"
          style={{
            width: Math.random() * 100 + 100 + 'px',
            height: Math.random() * 40 + 40 + 'px',
            top: Math.random() * 40 + '%',
          }}
          initial={{ left: '-20%' }}
          animate={{ left: '120%' }}
          transition={{ duration: Math.random() * 40 + 40, repeat: Infinity, ease: "linear", delay: Math.random() * 20 }}
        />
      ))}

      {/* Birds */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={`bird-${i}`}
          className="absolute text-gray-700 opacity-60 text-lg font-bold"
          style={{ top: Math.random() * 30 + 10 + '%' }}
          initial={{ left: '-10%' }}
          animate={{ left: '110%', y: [0, Math.random() * 30 - 15, 0] }}
          transition={{ duration: Math.random() * 15 + 15, repeat: Infinity, ease: "linear", delay: Math.random() * 10 }}
        >
          v
        </motion.div>
      ))}
    </div>
  );
};

const ChromaRingGame = ({ onClose }: { onClose: () => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let currentScore = 0;
    
    // Game state
    let ringRotation = 0; // 0, 1, 2, 3 (multiplied by PI/2)
    const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b']; // Red, Blue, Green, Yellow
    
    let orbs: {x: number, y: number, colorIndex: number, speed: number, angle: number, distance: number}[] = [];
    let spawnTimer = 0;
    let spawnRate = 100; // frames between spawns
    let baseSpeed = 1.5;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const ringRadius = 40;
    const ringThickness = 15;
    const orbRadius = 8;

    const keyDownHandler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "d") {
        ringRotation = (ringRotation + 1) % 4;
      } else if (e.key === "ArrowLeft" || e.key === "a") {
        ringRotation = (ringRotation - 1 + 4) % 4;
      }
    };

    const clickHandler = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      if (x > canvas.width / 2) {
        ringRotation = (ringRotation + 1) % 4;
      } else {
        ringRotation = (ringRotation - 1 + 4) % 4;
      }
    };

    window.addEventListener("keydown", keyDownHandler);
    canvas.addEventListener("mousedown", clickHandler);

    const drawRing = () => {
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const startAngle = (i * Math.PI / 2) - (Math.PI / 4) + (ringRotation * Math.PI / 2);
        const endAngle = startAngle + Math.PI / 2;
        
        ctx.arc(centerX, centerY, ringRadius, startAngle, endAngle);
        ctx.lineWidth = ringThickness;
        ctx.strokeStyle = colors[i];
        ctx.stroke();
        ctx.closePath();
      }
    };

    const spawnOrb = () => {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.max(canvas.width, canvas.height);
      const colorIndex = Math.floor(Math.random() * 4);
      
      orbs.push({
        x: centerX + Math.cos(angle) * distance,
        y: centerY + Math.sin(angle) * distance,
        colorIndex,
        speed: baseSpeed + (currentScore * 0.05),
        angle,
        distance
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      drawRing();
      
      spawnTimer++;
      if (spawnTimer >= spawnRate) {
        spawnOrb();
        spawnTimer = 0;
        if (spawnRate > 30) spawnRate -= 2; // Increase difficulty
      }

      for (let i = orbs.length - 1; i >= 0; i--) {
        const orb = orbs[i];
        orb.distance -= orb.speed;
        orb.x = centerX + Math.cos(orb.angle) * orb.distance;
        orb.y = centerY + Math.sin(orb.angle) * orb.distance;
        
        // Draw orb
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orbRadius, 0, Math.PI * 2);
        ctx.fillStyle = colors[orb.colorIndex];
        ctx.fill();
        ctx.closePath();
        
        // Collision detection
        if (orb.distance <= ringRadius + ringThickness / 2) {
          let normalizedAngle = orb.angle % (Math.PI * 2);
          if (normalizedAngle < 0) normalizedAngle += Math.PI * 2;
          
          let relativeAngle = normalizedAngle - (ringRotation * Math.PI / 2);
          if (relativeAngle < 0) relativeAngle += Math.PI * 2;
          
          let segmentHit = Math.floor(((relativeAngle + Math.PI / 4) % (Math.PI * 2)) / (Math.PI / 2));
          
          if (segmentHit === orb.colorIndex) {
            currentScore++;
            setScore(currentScore);
            orbs.splice(i, 1);
          } else {
            setGameOver(true);
            setIsPlaying(false);
            return;
          }
        }
      }
      
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("keydown", keyDownHandler);
      canvas.removeEventListener("mousedown", clickHandler);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying]);

  const startGame = () => {
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 pointer-events-auto cursor-none">
      <div className="bg-[#1a1a1a] p-8 rounded-3xl max-w-lg w-full border border-gray-800 text-center shadow-2xl relative">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-white">Chroma Ring</h3>
          <button onClick={onClose} className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"><X className="w-5 h-5 text-white" /></button>
        </div>
        
        <div className="bg-black rounded-xl mb-6 relative overflow-hidden border border-gray-800 flex justify-center items-center" style={{ height: '320px' }}>
          <canvas 
            ref={canvasRef} 
            width={400} 
            height={320} 
            className="block mx-auto cursor-pointer"
            style={{ display: isPlaying ? 'block' : 'none' }}
          />
          
          {!isPlaying && !gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 z-10 backdrop-blur-sm">
              <p className="text-gray-300 mb-6 max-w-xs text-sm">Tap left/right or use arrow keys to rotate the ring. Match the falling orbs with the correct color segment!</p>
              <button 
                onClick={startGame} 
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform cursor-pointer pointer-events-auto"
              >
                Start Game
              </button>
            </div>
          )}
          
          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-10 backdrop-blur-sm">
              <h4 className="text-3xl font-bold text-red-500 mb-2">Game Over</h4>
              <p className="text-gray-300 mb-6">Final Score: {score}</p>
              <button onClick={startGame} className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform cursor-pointer pointer-events-auto">Play Again</button>
            </div>
          )}
        </div>
        
        <div className="flex justify-between items-center text-gray-400">
          <p className="text-sm">Use <kbd className="bg-gray-800 px-2 py-1 rounded">←</kbd> <kbd className="bg-gray-800 px-2 py-1 rounded">→</kbd> or click sides</p>
          <p className="font-mono text-lg text-emerald-400">Score: {score}</p>
        </div>
      </div>
    </div>
  );
};

const Navbar = ({ theme, setTheme }: { theme: 'day' | 'dark' | 'monochrome', setTheme: (t: any) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleTheme = () => {
    if (theme === 'day') setTheme('dark');
    else if (theme === 'dark') setTheme('monochrome');
    else setTheme('day');
  };

  const getThemeIcon = () => {
    if (theme === 'dark') return <Sun className="w-5 h-5" />;
    if (theme === 'monochrome') return <Leaf className="w-5 h-5" />;
    return <Moon className="w-5 h-5" />;
  };

  return (
    <nav className="sticky top-4 z-50 mx-4 sm:mx-8 mt-4">
      <div className="glass-panel rounded-full px-6 py-4 flex items-center justify-between shadow-sm transition-colors duration-300">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm font-medium text-text-primary">Available for New Project</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
          <a href="#work" className="hover:text-text-primary transition-colors">Projects</a>
          <a href="#service" className="hover:text-text-primary transition-colors">Service</a>
          <a href="#experience" className="hover:text-text-primary transition-colors">Experience</a>
          <a href="#contact" className="hover:text-text-primary transition-colors">Contact</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-text-primary">
            {getThemeIcon()}
          </button>
          <MagneticButton>
            <a href="#contact" className="btn-accent px-6 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 group">
              Let's Talk
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </MagneticButton>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button onClick={toggleTheme} className="p-2 text-text-primary">
            {getThemeIcon()}
          </button>
          <button className="p-2 text-text-primary" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 glass-panel rounded-2xl p-4 flex flex-col gap-4 md:hidden shadow-lg text-text-primary"
          >
            <div className="flex items-center justify-around pb-4 border-b border-border-color">
              <button onClick={() => { toggleTheme(); setIsOpen(false); }} className="p-2 rounded-full bg-bg-card text-text-primary flex flex-col items-center gap-1">
                {getThemeIcon()}
                <span className="text-[10px]">Theme</span>
              </button>
            </div>
            <a href="#about" onClick={() => setIsOpen(false)} className="px-4 py-2 hover:bg-bg-card rounded-lg font-medium">About</a>
            <a href="#work" onClick={() => setIsOpen(false)} className="px-4 py-2 hover:bg-bg-card rounded-lg font-medium">Projects</a>
            <a href="#service" onClick={() => setIsOpen(false)} className="px-4 py-2 hover:bg-bg-card rounded-lg font-medium">Service</a>
            <a href="#experience" onClick={() => setIsOpen(false)} className="px-4 py-2 hover:bg-bg-card rounded-lg font-medium">Experience</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="px-4 py-2 hover:bg-bg-card rounded-lg font-medium">Contact</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -50]);
  const opacity = useTransform(scrollY, [0, 800], [1, 0]);

  return (
    <section className="relative pt-32 pb-32 px-4 sm:px-8 overflow-hidden flex flex-col items-center justify-center min-h-[80vh]">
      <motion.div style={{ y: y1, opacity }} className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        <div className="relative flex flex-col md:flex-row items-center justify-center w-full">
          {/* Name Left */}
          <motion.h1 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05, rotate: -2, color: 'var(--accent)' }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[15vw] md:text-[9vw] font-serif font-bold text-outline italic leading-none z-20 md:-mr-16 cursor-default transition-colors"
          >
            SHARDUL
          </motion.h1>

          {/* Image Center */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            whileHover={{ scale: 1.05, rotate: 2, zIndex: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ y: y2 }}
            className="relative w-56 h-72 md:w-80 md:h-[450px] overflow-hidden hero-image shrink-0 rounded-full md:rounded-[100px] z-10 border-4 border-bg-container shadow-2xl my-4 md:my-0"
          >
            <img 
              src="https://tmpfiles.org/dl/31174728/whatsappimage2026-03-29at11.14.44am.jpeg" 
              alt="Shardul Rawal" 
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Name Right */}
          <motion.h1 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05, rotate: 2, color: 'var(--accent)' }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="text-[15vw] md:text-[9vw] font-serif font-bold text-text-primary dark:text-white leading-none z-20 md:-ml-16 cursor-default transition-colors"
          >
            RAWAL
          </motion.h1>
        </div>
        
        </motion.div>

      {/* Floating Elements */}
      <motion.div style={{ opacity }} className="relative z-20 w-full max-w-6xl mx-auto mt-16 flex flex-col items-center text-center gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-2xl text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-text-primary">Web Developer & Exploring AI/ML Technologies (Student)</h2>
          <p className="text-text-secondary mb-8 text-lg">
            Building scalable web experiences while exploring intelligent systems and modern technologies.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton>
              <a href="#contact" className="inline-flex items-center justify-center gap-2 btn-accent px-8 py-3.5 rounded-full font-medium transition-all group shadow-sm w-full sm:w-auto">
                Let's collaborate
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </MagneticButton>
            <div className="flex gap-3">
              {[
                { icon: Github, label: 'GitHub', href: 'https://github.com/shardulrawal2' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/shardul-rawal-548aa8373/' },
                { icon: Mail, label: 'Email', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=shardulrawal2@gmail.com' }
              ].map((social, idx) => (
                <React.Fragment key={idx}>
                  <MagneticButton>
                    <a href={social.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 bg-bg-container border border-border-color rounded-full hover:bg-bg-card transition-colors shadow-sm group text-text-primary">
                      <social.icon className="w-5 h-5 text-text-secondary group-hover:text-text-primary transition-colors" />
                    </a>
                  </MagneticButton>
                </React.Fragment>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

const ResumeModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/60 backdrop-blur-sm cursor-none print:static print:bg-transparent print:p-0" onClick={onClose}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[90vh] bg-bg-card rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-border-color print-container print:max-h-none print:shadow-none print:border-none print:rounded-none print:overflow-visible"
      >
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 bg-black/10 hover:bg-black/20 dark:bg-white/10 dark:hover:bg-white/20 rounded-full transition-colors">
          <X className="w-5 h-5 text-text-primary" />
        </button>

        {/* Left Sidebar */}
        <div className="w-full md:w-1/3 bg-bg-container text-text-primary p-8 overflow-y-auto custom-scrollbar border-r border-border-color print:overflow-visible print:w-1/3">
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-text-primary/20 shadow-lg">
              <img src="https://tmpfiles.org/dl/31174728/whatsappimage2026-03-29at11.14.44am.jpeg" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
          
          <div className="mb-8">
            <h3 className="text-text-primary font-bold tracking-wider mb-4 text-sm uppercase">Contact</h3>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-text-primary" /> shardulrawal2@gmail.com</li>
              <li className="flex items-center gap-3"><Linkedin className="w-4 h-4 text-text-primary" /> linkedin.com/in/shardul-rawal</li>
              <li className="flex items-center gap-3"><Github className="w-4 h-4 text-text-primary" /> github.com/shardulrawal2</li>
            </ul>
          </div>

          <div className="mb-8">
            <h3 className="text-text-primary font-bold tracking-wider mb-4 text-sm uppercase">Technical Skills</h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-xs text-text-secondary mb-2 uppercase">Programming & CS</h4>
                <div className="flex flex-col gap-1">
                  {['Python', 'C/C++', 'DSA', 'System Design'].map(skill => (
                    <div key={skill} className="bg-black/5 dark:bg-white/5 px-3 py-1.5 rounded text-sm">{skill}</div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs text-text-secondary mb-2 uppercase">AI / Machine Learning</h4>
                <div className="flex flex-col gap-1">
                  {['NLP', 'Computer Vision', 'XGBoost', 'LSTM'].map(skill => (
                    <div key={skill} className="bg-black/5 dark:bg-white/5 px-3 py-1.5 rounded text-sm">{skill}</div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs text-text-secondary mb-2 uppercase">Web & Blockchain</h4>
                <div className="flex flex-col gap-1">
                  {['React', 'Tailwind CSS', 'FastAPI', 'Web3'].map(skill => (
                    <div key={skill} className="bg-black/5 dark:bg-white/5 px-3 py-1.5 rounded text-sm">{skill}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-text-primary font-bold tracking-wider mb-4 text-sm uppercase">Strengths</h3>
            <ul className="list-disc list-inside space-y-2 text-sm text-text-secondary">
              <li>Systems Thinking & Logic</li>
              <li>Strong Analytical Ability</li>
              <li>Fast Learner / Builder</li>
              <li>Real-world Application Focus</li>
            </ul>
          </div>
        </div>

        {/* Right Content */}
        <div className="w-full md:w-2/3 p-8 md:p-12 overflow-y-auto custom-scrollbar bg-bg-card text-text-primary print:overflow-visible print:w-2/3">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-bold text-text-primary mb-2">Shardul Rawal</h1>
              <h2 className="text-xl text-text-secondary font-medium">B.Tech CSE Student | Full Stack & AI Developer</h2>
            </div>
            <a 
              href="/resume.pdf" 
              download="Shardul_Rawal_Resume.pdf" 
              className="hidden sm:inline-flex btn-accent px-4 py-2 rounded-lg text-sm font-medium transition-colors print:hidden"
            >
              Download PDF
            </a>
          </div>
          
          <p className="text-text-secondary mb-10 leading-relaxed">
            Focused B.Tech CS Student specializing in AI systems, scalable architectures, and full-stack development. Strong foundation in algorithms, data-driven problem solving, and building real-world applications.
          </p>

          <div className="mb-10">
            <h3 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-text-primary rounded-full"></span> Featured Projects
            </h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-bold text-text-primary">MeshGuard <span className="text-sm font-normal text-text-secondary ml-2">🏆 Hackathon Winner</span></h4>
                <ul className="list-disc list-inside mt-2 text-text-secondary space-y-1">
                  <li>Developed a disaster chat application for offline communication.</li>
                  <li>Implemented mesh networking protocols for resilient connectivity.</li>
                  <li>Designed a lightweight, battery-efficient mobile interface.</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold text-text-primary">Paperplane-Soulbound Skill <span className="text-sm font-normal text-text-secondary ml-2">Web3, Blockchain</span></h4>
                <ul className="list-disc list-inside mt-2 text-text-secondary space-y-1">
                  <li>Built a decentralized platform for issuing soulbound tokens representing skills.</li>
                  <li>Integrated smart contracts for immutable skill verification.</li>
                  <li>Created a seamless user experience for minting and showcasing credentials.</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold text-text-primary">Polimorph AI Assistant <span className="text-sm font-normal text-text-secondary ml-2">Python, FastAPI, React</span></h4>
                <ul className="list-disc list-inside mt-2 text-text-secondary space-y-1">
                  <li>Integrated advanced NLP models for intelligent, context-aware assistance.</li>
                  <li>Built a modular architecture connecting Python APIs and a React frontend.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-text-primary rounded-full"></span> Education
            </h3>
            <div>
              <h4 className="font-bold text-text-primary">B.Tech in CS & Engineering</h4>
              <p className="text-text-secondary text-sm font-medium">VIT Vellore | 2025 - Present</p>
              <p className="text-text-secondary text-sm mt-1">Relevant Coursework: Operating Systems, OOPS C/C++ Programming, Python Programming, Data Structures and Algorithms.</p>
            </div>
          </div>

          <div className="bg-black/5 dark:bg-white/5 p-6 rounded-xl border-l-4 border-text-primary">
            <h4 className="font-bold text-text-primary mb-2 text-sm uppercase tracking-wider">X-Factor</h4>
            <p className="text-text-secondary italic">
              "I design systems, not just projects — combining AI, algorithms, and backend architecture to build scalable, real-world solutions."
            </p>
          </div>
          
          <div className="mt-8 sm:hidden print:hidden">
            <button onClick={() => window.print()} className="block w-full text-center btn-accent px-4 py-3 rounded-lg font-medium transition-colors">
              Download PDF Resume
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const About = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <section id="about" className="py-24 px-4 sm:px-8 max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-bg-card rounded-3xl p-8 md:p-16 border border-border-color shadow-sm card-glow"
      >
        <h3 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-text-primary mb-8"><span className="italic font-light">About</span> Me</h3>
        <div className="prose dark:prose-invert max-w-none text-text-secondary text-lg leading-relaxed space-y-6">
          <p>
            Hello! I'm Shardul Rawal, a passionate Web Developer with a strong foundation in building scalable, user-centric web experiences. My journey in tech is driven by an insatiable curiosity for intelligent systems and modern technologies, particularly in the realm of AI and Machine Learning.
          </p>
          <p>
            I thrive at the intersection of design and engineering, ensuring that the applications I build are not only functionally robust but also visually engaging and intuitive. Whether it's crafting a complex backend architecture or polishing a frontend interface, I approach every challenge with a problem-solving mindset.
          </p>
          <p>
            Currently, I'm a student exploring the vast possibilities of AI/ML technologies, constantly learning and applying new concepts to real-world projects. I believe in continuous growth and the power of technology to make a meaningful impact.
          </p>
          <div className="pt-6 flex flex-wrap gap-4">
            <button onClick={() => setIsResumeOpen(true)} className="btn-accent px-8 py-3 rounded-full font-medium transition-all shadow-sm hover:shadow-md flex items-center gap-2">
              Open Resume <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
      
      <AnimatePresence>
        {isResumeOpen && <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />}
      </AnimatePresence>
    </section>
  );
};

const SelectedWork = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const filters = ['All', 'Full Stack', 'AI/ML'];

  const projects = [
    {
      id: 1,
      title: 'Paperplane-Soulbound Skill',
      description: 'A decentralized application leveraging Web3 technologies to issue and verify soulbound tokens for skill credentials, ensuring immutable and verifiable professional achievements on the blockchain.',
      category: 'Full Stack',
      tags: ['Blockchain', 'Web3', 'Smart Contracts'],
      link: 'https://paperplane-nine.vercel.app/'
    },
    {
      id: 2,
      title: 'FocusCrop Extension',
      description: 'A productivity extension to help manage focus and time.',
      category: 'Full Stack',
      tags: ['Extension', 'Productivity'],
      link: 'https://github.com/shardulrawal2/focuscrop',
      badge: '⏱️ Made in 24 hrs'
    },
    {
      id: 3,
      title: 'Polimorph AI Assistant',
      description: 'An intelligent backend service for AI-driven assistance.',
      category: 'AI/ML',
      tags: ['AI', 'Backend'],
      link: 'https://github.com/shardulrawal2/polimorph-backend',
      badge: '⏱️ Made in 24 hrs'
    },
    {
      id: 4,
      title: 'MeshGuard (Disaster Chat App)',
      description: 'Offline-first chatting app for real-time communication in emergency situations.',
      category: 'Full Stack',
      tags: ['Chat', 'Offline-first', 'Real-time'],
      link: 'https://meshguard-azure.vercel.app/',
      badge: '🏆 Hackathon Winner'
    },
    {
      id: 5,
      title: 'E-commerce Website',
      description: 'A full-featured online store with cart and checkout functionality.',
      category: 'Full Stack',
      tags: ['E-commerce', 'Web'],
      link: 'https://github.com/shardulrawal2/ecomm',
      badge: '⏱️ Made in 24 hrs'
    },
    {
      id: 6,
      title: 'PitchPulse Startup Analyzer',
      description: 'AI-powered tool to analyze and evaluate startup pitches.',
      category: 'AI/ML',
      tags: ['AI', 'Analytics'],
      link: 'https://pitchpulse-opal.vercel.app/',
      badge: '⏱️ Made in 24 hrs'
    },
    {
      id: 7,
      title: 'ShadowKeep Notes App',
      description: 'A secure and intuitive web-based note-taking application.',
      category: 'Full Stack',
      tags: ['Notes', 'Web'],
      link: 'https://github.com/shardulrawal2/shadowkeep',
      badge: '⏱️ Made in 24 hrs'
    },
    {
      id: 8,
      title: 'VinnovateIT Dashboard',
      description: 'A comprehensive UI/UX dashboard for managing IT resources.',
      category: 'Full Stack',
      tags: ['Dashboard', 'UI/UX'],
      link: '#'
    },
    {
      id: 9,
      title: 'Michael Phelps Portfolio',
      description: 'A modern portfolio website built with Next.js.',
      category: 'Full Stack',
      tags: ['Portfolio', 'Next.js'],
      link: 'https://nextjs-portfolio-eight-puce.vercel.app/'
    },
    {
      id: 10,
      title: 'University Planner (Flutter - WIP)',
      description: 'A mobile application for students to plan their academic journey.',
      category: 'Full Stack',
      tags: ['Flutter', 'Mobile'],
      link: 'https://github.com/shardulrawal2/university-planner-flutter'
    }
  ];

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="work" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 relative"
      >
        <h3 className="text-3xl md:text-5xl font-serif font-bold relative z-10 tracking-tight text-text-primary">Projects</h3>
        <p className="mt-4 text-text-secondary max-w-2xl mx-auto">
          A selection of my most impactful work, ranging from full-stack applications to AI-driven tools and Web3 platforms. Each project represents a unique challenge and a tailored solution.
        </p>
      </motion.div>

      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div className="flex gap-2 bg-bg-card p-1 rounded-full border border-border-color">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === f ? 'bg-bg-container shadow-sm text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
            >
              {f}
            </button>
          ))}
        </div>
        <a href="#" className="flex items-center gap-2 text-sm font-medium border border-border-color px-6 py-2.5 rounded-full hover:bg-bg-card transition-colors text-text-primary">
          View All Work <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layoutId={`project-${project.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={project.id}
              className="group cursor-pointer card-glow rounded-2xl p-4 bg-bg-card border border-border-color"
              onClick={() => setSelectedProject(project)}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-xl font-bold text-text-primary">{project.title}</h4>
                {project.badge && (
                  <div className="bg-yellow-400 text-black text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                    {project.badge}
                  </div>
                )}
              </div>
              <p className="text-sm text-text-secondary mb-4 line-clamp-2">{project.description}</p>
              <div className="flex gap-2 flex-wrap">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium px-3 py-1 border border-border-color rounded-full text-text-secondary">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              layoutId={`project-${selectedProject.id}`}
              onClick={(e) => e.stopPropagation()}
              className="bg-bg-container w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-border-color flex flex-col max-h-[90vh]"
            >
              <div className="p-8 overflow-y-auto">
                <div className="flex justify-between items-start mb-4 gap-4">
                  <h3 className="text-3xl font-bold text-text-primary">{selectedProject.title}</h3>
                  <div className="flex gap-2">
                    <button onClick={() => setSelectedProject(null)} className="p-2 bg-bg-card hover:bg-border-color text-text-primary rounded-full transition-colors">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center mb-6">
                  <div className="flex gap-2 flex-wrap">
                    {selectedProject.tags.map((tag: string) => (
                      <span key={tag} className="text-xs font-medium px-3 py-1 border border-border-color rounded-full text-text-secondary">
                        {tag}
                      </span>
                    ))}
                    {selectedProject.badge && (
                      <span className="text-xs font-bold px-3 py-1 bg-yellow-400 text-black rounded-full">
                        {selectedProject.badge}
                      </span>
                    )}
                  </div>
                  <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="btn-accent px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 shrink-0">
                    Visit Site <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
                <div className="prose dark:prose-invert max-w-none text-text-secondary">
                  <p className="text-lg leading-relaxed mb-4">{selectedProject.description}</p>
                  <p>This project showcases advanced capabilities in {selectedProject.category.toLowerCase()} development, focusing on performance, user experience, and scalable architecture. The implementation leverages modern tools and best practices to deliver a robust solution.</p>
                  <h4 className="text-xl font-semibold text-text-primary mt-8 mb-4">Key Features</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Responsive and intuitive user interface</li>
                    <li>Optimized performance and fast load times</li>
                    <li>Secure data handling and authentication</li>
                    <li>Seamless integration with third-party services</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Services = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const services = [
    {
      title: 'Full-scale AI Agents for businesses',
      description: 'Implementing intelligent features, predictive models, and LLM integrations into modern applications.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Website Development (Personal & Business)',
      description: 'Building robust, scalable web applications from frontend interfaces to backend APIs and databases.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'UI/UX & Frontend Development',
      description: 'Designing clear and scalable interfaces for dashboards, mobile apps, and websites.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'ML Chatbots & Automation Systems',
      description: 'Creating secure, RESTful and GraphQL APIs designed for high performance and easy consumption.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <section id="service" className="py-24 px-4 sm:px-8 max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h3 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-text-primary"><span className="italic font-light">My</span> Services</h3>
      </motion.div>

      <div className="flex flex-col gap-4">
        {services.map((service, idx) => {
          const isActive = activeIndex === idx;
          return (
            <motion.div
              key={idx}
              layout
              onClick={() => setActiveIndex(isActive ? null : idx)}
              className={`cursor-pointer rounded-2xl overflow-hidden transition-colors duration-500 card-glow border ${isActive ? 'bg-bg-card border-border-color shadow-lg' : 'bg-transparent hover:bg-bg-card border-transparent border-b-border-color'}`}
            >
              <div className="p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="flex-1">
                  <motion.h4 layout className={`text-2xl md:text-4xl font-bold tracking-tight text-text-primary ${isActive ? 'mb-4' : ''}`}>
                    {service.title}
                  </motion.h4>
                  <AnimatePresence>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-text-secondary max-w-md"
                      >
                        {service.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Right side content (Arrow or Image) */}
                <div className="relative flex items-center justify-end w-full md:w-auto">
                  <AnimatePresence mode="wait">
                    {isActive ? (
                      <motion.div
                        key="image"
                        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                        animate={{ opacity: 1, scale: 1, rotate: -5 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="hidden md:block absolute right-20 w-64 h-40 rounded-xl overflow-hidden shadow-lg border-2 border-bg-container z-10"
                      >
                        <img src={service.image} alt={service.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                  
                  <motion.div layout className={`p-4 rounded-full ${isActive ? 'bg-bg-container shadow-sm border border-border-color' : ''}`}>
                    {isActive ? <X className="w-6 h-6 text-text-primary" /> : <ArrowUpRight className="w-6 h-6 text-text-secondary" />}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

const Education = () => {
  const courses = [
    { name: 'Data Structures and Algorithms', institution: 'VIT Vellore', year: '2026' },
    { name: 'Operating Systems', institution: 'VIT Vellore', year: '2026' },
    { name: 'OOPS C/C++ Programming', institution: 'VIT Vellore', year: '2026' },
    { name: 'Python Programming', institution: 'VIT Vellore', year: '2026' },
    { name: 'Web Development Bootcamp', institution: 'Online', year: '2026' },
    { name: 'Machine Learning Fundamentals', institution: 'Online', year: '2026' },
  ];

  return (
    <section id="education" className="py-24 px-4 sm:px-8 max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h3 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-text-primary"><span className="italic font-light">Courses</span></h3>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-bg-card p-6 rounded-2xl border border-border-color card-glow"
          >
            <h4 className="text-xl font-bold text-text-primary mb-2">{course.name}</h4>
            <div className="flex justify-between items-center text-text-secondary text-sm">
              <span>{course.institution}</span>
              <span className="font-mono bg-bg-container px-3 py-1 rounded-full border border-border-color">{course.year}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Publications = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const publications = [
    { 
      title: 'The Future of AI-Driven System Design', 
      category: 'Tech', 
      description: 'A comprehensive case study exploring how AI is revolutionizing system design, automating infrastructure provisioning, and optimizing performance in real-time. We analyze the shift from manual construction to intelligent orchestration, showcasing a 40% reduction in infrastructure costs. This research delves into the integration of Large Language Models (LLMs) with Infrastructure as Code (IaC) tools like Terraform and Pulumi, enabling developers to describe desired states in natural language and have the system automatically generate and apply the necessary configurations. We also examine the role of predictive analytics in anticipating traffic spikes and proactively scaling resources to maintain peak performance without over-provisioning.' 
    },
    { 
      title: 'Cognitive Biases in Modern UI', 
      category: 'Psychology', 
      description: 'An in-depth analysis of how psychological principles, such as the Zeigarnik effect and Fitts\'s Law, influence user behavior and design decisions. This article provides actionable insights for creating more intuitive and engaging web interfaces. We explore how the "Peak-End Rule" can be leveraged to create memorable user journeys, and how understanding "Choice Overload" can help designers simplify complex decision-making processes. The study also covers the impact of "Social Proof" and "Scarcity" in e-commerce environments, providing a balanced view of how these techniques can be used ethically to enhance user experience rather than manipulate it.' 
    },
    { 
      title: 'Ethics of Artificial Intelligence', 
      category: 'Philosophy', 
      description: 'Exploring the profound moral implications of AI, from algorithmic bias and data privacy to the existential questions surrounding machine consciousness and autonomy. A critical look at the responsibility of developers in shaping an ethical AI future. This piece discusses the "Trolley Problem" in the context of autonomous vehicles and the challenges of encoding human values into machine-readable logic. We also examine the socio-economic impact of AI-driven automation on the global workforce and the need for new regulatory frameworks that ensure transparency and accountability in AI decision-making. The article concludes with a call for "Value Alignment" – a collaborative effort between technologists, ethicists, and policymakers to ensure AI serves the common good.' 
    },
    { 
      title: 'The Architecture of Scalable Web Apps', 
      category: 'Tech', 
      description: 'A deep dive into modern web infrastructure, focusing on microservices, load balancing, and database sharding. This article outlines the strategies necessary to ensure high availability, fault tolerance, and performance at scale. We discuss the transition from monolithic architectures to distributed systems, highlighting the benefits of containerization with Docker and orchestration with Kubernetes. The case study includes a detailed analysis of "Event-Driven Architecture" using message brokers like Kafka and RabbitMQ to decouple services and improve system resilience. We also cover the importance of "Observability" – using distributed tracing, logging, and metrics to maintain a clear view of system health in complex, multi-layered environments.' 
    },
  ];

  return (
    <section id="publications" className="py-24 px-4 sm:px-8 max-w-5xl mx-auto">
      <h3 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-text-primary mb-12"><span className="italic font-light">Writing &</span> Publications</h3>
      <div className="grid gap-6">
        {publications.map((pub, idx) => (
          <div key={idx} className="bg-bg-card rounded-3xl p-8 border border-border-color shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">{pub.category}</span>
            <h4 className="text-2xl font-bold mb-2 mt-1">{pub.title}</h4>
            <p className="text-text-secondary leading-relaxed">{pub.description}</p>
            <button className="text-text-primary font-medium hover:underline mt-4">Read More</button>
          </div>
        ))}
      </div>
    </section>
  );
};


const Experience = () => {
  const experiences = [
    { company: 'Open Source', role: 'Contributor', period: '2025 – Present' },
    { company: 'VIT Vellore', role: 'B.Tech CSE', period: '2025 – Present' },
    { company: 'Nashik Cambridge School', role: 'Student', period: '2015 – 2023' },
    { company: 'Don Bosco Sindhudurg', role: 'Student', period: '2010 – 2015' },
  ];

  return (
    <section id="experience" className="py-24 px-4 sm:px-8 max-w-5xl mx-auto">
      <div className="bg-bg-card rounded-3xl p-8 md:p-16 border border-border-color shadow-sm card-glow">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-text-primary"><span className="italic font-light">Work Experience /</span> Education</h3>
        </motion.div>

        <div className="flex flex-col gap-8">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-border-color pb-8 last:border-0 last:pb-0 gap-4"
            >
              <div>
                <h4 className="text-2xl font-bold mb-1 text-text-primary">{exp.company}</h4>
                <p className="text-text-secondary">{exp.role}</p>
              </div>
              <div className="text-sm font-mono text-text-secondary bg-bg-container border border-border-color px-4 py-2 rounded-full">
                {exp.period}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-4 sm:px-8 text-center max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="flex flex-col items-center"
      >
        <h2 className="text-5xl md:text-7xl font-serif font-bold tracking-tighter mb-6 text-text-primary">Let's <span className="italic font-light">build</span> together</h2>
        <p className="text-xl text-text-secondary mb-12 max-w-2xl">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
        </p>
        
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=shardulrawal2@gmail.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 btn-accent px-8 py-4 rounded-full text-lg font-medium transition-all group shadow-md hover:shadow-lg hover:-translate-y-1">
          Say Hello
          <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </a>

        <div className="mt-24 flex flex-wrap justify-center gap-4">
          <a href="https://github.com/shardulrawal2" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full border border-border-color hover:bg-text-primary hover:text-bg-container transition-colors font-medium text-sm text-text-primary">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/shardul-rawal-548aa8373/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full border border-border-color hover:bg-text-primary hover:text-bg-container transition-colors font-medium text-sm text-text-primary">
            LinkedIn
          </a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=shardulrawal2@gmail.com" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full border border-border-color hover:bg-text-primary hover:text-bg-container transition-colors font-medium text-sm text-text-primary flex items-center gap-2">
            <Mail className="w-5 h-5" />
            Gmail
          </a>
        </div>
        
        <p className="mt-16 text-sm text-text-secondary">
          © {new Date().getFullYear()} Shardul Rawal. All rights reserved.
        </p>
      </motion.div>
    </section>
  );
};

export default function App() {
  const [theme, setTheme] = useState<'day' | 'dark' | 'monochrome'>('day');
  
  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  return (
    <PageLoadReveal>
      <div className="min-h-screen bg-bg-main text-text-primary transition-colors duration-300 p-2 sm:p-4 md:p-6 lg:p-8 cursor-none">
        <CustomCursor />
        {/* Main Floating Container */}
        <div className="bg-bg-container rounded-[2.5rem] shadow-lg overflow-hidden relative max-w-[1440px] mx-auto border border-border-color transition-colors duration-300">
          <BackgroundAnimation theme={theme} />
          <Navbar theme={theme} setTheme={setTheme} />
          <main className="relative z-10">
            <Hero />
            <About />
            <SelectedWork />
            <Services />
            <Publications />
            <Education />
            <Experience />
            <Contact />
          </main>
          <ShardulAI />
        </div>
      </div>
    </PageLoadReveal>
  );
}
