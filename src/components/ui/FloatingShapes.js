import { memo } from 'react';
import { motion } from 'framer-motion';

const shapes = [
  { size: 'w-64 h-64', color: 'bg-primary/10', top: '10%', left: '5%', delay: 0 },
  { size: 'w-48 h-48', color: 'bg-secondary/15', top: '60%', left: '80%', delay: 1 },
  { size: 'w-32 h-32', color: 'bg-primary/8', top: '30%', left: '70%', delay: 2 },
  { size: 'w-56 h-56', color: 'bg-secondary/10', top: '75%', left: '15%', delay: 0.5 },
  { size: 'w-24 h-24', color: 'bg-primary/12', top: '15%', left: '45%', delay: 1.5 },
];

function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none hidden sm:block" aria-hidden="true">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${shape.size} ${shape.color}`}
          style={{ top: shape.top, left: shape.left }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: shape.delay,
          }}
        />
      ))}
    </div>
  );
}

export default memo(FloatingShapes);
