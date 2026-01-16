'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const menuItems = [
  {
    id: 1,
    name: "Royal Kunafa",
    description: "Golden vermicelli threads filled with our signature sweet cheese blend.",
    price: "$18",
    image: "/assets/kunafa-1.png"
  },
  {
    id: 2,
    name: "Pistachio Cream",
    description: "Layered with roasted pistachios and rich clotted cream.",
    price: "$22",
    image: "/assets/kunafa-1.png"
  },
  {
    id: 3,
    name: "Belgian Chocolate",
    description: "Rich, velvety chocolate ganache poured over crisp kunafa base.",
    price: "$24",
    image: "/assets/choclate.png"
  }
];

export default function Menu() {
  return (
    <section className="w-full py-20 px-6 md:px-20 bg-[#fffbf2] relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#eab768] opacity-10 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#c48835] text-sm tracking-[0.3em] uppercase font-semibold">Our Selection</span>
          <h2 className="font-serif text-5xl md:text-6xl text-[#3d2b1f] font-bold mt-4">Curated Indulgence</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 perspective-1000">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              whileHover={{ 
                y: -15, 
                rotateX: 5, 
                rotateY: 5,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
              }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, type: "spring", stiffness: 300, damping: 20 }}
              style={{ transformStyle: "preserve-3d" }}
              className="bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-[#eab768]/20 transition-colors duration-300 group relative z-10"
            >
              {/* Floating Image Container with 3D Pop */}
              <motion.div 
                className="relative w-full h-64 mb-6 flex items-center justify-center"
                style={{ transform: "translateZ(30px)" }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index }}
              >
                {/* Glow behind image */}
                <div className="absolute inset-0 bg-[#ffd700] opacity-0 group-hover:opacity-20 blur-[40px] rounded-full scale-75 transition-opacity duration-500"></div>
                
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  width={300} 
                  height={300} 
                  className="object-contain w-[90%] h-auto drop-shadow-xl group-hover:scale-110 transition-transform duration-500"
                />
              </motion.div>
              
              <div className="relative z-20" style={{ transform: "translateZ(20px)" }}>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-serif text-2xl text-[#3d2b1f]">{item.name}</h3>
                  <span className="font-serif text-lg text-[#c48835]">{item.price}</span>
                </div>
                <p className="text-[#8c6b5d] font-light leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
