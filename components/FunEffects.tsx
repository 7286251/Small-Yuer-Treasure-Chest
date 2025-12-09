
import React, { useEffect, useRef, useState } from 'react';

export type EffectType = 'none' | 'fireworks' | 'money' | 'dragon' | 'god';

interface FunEffectsProps {
  type: EffectType;
}

const FunEffects: React.FC<FunEffectsProps> = ({ type }) => {
  if (type === 'none') return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {type === 'fireworks' && <FireworksEffect />}
      {type === 'money' && <MoneyRainEffect />}
      {type === 'dragon' && <DragonEffect />}
      {type === 'god' && <GodEffect />}
    </div>
  );
};

// --- 1. Fireworks Effect (Canvas) ---
const FireworksEffect: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', resize);

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;

      constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.color = color;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.05; // gravity
        this.alpha -= 0.015;
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    let particles: Particle[] = [];
    const colors = ['#FF5252', '#FFD740', '#69F0AE', '#448AFF', '#E040FB'];

    const createFirework = () => {
      const x = Math.random() * width;
      const y = Math.random() * (height / 2);
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 50; i++) {
        particles.push(new Particle(x, y, color));
      }
    };

    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      if (frame % 40 === 0) createFirework();
      
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw(ctx);
        if (p.alpha <= 0) particles.splice(i, 1);
      }
      
      frame++;
      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

// --- 2. Money Rain Effect ---
const MoneyRainEffect: React.FC = () => {
  const [items, setItems] = useState<{id: number, left: number, delay: number, char: string}[]>([]);

  useEffect(() => {
    const chars = ['💰', '🧧', '🪙', '💎', '💴'];
    const newItems = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
      char: chars[Math.floor(Math.random() * chars.length)]
    }));
    setItems(newItems);
  }, []);

  return (
    <>
      {items.map(item => (
        <div
          key={item.id}
          className="absolute top-[-50px] text-3xl animate-fall"
          style={{
            left: `${item.left}%`,
            animationDuration: `${Math.random() * 3 + 2}s`,
            animationDelay: `${item.delay}s`,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'linear'
          }}
        >
          {item.char}
        </div>
      ))}
      <style>{`
        @keyframes fall {
          to { transform: translateY(110vh) rotate(360deg); }
        }
        .animate-fall { animation-name: fall; }
      `}</style>
    </>
  );
};

// --- 3. Dragon Effect ---
const DragonEffect: React.FC = () => {
  return (
    <div className="absolute top-1/4 -left-[200px] text-[150px] animate-fly-dragon select-none filter drop-shadow-lg">
      🐉
      <style>{`
        @keyframes fly-dragon {
          0% { transform: translateX(-200px) translateY(0) rotate(0deg); }
          25% { transform: translateX(30vw) translateY(-50px) rotate(5deg); }
          50% { transform: translateX(60vw) translateY(50px) rotate(-5deg); }
          75% { transform: translateX(90vw) translateY(-20px) rotate(5deg); }
          100% { transform: translateX(120vw) translateY(0) rotate(0deg); }
        }
        .animate-fly-dragon {
          animation: fly-dragon 15s linear infinite;
        }
      `}</style>
    </div>
  );
};

// --- 4. God of Wealth Effect ---
const GodEffect: React.FC = () => {
    const [visible, setVisible] = useState(false);
    
    useEffect(() => {
        const timer = setInterval(() => {
            setVisible(true);
            setTimeout(() => setVisible(false), 3000); // Show for 3s
        }, 8000); // Every 8s
        return () => clearInterval(timer);
    }, []);

    return (
        <div 
            className={`absolute bottom-0 right-10 transition-transform duration-700 ease-in-out text-[180px] origin-bottom ${visible ? 'translate-y-10' : 'translate-y-[110%]'}`}
            style={{ filter: 'drop-shadow(0 -10px 20px rgba(255,215,0,0.5))' }}
        >
            🎅
             <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-red-600 text-white text-lg font-black px-4 py-2 rounded-full whitespace-nowrap border-2 border-yellow-400 shadow-lg animate-bounce">
                恭喜发财！
            </div>
        </div>
    );
};

export default FunEffects;
