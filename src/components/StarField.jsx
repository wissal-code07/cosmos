import React, { useEffect, useRef } from 'react';
import './StarField.css';

const StarField = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Generate stars
    const stars = Array.from({ length: 300 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.2,
      alpha: Math.random(),
      speed: Math.random() * 0.008 + 0.002,
      offset: Math.random() * Math.PI * 2,
    }));

    // Shooting stars
    const shootingStars = [];
    let nextShoot = Date.now() + 2000 + Math.random() * 3000;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw stars
      stars.forEach(star => {
        star.alpha = 0.3 + 0.7 * Math.abs(Math.sin(Date.now() * star.speed + star.offset));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 234, 246, ${star.alpha})`;
        ctx.fill();
      });

      // Shooting stars
      const now = Date.now();
      if (now > nextShoot) {
        shootingStars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * (canvas.height / 2),
          len: 120 + Math.random() * 80,
          speed: 12 + Math.random() * 8,
          alpha: 1,
          angle: (30 + Math.random() * 20) * Math.PI / 180,
        });
        nextShoot = now + 3000 + Math.random() * 5000;
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.alpha -= 0.015;
        if (s.alpha <= 0) { shootingStars.splice(i, 1); continue; }

        const grd = ctx.createLinearGradient(
          s.x, s.y,
          s.x - Math.cos(s.angle) * s.len,
          s.y - Math.sin(s.angle) * s.len
        );
        grd.addColorStop(0, `rgba(245, 200, 66, ${s.alpha})`);
        grd.addColorStop(1, 'rgba(245, 200, 66, 0)');
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - Math.cos(s.angle) * s.len, s.y - Math.sin(s.angle) * s.len);
        ctx.strokeStyle = grd;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="star-field" />;
};

export default StarField;
