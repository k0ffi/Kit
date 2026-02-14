import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const moments = [
  {
    image: 'https://images.unsplash.com/photo-1658851866325-49fb8b7fbcb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjByb21hbnRpYyUyMHN1bnNldHxlbnwxfHx8fDE3NzAxMDI0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Ce coucher de soleil où tout a basculé',
    size: 'large',
  },
  {
    image: 'https://images.unsplash.com/photo-1506014299253-3725319c0f69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzcwMTEyNzA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'La première fois que nos mains se sont trouvées',
    size: 'medium',
  },
  {
    image: 'https://images.unsplash.com/photo-1517770513058-4d6ba4ba436a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNvZmZlZSUyMGRhdGV8ZW58MXx8fHwxNzcwMTYwNTcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Nos cafés qui deviennent des heures',
    size: 'medium',
  },
  {
    image: 'https://images.unsplash.com/photo-1766974888376-3697b53495f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBsYXVnaGluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc3MDExMjcwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Ces fous rires dont on ne se souvient plus la cause',
    size: 'large',
  },
  {
    image: 'https://images.unsplash.com/photo-1615500025837-cf3a8716c83d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNhbmRsZWxpZ2h0JTIwZGlubmVyfGVufDF8fHx8MTc3MDE0NzM5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Les dîners où le temps n\'existe plus',
    size: 'medium',
  },
  {
    image: 'https://images.unsplash.com/photo-1769414706577-dc3f13f20571?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNpdHklMjBsaWdodHN8ZW58MXx8fHwxNzcwMTYwNTcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'La ville qui brille autant que tes yeux',
    size: 'medium',
  },
];

export function GallerySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="relative w-full bg-gradient-to-b from-white via-purple-50/20 to-white px-6 py-20 md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-16 text-center"
        >
          <h2 className="mb-6 font-serif text-4xl text-rose-900 md:text-5xl lg:text-6xl">
            Nos moments
          </h2>
          <p className="text-lg text-rose-700 md:text-xl">
            Des instants simples qui deviennent des souvenirs précieux
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {moments.map((moment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: 'easeOut',
              }}
              whileHover={{ scale: 1.03 }}
              className={`group relative overflow-hidden rounded-2xl ${
                moment.size === 'large' ? 'sm:col-span-2' : ''
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-rose-100">
                <ImageWithFallback
                  src={moment.image}
                  alt={moment.caption}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                
                {/* Caption */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-x-0 bottom-0 p-6 text-white"
                >
                  <p className="text-lg leading-relaxed">
                    {moment.caption}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
