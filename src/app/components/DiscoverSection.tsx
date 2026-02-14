import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Heart, Sparkles, Smile, Coffee, Music, Star } from 'lucide-react';

const discoveries = [
  {
    icon: Heart,
    title: 'Ta douceur',
    description: 'La façon dont tu écoutes, vraiment, quand je parle',
  },
  {
    icon: Smile,
    title: 'Ton rire',
    description: 'Ce sourire qui illumine tout et rend chaque moment léger',
  },
  {
    icon: Sparkles,
    title: 'Ton regard',
    description: 'Ces yeux qui parlent plus que mille mots',
  },
  {
    icon: Coffee,
    title: 'Nos matins',
    description: 'Ces instants simples qui deviennent extraordinaires ensemble',
  },
  {
    icon: Music,
    title: 'Ta passion',
    description: 'Quand tu parles de ce que tu aimes, tes yeux brillent',
  },
  {
    icon: Star,
    title: 'Ta présence',
    description: 'Cette sensation d\'être à ma place quand tu es là',
  },
];

export function DiscoverSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="relative min-h-screen w-full bg-gradient-to-b from-white via-rose-50/30 to-white px-6 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-16 text-center"
        >
          <h2 className="mb-6 font-serif text-4xl text-rose-900 md:text-5xl lg:text-6xl">
            Ce que je découvre chez toi
          </h2>
          <p className="text-lg text-rose-700 md:text-xl">
            Chaque jour révèle quelque chose de nouveau
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {discoveries.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                {/* Fond animé au hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-50 to-purple-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1 + 0.2,
                      type: 'spring',
                      stiffness: 200,
                    }}
                    className="mb-4 inline-flex rounded-full bg-rose-100 p-3 text-rose-600 transition-colors duration-300 group-hover:bg-rose-200"
                  >
                    <Icon className="h-6 w-6" />
                  </motion.div>
                  
                  <h3 className="mb-3 text-xl text-rose-900">
                    {item.title}
                  </h3>
                  
                  <p className="leading-relaxed text-rose-700">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
