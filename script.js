// Wait for the DOM to be ready
document.addEventListener('DOMContentLoaded', (event) => {
  
  // === Interactive Hero Canvas Background ===
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  let particles = [];
  const mouse = { x: null, y: null };
  
  // Create animated particles
  class Particle {
    constructor(x, y) {
      this.x = x || Math.random() * canvas.width;
      this.y = y || Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 1.5;
      this.speedY = (Math.random() - 0.5) * 1.5;
      this.opacity = Math.random() * 0.5 + 0.3;
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      // Wrap around edges
      if (this.x > canvas.width) this.x = 0;
      if (this.x < 0) this.x = canvas.width;
      if (this.y > canvas.height) this.y = 0;
      if (this.y < 0) this.y = canvas.height;
    }
    
    draw() {
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  // Initialize particles
  function initParticles() {
    particles = [];
    for (let i = 0; i < 50; i++) {
      particles.push(new Particle());
    }
  }
  
  // Draw lines between nearby particles
  function drawConnections() {
    const maxDistance = 150;
    
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < maxDistance) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.2 * (1 - distance / maxDistance)})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }
  
  // Draw mouse interaction circle
  function drawMouseInteraction() {
    if (mouse.x !== null && mouse.y !== null) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 100, 0, Math.PI * 2);
      ctx.stroke();
      
      // Repel particles on mouse
      for (let i = 0; i < particles.length; i++) {
        const dx = mouse.x - particles[i].x;
        const dy = mouse.y - particles[i].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          const angle = Math.atan2(dy, dx);
          const force = (100 - distance) / 100;
          particles[i].speedX -= Math.cos(angle) * force * 2;
          particles[i].speedY -= Math.sin(angle) * force * 2;
        }
      }
    }
  }
  
  // Animation loop
  function animate() {
    // Clear canvas with semi-transparent background for trail effect
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Update and draw particles
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });
    
    // Draw connections between particles
    drawConnections();
    
    // Draw mouse interaction
    drawMouseInteraction();
    
    requestAnimationFrame(animate);
  }
  
  // Mouse movement tracking
  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  
  // Mouse leave
  document.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });
  
  // Handle window resize
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
  
  // Start animation
  initParticles();
  animate();
  tsParticles.load("tsparticles", {
    // Set background to transparent so the CSS background color shows
    background: {
      color: {
        value: "transparent"
      }
    },
    // Keep particles in the hero section, not fullscreen
    fullScreen: {
      enable: false,
      zIndex: -1
    },
    particles: {
      // Number of particles
      number: {
        value: 80,
        density: {
          enable: true,
          value_area: 800
        }
      },
      // Particle color
      color: {
        value: "#555555"
      },
      // Particle shape
      shape: {
        type: "circle"
      },
      // Particle opacity
      opacity: {
        value: 0.5,
        random: false,
        anim: {
          enable: false
        }
      },
      // Particle size
      size: {
        value: 3,
        random: true,
        anim: {
          enable: false
        }
      },
      // Link particles together
      links: {
        enable: true,
        distance: 150,
        color: "#888888",
        opacity: 0.4,
        width: 1
      },
      // Particle movement
      move: {
        enable: true,
        speed: 2,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out",
        bounce: false
      }
    },
    // --- THIS IS THE INTERACTIVE PART ---
    interactivity: {
      detectsOn: "canvas",
      events: {
        // Make particles "repulse" (move away) on mouse hover
        onHover: {
          enable: true,
          mode: "repulse"
        },
        // Make particles "push" (add more) on click
        onClick: {
          enable: true,
          mode: "push"
        },
        resize: true
      },
      // Configuration for the modes
      modes: {
        repulse: {
          distance: 100,
          duration: 0.4
        },
        push: {
          particles_nb: 4
        }
      }
    },
    detectRetina: true
  });
});