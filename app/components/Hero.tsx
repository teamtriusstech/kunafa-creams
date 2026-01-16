'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef(null);
  
  // -- Vertical Scroll Parallax --
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Smooth transforms for parallax
  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  
  // Floating elements move up at different speeds
  const yPista1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -150]), springConfig);
  const yPista2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -300]), springConfig);
  const yPista3 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -100]), springConfig);
  const yPista4 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -250]), springConfig);
  
  const yPetal1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -350]), springConfig);
  const yPetal2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -200]), springConfig);
  const yPetal3 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -400]), springConfig);
  
  const yDish   = useSpring(useTransform(scrollYProgress, [0, 1], [0, -80]), springConfig);

  // -- Text Reveal Animation --
  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 1,

        staggerChildren: 0.1
      }
    }
  };

  return (
    <section ref={containerRef} className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center pt-20 pb-12 overflow-hidden">
      
      {/* Background Noise Overlay */}
      <div className="bg-noise opacity-50 z-0 pointer-events-none absolute inset-0"></div>

      {/* Content: Title with Staggered Reveal */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={titleVariants}
        className="z-30 flex flex-col items-center text-center max-w-7xl px-4 relative mt-4 sm:mt-8 md:mt-0"
      >
        <h1 className="font-serif font-bold text-[#3d2b1f] mb-2 md:mb-0 leading-[1] md:leading-[0.85] tracking-tight whitespace-normal md:whitespace-nowrap drop-shadow-sm flex flex-col md:block items-center relative z-20">
           {/* Fluid Typography using clamp */}
           <motion.span 
             className="inline-block relative z-10" 
             style={{ fontSize: "clamp(3rem, 10vw, 9rem)" }}
             variants={titleVariants}
           >
             Kunafa
           </motion.span>
           <span className="text-[#c48835] italic font-light font-serif my-1 md:my-0 px-2 md:px-6" style={{ fontSize: "clamp(2rem, 6vw, 5rem)" }}>&</span>
           <motion.span 
             className="inline-block relative z-10" 
             style={{ fontSize: "clamp(2.8rem, 10vw, 9rem)" }}
             variants={titleVariants}
           >
             Creams
           </motion.span>
        </h1>
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-3 md:mt-6 text-[#8c6b5d] tracking-[0.2em] sm:tracking-[0.3em] uppercase font-light"
          style={{ fontSize: "clamp(0.75rem, 2vw, 1.125rem)" }}
        >
          The Art of Golden Fusion
        </motion.p>
      </motion.div>

      {/* Main Image Container */}
      <div className="relative w-full max-w-[90vw] sm:max-w-[600px] md:max-w-[1100px] flex items-center justify-center z-10 mt-8 sm:mt-12 md:mt-20">
        
        {/* Main Dish - Hero Image */}
        <motion.div style={{ y: yDish }} className="relative w-full h-auto z-20 flex justify-center">
           <motion.div
             initial={{ opacity: 0, scale: 0.9, rotateX: 20, rotate: -2 }}
             animate={{ 
               opacity: 1, 
               scale: 1, 
               rotateX: 10,
               rotate: 0,
               y: [0, -15, 0] // Gentle continuous floating
             }}
             transition={{ 
               delay: 0.4, 
               duration: 1.2, 
               type: "spring",
               y: {
                 duration: 6,
                 repeat: Infinity,
                 ease: "easeInOut"
               }
             }}
             className="relative w-full flex justify-center perspective-1000"
           >
             {/* Glow Effect - Warmer/Golden */}
             <div className="absolute inset-0 bg-[#ffd700] opacity-30 blur-[50px] md:blur-[120px] rounded-full scale-75 md:scale-90 pointer-events-none z-0 translate-y-10 mix-blend-screen"></div>
             
             <Image
              src="/assets/kunafa-1.png"
              alt="Golden Kunafa"
              width={1000}
              height={660}
              priority
              className="w-[85%] sm:w-[75%] md:w-full h-auto object-contain drop-shadow-[0_20px_40px_rgba(60,40,20,0.25)] md:drop-shadow-[0_30px_60px_rgba(60,40,20,0.3)] relative z-10"
            />
           </motion.div>
        </motion.div>

        {/* --- Floating Elements (Foreground & Background) --- */}
        
        {/* Pistachio Top Left */}
        <motion.div 
          style={{ y: yPista1 }} 
          className="absolute top-[-15%] left-[0%] sm:left-[5%] w-10 sm:w-14 md:w-24 h-auto z-10 pointer-events-none opacity-90 md:opacity-100"
          initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}
        >
          <Image src="/assets/pista-1.png" alt="Pista" width={96} height={96} className="w-full h-auto object-contain rotate-[-15deg] drop-shadow-md" />
        </motion.div>
        
        {/* Pistachio Center Right (Large Blur) */}
        <motion.div 
          style={{ y: yPista2 }} 
          className="absolute top-[30%] right-[-5%] md:right-[-5%] w-16 sm:w-20 md:w-40 h-auto z-40 pointer-events-none"
          initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }}
        >
          <Image src="/assets/pista-2.png" alt="Pista" width={160} height={160} className="w-full h-auto object-contain rotate-[25deg] drop-shadow-xl blur-[1px] md:blur-[2px]" />
        </motion.div>
        
        {/* Pistachio Bottom Left */}
        <motion.div 
          style={{ y: yPista3 }} 
          className="absolute bottom-[0%] sm:bottom-[-5%] md:bottom-[-20%] left-[2%] sm:left-[5%] md:left-[8%] w-10 sm:w-12 md:w-20 h-auto z-30 pointer-events-none"
          initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
        >
           <Image src="/assets/pista-3.png" alt="Pista" width={80} height={80} className="w-full h-auto object-contain rotate-[60deg] drop-shadow-md" />
        </motion.div>

        {/* Pistachio New Top Right (Small) */}
        <motion.div 
          style={{ y: yPista4 }} 
          className="absolute top-[-5%] right-[10%] sm:right-[15%] md:right-[20%] w-8 sm:w-10 md:w-16 h-auto z-0 pointer-events-none opacity-90"
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
        >
           <Image src="/assets/pista-1.png" alt="Pista" width={64} height={64} className="w-full h-auto object-contain rotate-[100deg] blur-[0.5px]" />
        </motion.div>

        {/* Petal Top Left (Background) */}
        <motion.div 
          style={{ y: yPetal1 }} 
          className="absolute top-[-10%] sm:top-[-15%] md:top-[-20%] left-[10%] sm:left-[15%] w-12 sm:w-16 md:w-28 h-auto z-0 pointer-events-none opacity-70 md:opacity-80"
          initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 0.9 }}
        >
          <Image src="/assets/petal-4.png" alt="Petal" width={112} height={112} className="w-full h-auto object-contain rotate-[-10deg] blur-[1px]" />
        </motion.div>
        
        {/* Petal Bottom Right */}
        <motion.div 
          style={{ y: yPetal2 }} 
          className="absolute bottom-[20%] sm:bottom-[15%] md:bottom-[20%] right-[-2%] sm:right-[0%] md:right-[5%] w-16 sm:w-20 md:w-32 h-auto z-20 pointer-events-none"
          initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 }}
        >
           <Image src="/assets/petal-bent.png" alt="Petal" width={128} height={128} className="w-full h-auto object-contain rotate-[45deg] drop-shadow-lg" />
        </motion.div>

        {/* Petal New Center Left (Foreground) */}
        <motion.div 
          style={{ y: yPetal3 }} 
          className="absolute top-[40%] sm:top-[45%] md:top-[50%] left-[-2%] sm:left-[-5%] w-12 sm:w-16 md:w-20 h-auto z-40 pointer-events-none"
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1 }}
        >
           <Image src="/assets/petal-4.png" alt="Petal" width={80} height={80} className="w-full h-auto object-contain rotate-[90deg] drop-shadow-xl blur-[1px]" />
        </motion.div>

        {/* --- EXTRA DECORATIONS FOR "WOW" --- */}
        
        {/* Tiny Pista Top Right */}
         <motion.div 
          animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] sm:top-[15%] right-[5%] sm:right-[10%] w-6 sm:w-8 md:w-12 h-auto z-0 opacity-60 pointer-events-none"
        >
           <Image src="/assets/pista-3.png" alt="Mini Pista" width={48} height={48} className="w-full h-auto object-contain rotate-[15deg]" />
        </motion.div>

        {/* Floating Crumb/Petal Center Right */}
         <motion.div 
          animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[50%] right-[2%] sm:right-[5%] w-8 sm:w-10 md:w-14 h-auto z-20 opacity-80 pointer-events-none"
        >
           <Image src="/assets/petal-bent.png" alt="Mini Petal" width={56} height={56} className="w-full h-auto object-contain -rotate-[15deg] blur-[0.5px]" />
        </motion.div>

      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-4 sm:bottom-8 z-30 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[#c48835] text-[10px] sm:text-xs tracking-widest uppercase font-semibold">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-8 sm:h-12 bg-gradient-to-b from-[#c48835] to-transparent"
        ></motion.div>
      </motion.div>

    </section>
  );
}
