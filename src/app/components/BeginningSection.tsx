import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function BeginningSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="relative min-h-screen w-full bg-white px-6 py-20 md:py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center"
        >
          <h2 className="mb-8 font-serif text-4xl text-rose-900 md:text-5xl lg:text-6xl">
            Ce moment
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="space-y-8"
        >
          <p className="text-center text-lg leading-relaxed text-rose-800 md:text-xl lg:text-2xl">
            Il y a des instants qui changent tout.
          </p>
          
          <p className="text-center text-lg leading-relaxed text-rose-800 md:text-xl lg:text-2xl">
            Un regard, un sourire, une conversation qui s'étire sans qu'on voie le temps passer.
          </p>

          <p className="text-center text-lg leading-relaxed text-rose-800 md:text-xl lg:text-2xl">
            Et soudain, on sait. Sans pouvoir l'expliquer, on sait.
          </p>

          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
            className="flex justify-center pt-8"
          >
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-rose-300 to-transparent" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center italic text-rose-700 md:text-lg"
          >
            Notre histoire ne fait que commencer, et c'est ce qui la rend si belle.
          </motion.p>
        </motion.div>
      </div>

      {/* Décorations subtiles */}
      <div className="pointer-events-none absolute left-0 top-20 h-64 w-64 rounded-full bg-rose-100/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 right-0 h-64 w-64 rounded-full bg-purple-100/30 blur-3xl" />
    </section>
  );
}
