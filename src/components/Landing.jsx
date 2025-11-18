import React, { useRef, useEffect } from "react";
import "./Slider.css";

export default function Landing({ onStart }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const particlesRef = useRef([]);
  const runningRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
      particlesRef.current = [];
      runningRef.current = false;
    };
  }, []);

  function createParticles(
    x = window.innerWidth / 2,
    y = window.innerHeight / 2,
    count = 90
  ) {
    const colors = [
      "#ff3b30",
      "#ff9500",
      "#ffcc00",
      "#4cd964",
      "#5ac8fa",
      "#007aff",
      "#5856d6",
      "#ff2d55",
    ];
    const arr = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6;
      arr.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        size: 6 + Math.random() * 10,
        rotation: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0,
        ttl: 60 + Math.random() * 40,
        shape: Math.random() > 0.5 ? "rect" : "circle",
      });
    }
    return arr;
  }

  function playConfetti() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.style.display = "block";
    particlesRef.current = createParticles(
      window.innerWidth / 2,
      window.innerHeight / 2,
      110
    );
    runningRef.current = true;

    const gravity = 0.18;
    const drag = 0.995;
    let lastTime = performance.now();
    const duration = 900; // ms
    const start = performance.now();

    function loop(now) {
      const dt = (now - lastTime) / 16.6667; // ~60fps baseline
      lastTime = now;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= drag;
        p.vy = p.vy * drag + gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rotation += p.vr * dt;
        p.life++;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        if (p.shape === "rect") {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        if (p.life > p.ttl || p.y > canvas.height + 50) {
          particles.splice(i, 1);
        }
      }

      // stop after duration and when no particles left
      if (now - start < duration || particles.length > 0) {
        rafRef.current = requestAnimationFrame(loop);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.style.display = "none";
        runningRef.current = false;
      }
    }

    rafRef.current = requestAnimationFrame(loop);
  }

  function handleStart() {
    // fire confetti then open slider after short delay so animation is visible
    if (!runningRef.current) playConfetti();
    // delay a bit so user sees confetti; adjust as desired
    setTimeout(() => {
      onStart && onStart();
    }, 800);
  }

  return (
    <div className="landing-page">
      <div className="landing-card">
        <h2 className="landing-title">Merhabalar</h2>
        <p className="landing-sub">
          Sizlere anılarınızı hatırlatacak sadece size özel yapılmış sayfamıza
          hoşgeldiniz.
        </p>
        <button
          className="start-btn"
          onClick={handleStart}
          aria-label="Giriş yapmak için lütfen tıklayınız."
        >
          Giriş yapmak için lütfen tıklayınız.
        </button>
      </div>

      {/* canvas overlay used for confetti */}
      <canvas
        ref={canvasRef}
        className="confetti-canvas"
        style={{ display: "none" }}
      />
    </div>
  );
}
