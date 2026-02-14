import { motion } from 'motion/react';

export function AnimatedBackground() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 20 + 10,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Particules flottantes */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-br from-rose-300/40 to-purple-300/40 blur-xl"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Cœur en particules CSS */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.05, 1],
          }}
          transition={{
            rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
            scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative h-64 w-64"
        >
          {Array.from({ length: 50 }).map((_, i) => {
            const angle = (i / 50) * Math.PI * 2;
            const t = angle;
            const heartScale = 15;
            
            // Équation paramétrique d'un cœur
            const x = heartScale * 16 * Math.pow(Math.sin(t), 3);
            const y = heartScale * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            
            return (
              <motion.div
                key={i}
                className="absolute h-2 w-2 rounded-full bg-rose-300/60"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate(${x}px, ${-y}px)`,
                }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.02,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            );
          })}
        </motion.div>
      </div>

      {/* Lumières flottantes */}
      {[
        { x: 20, y: 30, delay: 0 },
        { x: 80, y: 20, delay: 1 },
        { x: 60, y: 70, delay: 2 },
        { x: 30, y: 80, delay: 1.5 },
        { x: 75, y: 50, delay: 0.5 },
      ].map((light, index) => (
        <motion.div
          key={index}
          className="absolute h-24 w-24 rounded-full bg-gradient-radial from-rose-200/50 via-pink-200/30 to-transparent blur-2xl"
          style={{
            left: `${light.x}%`,
            top: `${light.y}%`,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6 + index,
            delay: light.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
