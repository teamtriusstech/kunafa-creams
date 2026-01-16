'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

export default function Story() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };

  // Parallax transforms
  const yText = useSpring(useTransform(scrollYProgress, [0, 1], [100, -100]), springConfig);
  const yImage = useSpring(useTransform(scrollYProgress, [0, 1], [50, -50]), springConfig);
  const rotatePista = useTransform(scrollYProgress, [0, 1], [0, 180]);
  
  // Floating elements parallax
  const yFloat1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -200]), springConfig);
  const yFloat2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -150]), springConfig);
  const yFloat3 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -300]), springConfig);

  return (
    <section ref={containerRef} className="relative w-full min-h-auto md:min-h-[90vh] flex flex-col md:flex-row items-center justify-between pt-0 pb-32 md:py-20 px-6 md:px-20 overflow-hidden z-20">
      
      {/* Background Decor - consistent with Hero */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-[#eab768] opacity-5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Text Content (Right Side) */}
      <motion.div 
        style={{ y: yText }}
        className="w-full md:w-1/2 flex flex-col items-start text-left z-20 mb-8 md:mb-0 md:pl-12 relative order-2 md:order-2"
      >
        <motion.span 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[#c48835] text-sm md:text-base tracking-[0.3em] uppercase font-semibold mb-4"
        >
          Our Heritage
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-[2.5rem] md:text-6xl lg:text-7xl text-[#3d2b1f] font-bold mb-4 md:mb-6 leading-[1.1] md:leading-none text-left"
        >
          A Symphony of <br/>
          <span className="italic font-light text-[#8c6b5d]">Sweet Textures</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[#8c6b5d] text-base md:text-xl leading-relaxed max-w-md font-light tracking-wide text-left"
        >
          Our journey begins with the finest semolina dough, spun into golden threads and baked to perfection. 
          Each layer is infused with our signature sweet cream, creating a delicate balance of crunch and velvet.
        </motion.p>

        <motion.button
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           whileTap={{ scale: 0.95 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.6 }}
           className="mt-8 px-8 py-3 md:px-10 md:py-4 border border-[#3d2b1f]/30 text-[#3d2b1f] font-serif uppercase tracking-[0.25em] text-xs md:text-sm hover:bg-[#3d2b1f] hover:text-[#fff5d7] transition-all duration-300 backdrop-blur-sm"
        >
          Our Story
        </motion.button>
      </motion.div>

      {/* Visual Side (Left Side - "Half Cut") */}
      <div className="w-full md:w-1/2 relative flex justify-start items-center order-1 md:order-1 h-auto md:h-auto">
        
        {/* Decorative Circle */}
        <div className="absolute left-[-20%] w-[350px] h-[350px] md:w-[600px] md:h-[600px] border border-[#eab768]/30 opacity-40 rounded-full animate-spin-slow pointer-events-none"></div>

        <motion.div style={{ y: yImage }} className="relative z-20 w-[120%] sm:w-[100%] md:w-[110%] -ml-[20%] md:-ml-[15%] perspective-1000 flex justify-start">
             {/* Glow Effect */}
             <div className="absolute inset-0 bg-[#ffd700] opacity-30 blur-[50px] md:blur-[100px] rounded-full scale-75 pointer-events-none z-0 translate-y-10 mix-blend-screen"></div>

             <motion.div
               initial={{ opacity: 0, scale: 0.9, x: -50 }}
               whileInView={{ 
                 opacity: 1, 
                 scale: 1, 
                 x: 0,
                 y: [0, -10, 0] // Gentle continuous floating
               }}
               viewport={{ once: true }}
               transition={{ 
                 duration: 1.2, 
                 type: "spring",
                 y: {
                   duration: 5,
                   repeat: Infinity,
                   ease: "easeInOut"
                 }
               }}
               className="relative z-10 w-full"
             >
                <Image
                  src="/assets/about.png" 
                  alt="Signature Dish"
                  width={800}
                  height={530}
                  className="w-full h-auto object-cover md:object-contain drop-shadow-[0_20px_40px_rgba(60,40,20,0.25)]"
                />
             </motion.div>
        </motion.div>

        {/* Floating Decos */}
        <motion.div style={{ rotate: rotatePista, y: yFloat1 }} className="absolute top-[0%] right-[10%] w-16 md:w-24 opacity-90 z-30">
           <Image src="/assets/pista-1.png" alt="deco" width={128} height={128} className="w-full h-auto object-contain drop-shadow-lg" />
        </motion.div>
        
        <motion.div style={{ y: yFloat2 }} className="absolute bottom-10 right-[5%] w-20 md:w-32 opacity-80 z-30 blur-[1px]">
           <Image src="/assets/petal-bent.png" alt="deco" width={144} height={144} className="w-full h-auto object-contain rotate-45 drop-shadow-md" />
        </motion.div>

      </div>

      <style jsx>{`
        .animate-spin-slow { animation: spin 30s linear infinite; }
        .animate-spin-reverse-slow { animation: spin-reverse 40s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes spin-reverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
      `}</style>
        
    </section>
  );
}
