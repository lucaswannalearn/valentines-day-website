import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const photos = [
  "/images/1.jpg", "/images/2.jpg", "/images/3.jpg",
  "/images/4.jpg", "/images/5.jpg", "/images/6.jpg", "/images/7.jpg",
];

const positions = [
  { top: "10%", left: "15%" }, { top: "20%", left: "70%" },
  { top: "60%", left: "10%" }, { top: "68%", left: "65%" },
  { top: "40%", left: "85%" }, { top: "5%", left: "50%" },
  { top: "70%", left: "35%" },
];

export default function ValentinesPage() {
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ top: "65%", left: "50%" });
  const [yesPressed, setYesPressed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState({});
  const audioRef = useRef(null);

  const noTexts = [
    "No", "Are you sure? 🥺", "Really sure??", "Give me a chance!",
    "Catch me if you can!", "I didnt make a page for no", "Meanie",
    "Pretty please? 💖", "Last chance 😭", "I wont take no for an answer", 
    "You do know im notified when you press no right?",
    "Okay now you're just being mean 😭", "PRETTY PLEASE PRINCESS",
  ];

  // Music Logic
  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  // Countdown Logic
  useEffect(() => {
    const targetDate = new Date("February 8, 2026 10:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        secs: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const moveNoButton = (e) => {
    if (e.type === "touchstart") e.preventDefault();

    const yesScale = 1 + noCount * 0.1;
    const forbiddenZoneWidth = 18 * yesScale; 
    const forbiddenZoneHeight = 12 * yesScale;

    let newLeft, newTop;
    let isSafe = false;

    while (!isSafe) {
      newLeft = Math.random() * 90 + 5;
      newTop = Math.random() * 90 + 5;

      const hitsCenter = 
        newLeft > (50 - forbiddenZoneWidth) && newLeft < (50 + forbiddenZoneWidth) &&
        newTop > (50 - forbiddenZoneHeight) && newTop < (50 + forbiddenZoneHeight);
      
      // Also avoid the music button in the top right
      const hitsMusicButton = newLeft > 80 && newTop < 20;

      if (!hitsCenter && !hitsMusicButton) {
        isSafe = true;
      }
    }

    setNoPosition({ top: `${newTop}%`, left: `${newLeft}%` });
    setNoCount((prev) => prev + 1);
  };

  const handleYes = () => {
    setYesPressed(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#be123c", "#fb7185", "#fda4af"],
    });
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gradient-to-br from-pink-200 via-rose-200 to-pink-300 font-sans">
      
      {/* Hidden Audio Element */}
      <audio ref={audioRef} src="/music/Frank Sinatra - The Way You Look Tonight.mp3" loop />

      {/* Floating Background Photos with Hover Text */}
      {photos.map((src, i) => {
        // You can customize these captions for each photo index
        const captions = [
          "Somerset!!",
          "some photos!!",
          "urm... idk",
          "Matching fits ✨",
          "When you came over...",
          "Pink hair ❤️",
          "Fuggin library"
        ];

        return (
          <motion.div
            key={i}
            className="absolute group z-10" // added group for hover effects
            animate={{ y: ["0%", "10%", "0%"], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
            style={positions[i]}
          >
            <motion.img
              src={src}
              className="w-32 h-40 md:w-64 md:h-80 object-cover rounded-2xl shadow-xl opacity-40 group-hover:opacity-100 transition-opacity duration-300"
            />
            
            {/* Hover Caption Tooltip */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <span className="bg-black/60 text-white text-xs md:text-sm px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/20 whitespace-nowrap shadow-lg translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                {captions[i]}
              </span>
            </div>
          </motion.div>
        );
      })}

      {/* EXTRA IDEA: Subtle Floating Hearts Background */}
      {!yesPressed && [...Array(15)].map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          className="absolute text-pink-400/20 pointer-events-none select-none"
          initial={{ y: "100vh", x: Math.random() * 100 + "vw", scale: 0.5 + Math.random() }}
          animate={{ y: "-10vh", rotate: 360 }}
          transition={{ duration: 10 + Math.random() * 20, repeat: Infinity, ease: "linear" }}
          style={{ fontSize: Math.random() * 20 + 10 + "px" }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Music Toggle Button (Fixed Top-Right) */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 bg-white/80 backdrop-blur-md p-4 rounded-full shadow-lg text-2xl"
      >
        {isPlaying ? "🎵" : "🔇"}
      </motion.button>

      {/* Main Container */}
      <div className="flex items-center justify-center w-full h-full px-4">
        <motion.div
          layout
          className="relative z-30 bg-white/90 backdrop-blur-lg p-8 md:p-12 rounded-3xl shadow-2xl text-center max-w-lg w-full"
        >
          <AnimatePresence mode="wait">
            {!yesPressed ? (
              <motion.div key="question" exit={{ opacity: 0, scale: 0.5 }}>
                <h1 className="text-3xl md:text-4xl font-extrabold mb-4 text-rose-600">
                  Will you be my Valentine? 💌
                </h1>
                <p className="mb-8 text-gray-600 italic font-medium">I promise it'll be a day to remember.</p>

                <div className="flex items-center justify-center min-h-[120px]">
                  <motion.button
                    animate={{ scale: 1 + noCount * 0.1 }}
                    whileHover={{ scale: 1.1 + noCount * 0.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="z-50 text-lg px-10 py-4 rounded-full bg-rose-500 text-white font-bold shadow-lg hover:bg-rose-600 transition-colors"
                    onClick={handleYes}
                  >
                    Yes ❤️
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="success" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h1 className="text-5xl mb-2">YAY!!! 🎉</h1>
                
                {/* Countdown */}
                <div className="flex justify-center gap-3 mb-6">
                  {Object.entries(timeLeft).map(([unit, value]) => (
                    <div key={unit} className="bg-rose-100 p-2 rounded-lg min-w-[55px]">
                      <div className="text-xl font-bold text-rose-600">{value}</div>
                      <div className="text-[10px] uppercase text-rose-400">{unit}</div>
                    </div>
                  ))}
                </div>

                <div className="text-left bg-rose-50 p-6 rounded-2xl border border-rose-100 shadow-inner">
                  <p className="text-lg mb-2">📅 <strong>Date:</strong> 8 February</p>
                  <p className="text-lg mb-2">⏰ <strong>Time:</strong> 10:00 AM or 10:30 AM... 🤔</p>
                  <p className="text-lg mb-2">📍 <strong>Meeting:</strong> Jurong East MRT (that same bench)</p>
                  <p className="text-lg font-semibold text-rose-600">👚 👜 Attire: Full Princess Mode!</p>
                </div>
                <p className="animate-pulse text-rose-500 font-bold italic pt-4">I'll see you princess! ✨</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* NO button (Fixed) */}
      {!yesPressed && (
        <motion.button
          animate={{
            top: noPosition.top,
            left: noPosition.left,
            scale: Math.max(0.5, 1 - noCount * 0.03),
          }}
          transition={{ type: "spring", stiffness: 800, damping: 25 }}
          onMouseEnter={moveNoButton}
          onClick={moveNoButton}
          className="fixed z-40 text-sm px-4 py-2 rounded-xl bg-gray-400/80 backdrop-blur-sm text-white shadow-xl whitespace-nowrap"
          style={{ transform: "translate(-50%, -50%)" }}
        >
          {noTexts[Math.min(noCount, noTexts.length - 1)]}
        </motion.button>
      )}
    </div>
  );
}