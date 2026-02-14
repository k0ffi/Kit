import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { ThreeScene } from './components/ThreeScene';

export default function App() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-[#2d1b13] via-[#4a3428] to-[#5c4033]">
      {/* Scene 3D en arrière-plan */}
      <ThreeScene />

      {/* Overlay avec dégradé pour la profondeur */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2d1b13]/80 via-transparent to-[#2d1b13]/40" />

      {/* Contenu principal */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          {/* Icône animée */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="mb-8 inline-block"
          >
            <Heart className="h-16 w-16 fill-[#ffb3ba] text-[#ffb3ba] sm:h-20 sm:w-20" />
          </motion.div>

          {/* Titre principal */}
          <h1 className="mb-6 font-script text-5xl text-[#ffc7d4] drop-shadow-2xl sm:text-6xl md:text-7xl lg:text-8xl">
            Kit & Mario
          </h1>

          {/* Sous-titre */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-12 text-xl text-[#e8c4b8] drop-shadow-lg sm:text-2xl md:text-3xl"
          >
            Joyeux Saint-Valentin à nous
          </motion.p>

          {/* Carte de contenu avec effet de profondeur */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mx-auto max-w-2xl rounded-3xl bg-gradient-to-br from-[#4a3428]/40 via-[#5c4033]/30 to-[#4a3428]/40 p-8 shadow-2xl backdrop-blur-md sm:p-12"
            style={{
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 2px 4px 0 rgba(255, 199, 212, 0.1)',
            }}
          >
            <p className="text-2xl leading-relaxed text-[#ffc7d4] sm:text-3xl md:text-4xl">
              Ce petit cadeau pour toi
            </p>

            {/* Séparateur décoratif */}
            <motion.div
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="mx-auto my-8 h-px w-32 bg-gradient-to-r from-transparent via-[#ffb3ba] to-transparent"
            />

            {/* Message final */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="italic text-[#c9a88f]"
            >
              Saint-Valentin
            </motion.p>
          </motion.div>

          {/* Points décoratifs flottants */}
          <div className="pointer-events-none absolute inset-0">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-2 w-2 rounded-full bg-[#ffb3ba]/40"
                style={{
                  left: `${15 + i * 15}%`,
                  top: `${20 + (i % 2) * 60}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.2, 0.6, 0.2],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.3,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Effets de lumière en bas */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#ffb3ba]/10 to-transparent" />
    </div>
  );
}