import { motion } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { ParticleHeart } from './ParticleHeart';
import { FloatingLights } from './FloatingLights';
import { Suspense } from 'react';

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      {/* Canvas 3D en arrière-plan */}
      <div className="absolute inset-0 opacity-40">
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 15], fov: 50 }}
            gl={{ antialias: true, alpha: true }}
            dpr={[1, 2]}
          >
            <ambientLight intensity={0.5} />
            <ParticleHeart />
            <FloatingLights />
          </Canvas>
        </Suspense>
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <h1 className="mb-6 font-serif text-5xl text-rose-900 sm:text-6xl md:text-7xl lg:text-8xl">
            Emma & Lucas
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="text-xl text-rose-800 sm:text-2xl md:text-3xl">
            Quand deux chemins se croisent et que tout devient évident
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-rose-600">Depuis notre première rencontre</span>
            <div className="h-12 w-px animate-pulse bg-gradient-to-b from-rose-400 to-transparent" />
          </div>
        </motion.div>
      </div>

      {/* Overlay doux */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent" />
    </section>
  );
}