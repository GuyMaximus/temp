import { motion } from "framer-motion";
import { ChevronDown, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";

export default function HeroSection() {
  const handleScrollToNext = () => {
    const nextSection = document.querySelector("#businesses");
    if (nextSection) nextSection.scrollIntoView({ behavior: "smooth" });
  };

  // Canvas Conway’s Game of Life / Particle background
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 2 + Math.random() * 3,
      dx: -1 + Math.random() * 2,
      dy: -1 + Math.random() * 2,
    }));

    function animate() {
      ctx.clearRect(0, 0, w, h);

      const time = Date.now() * 0.001;

      // Define a few large abstract blobs
      const shapes = [
        { x: w * 0.3, y: h * 0.4, r: 120, offset: 0 },
        { x: w * 0.7, y: h * 0.5, r: 160, offset: 2 },
        { x: w * 0.5, y: h * 0.75, r: 100, offset: 4 },
      ];

      shapes.forEach((s) => {
        ctx.save();
        ctx.translate(s.x, s.y);

        ctx.beginPath();
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 20) {
          const variation = Math.sin(time + a * 3 + s.offset) * 15;
          const radius = s.r + variation;
          const x = Math.cos(a) * radius;
          const y = Math.sin(a) * radius;
          a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();

        // Stroke-only for minimalism
        ctx.strokeStyle = "rgba(28, 35, 47, 0.5)"; // subtle dark line
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.restore();
      });

      requestAnimationFrame(animate);
    }



    animate();

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background Image with Parallax Effect */}
      <div
        className="absolute inset-0 hero-parallax"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1617526738882-1ea945ce3e56?q=80&w=1195&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-hero" />

      {/* Animated Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 0 }}
      />

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight gradient-text"
        >
          Shaping India’s<br />
          <span className="text-inventta-green">Innovation Journey</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl mb-8 opacity-90 font-light max-w-4xl mx-auto leading-relaxed"
        >
          Pioneering innovation across multiple industries, delivering impact through healthcare, pharmaceuticals, and beyond.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            size="lg"
            className="bg-inventta-green hover:bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            onClick={handleScrollToNext}
          >
            Explore Our Businesses
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-white hover:bg-white hover:text-inventta-blue px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 text-[#374151]"
          >
            <Play className="mr-2 h-5 w-5" />
            Get In Touch
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white cursor-pointer"
        onClick={handleScrollToNext}
      >
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
}
