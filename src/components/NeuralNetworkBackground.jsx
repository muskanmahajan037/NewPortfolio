import React, { useEffect, useRef } from 'react';
import './NeuralNetworkBackground.css';

const NeuralNetworkBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    
    // Configuration
    const particleCount = Math.min(Math.floor(window.innerWidth / 15), 100);
    const connectionDistance = 150;
    const mouseRadius = 150;
    
    const mouse = {
      x: null,
      y: null,
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        // Layering/Depth for 3D feel
        this.z = Math.random() * 1.8 + 0.2; 
        this.vx = (Math.random() - 0.5) * 0.2 * this.z;
        this.vy = (Math.random() - 0.5) * 0.2 * this.z;
        this.radius = Math.random() * 1.5 + 0.5;
        this.opacity = 0.15 * this.z + 0.1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        // Mouse interaction (more subtle)
        if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < mouseRadius) {
                const force = (mouseRadius - distance) / mouseRadius;
                this.x -= dx * force * 0.01;
                this.y -= dy * force * 0.01;
            }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * this.z, 0, Math.PI * 2);
        
        // Use CSS variable for color (responsive to theme)
        const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#38bdf8';
        const particleOpacity = this.opacity + 0.1;
        ctx.fillStyle = primaryColor.startsWith('#') ? hexToRGBA(primaryColor, particleOpacity) : primaryColor;
        
        // Add glow for premium look
        if (this.z > 1.0) {
          ctx.shadowBlur = 15 * this.z;
          ctx.shadowColor = primaryColor;
        }
        
        ctx.fill();
        ctx.shadowBlur = 0; 
      }
    }

    // Helper to convert hex to rgba
    function hexToRGBA(hex, alpha) {
        let r = parseInt(hex.slice(1, 3), 16),
            g = parseInt(hex.slice(3, 5), 16),
            b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    const initParticles = () => {
      particles = [];
      const density = window.innerWidth < 768 ? 40 : 25;
      const currentParticleCount = Math.floor(window.innerWidth / density);
      for (let i = 0; i < currentParticleCount; i++) {
        particles.push(new Particle());
      }
    };

    const drawLines = () => {
      const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#22d3ee';
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          if (Math.abs(particles[i].z - particles[j].z) > 0.6) continue;

          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          const maxDist = connectionDistance * (particles[i].z + particles[j].z) / 2;

          if (distance < maxDist) {
            ctx.beginPath();
            const opacity = 0.2 * (1 - distance / maxDist) * particles[i].z;
            ctx.strokeStyle = accentColor.startsWith('#') ? hexToRGBA(accentColor, opacity) : accentColor;
            ctx.lineWidth = 0.4 * particles[i].z;
            
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      drawLines();
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    
    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="neural-network-canvas"
    />
  );
};

export default NeuralNetworkBackground;
