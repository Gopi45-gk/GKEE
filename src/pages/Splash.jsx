import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Splash() {
    const canvasRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let width, height;
        let particles = [];
        const resize = () => { width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight; };
        window.addEventListener('resize', resize);
        resize();
        const particleCount = 15;
        const colors = ['#22D3EE', '#A855F7', '#EC4899'];
        class Particle {
            constructor() {
                this.x = Math.random() * width; this.y = Math.random() * height;
                this.size = Math.random() * 1.5 + 0.5; this.speedY = Math.random() * -0.3 - 0.05;
                this.speedX = (Math.random() - 0.5) * 0.2; this.color = colors[Math.floor(Math.random() * colors.length)];
                this.opacity = Math.random() * 0.3 + 0.05;
            }
            update() { this.y += this.speedY; this.x += this.speedX; if (this.y < -10) { this.y = height + 10; this.x = Math.random() * width; } }
            draw() {
                ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color; ctx.globalAlpha = this.opacity;
                ctx.shadowBlur = 4; ctx.shadowColor = this.color; ctx.fill();
                ctx.globalAlpha = 1; ctx.shadowBlur = 0;
            }
        }
        for (let i = 0; i < particleCount; i++) particles.push(new Particle());
        const animate = () => { ctx.clearRect(0, 0, width, height); particles.forEach(p => { p.update(); p.draw(); }); animationFrameId = requestAnimationFrame(animate); };
        animate();
        const timeout = setTimeout(() => navigate('/login'), 6500);
        return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(animationFrameId); clearTimeout(timeout); };
    }, [navigate]);

    return (
        <div className="splash-wrapper" onClick={() => navigate('/login')} style={{ cursor: 'pointer' }}>
            <style dangerouslySetInnerHTML={{ __html: `
                @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600&family=Poppins:wght@700;800&display=swap');
                :root { --cyan: #22D3EE; --purple: #A855F7; --pink: #EC4899; --bg-color: #0B0F1A; }
                .splash-wrapper { margin:0; padding:0; width:100vw; height:100vh; background-color:var(--bg-color); background:radial-gradient(circle at center,#16122d 0%,#0B0F1A 70%); overflow:hidden; font-family:'Poppins',sans-serif; display:flex; justify-content:center; align-items:center; position:relative; }
                #particles-canvas { position:absolute; top:0; left:0; width:100%; height:100%; z-index:1; pointer-events:none; opacity:0; animation:fadeIn 2s ease-in-out forwards; }
                .splash-container { position:relative; z-index:10; display:flex; flex-direction:column; align-items:center; text-align:center; animation:breathe 5s ease-in-out infinite 6s; }
                .logo-icon { width:160px; height:160px; margin-bottom:-10px; filter:drop-shadow(0 0 6px rgba(168,85,247,0.5)); opacity:0; animation:revealIcon 0.5s ease-out forwards 0.5s; }
                .draw-path { stroke-dasharray:400; stroke-dashoffset:400; animation:drawLine 2s cubic-bezier(0.2,0.8,0.2,1) forwards 1s; }
                .brand-name { font-family:'Poppins',sans-serif; font-size:6rem; font-weight:800; line-height:1; letter-spacing:-2px; margin:0; background:linear-gradient(135deg,var(--cyan) 0%,#6366F1 30%,var(--purple) 65%,var(--pink) 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; color:transparent; filter:drop-shadow(0px 4px 6px rgba(0,0,0,0.8)) drop-shadow(0 0 4px rgba(168,85,247,0.3)); position:relative; opacity:0; transform:translateY(30px) scale(0.9); animation:revealText 1.2s cubic-bezier(0.16,1,0.3,1) forwards 2.5s; }
                .subtitle { font-family:'Montserrat',sans-serif; font-size:0.9rem; font-weight:600; color:#A0AABF; margin-top:15px; letter-spacing:0px; opacity:0; animation:revealSubtitle 1.5s cubic-bezier(0.2,0.8,0.2,1) forwards 3.5s; }
                @keyframes fadeIn { 0%{opacity:0} 100%{opacity:1} }
                @keyframes revealIcon { 0%{opacity:0;transform:scale(0.8)} 100%{opacity:1;transform:scale(1)} }
                @keyframes drawLine { 0%{stroke-dashoffset:400} 100%{stroke-dashoffset:0} }
                @keyframes revealText { 0%{opacity:0;transform:translateY(30px) scale(0.9)} 100%{opacity:1;transform:translateY(0) scale(1)} }
                @keyframes revealSubtitle { 0%{opacity:0;letter-spacing:0px;transform:translateY(10px)} 100%{opacity:1;letter-spacing:6px;transform:translateY(0)} }
                @keyframes breathe { 0%{transform:translateY(0px)} 50%{transform:translateY(-5px);filter:drop-shadow(0 8px 12px rgba(168,85,247,0.2))} 100%{transform:translateY(0px)} }
                @media(max-width:768px){ .brand-name{font-size:4.5rem} .logo-icon{width:120px;height:120px;margin-bottom:-5px} .subtitle{font-size:0.75rem} @keyframes revealSubtitle{100%{opacity:1;letter-spacing:4px;transform:translateY(0)}} }
            `}} />
            <canvas id="particles-canvas" ref={canvasRef}></canvas>
            <div className="splash-container">
                <svg className="logo-icon" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#22D3EE" />
                            <stop offset="40%" stopColor="#6366F1" />
                            <stop offset="70%" stopColor="#A855F7" />
                            <stop offset="100%" stopColor="#EC4899" />
                        </linearGradient>
                    </defs>
                    <g stroke="url(#neonGradient)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
                        <path className="draw-path" d="M 15 30 Q 35 25 35 45 C 35 60 15 60 15 45 C 15 30 35 30 45 45" />
                        <path className="draw-path" d="M 35 45 C 45 70 35 90 20 90 C 10 90 10 75 25 75 C 40 75 45 65 48 55 L 75 55 L 88 20 L 105 5" />
                        <path className="draw-path" d="M 85 5 L 105 5 L 105 25" />
                        <circle className="draw-path" cx="55" cy="80" r="4" />
                        <circle className="draw-path" cx="72" cy="80" r="4" />
                    </g>
                </svg>
                <h1 className="brand-name">gkee</h1>
                <h2 className="subtitle">Trusted Shopping Experience</h2>
            </div>
        </div>
    );
}
