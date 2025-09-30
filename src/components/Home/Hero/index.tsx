"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import BuyCrypto from "./buy-form";
import SellCrypto from "./sell-form";
import CardSlider from "./slider";
import { useEffect, useRef, useState, useCallback } from "react";
import { Icon } from "@iconify/react";
import { getImagePrefix } from "@/utils/utils";

const Hero = () => {
  const [isBuying, setIsBuyingOpen] = useState(false);
  const [isSelling, setIsSellingOpen] = useState(false);
  const BuyRef = useRef<HTMLDivElement>(null);
  const SellRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      if (BuyRef.current && !BuyRef.current.contains(event.target as Node)) {
        setIsBuyingOpen(false);
      }
      if (SellRef.current && !SellRef.current.contains(event.target as Node)) {
        setIsSellingOpen(false);
      }
    },
    [BuyRef, SellRef]
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClickOutside]);

  useEffect(() => {
    document.body.style.overflow = isBuying || isSelling ? "hidden" : "";
  }, [isBuying, isSelling]);

  const leftAnimation = {
    initial: { x: "-100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 },
    transition: { duration: 0.6 },
  };

  const rightAnimation = {
    initial: { x: "100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "100%", opacity: 0 },
    transition: { duration: 0.6 },
  };

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden z-1"
      id="main-banner"
    >
      
      <div className="container mx-auto lg:max-w-screen-2xl px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 items-center min-h-[80vh]">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white mb-6 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            >
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                We Build Amazing
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, scale: 0.8, rotateX: -90 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  rotateX: 0,
                  textShadow: [
                    "0 0 0px #00ff88",
                    "0 0 20px #00ff88",
                    "0 0 0px #00ff88"
                  ]
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.6,
                  textShadow: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                className="block text-primary"
              >
                Digital Solutions
              </motion.span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                textShadow: [
                  "0 0 0px rgba(255,255,255,0)",
                  "0 0 10px rgba(255,255,255,0.1)",
                  "0 0 0px rgba(255,255,255,0)"
                ]
              }}
              transition={{ 
                duration: 0.8, 
                delay: 0.3,
                textShadow: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              className="text-muted text-opacity-80 text-lg md:text-xl mb-8 font-normal leading-relaxed max-w-[90%] lg:max-w-full"
            >
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                Professional freelancers delivering top-quality web development, design, and digital marketing services to help your business grow.
              </motion.span>
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <motion.button
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  rotate: 0,
                  boxShadow: [
                    "0 0 0px #00ff88",
                    "0 0 20px #00ff88",
                    "0 0 0px #00ff88"
                  ]
                }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -2,
                  boxShadow: "0 10px 30px rgba(0, 255, 136, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{
                  initial: { duration: 0.6, delay: 0.8 },
                  boxShadow: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                className="bg-primary text-darkmode px-6 py-3 text-lg font-bold rounded-lg hover:bg-transparent hover:text-primary hover:shadow-lg transition-all duration-300 relative overflow-hidden"
                onClick={() => setIsBuyingOpen(true)}
              >
                <motion.span
                  className="relative z-10"
                  whileHover={{ scale: 1.05 }}
                >
                  Get Started
                </motion.span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0"
                  whileHover={{
                    opacity: 0.2,
                    x: ["-100%", "100%"]
                  }}
                  transition={{
                    x: { duration: 0.6, ease: "easeInOut" }
                  }}
                />
              </motion.button>
              <motion.button
                initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  rotate: 0,
                  borderColor: [
                    "#00ff88",
                    "#00ff88",
                    "#00ff88"
                  ]
                }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -2,
                  backgroundColor: "rgba(0, 255, 136, 0.1)",
                  boxShadow: "0 10px 30px rgba(0, 255, 136, 0.2)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{
                  initial: { duration: 0.6, delay: 1.0 },
                  borderColor: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                className="bg-transparent border border-primary text-primary px-6 py-3 text-lg font-semibold rounded-lg hover:bg-primary hover:text-darkmode transition-all duration-300 relative overflow-hidden"
                onClick={() => setIsSellingOpen(true)}
              >
                <motion.span
                  className="relative z-10"
                  whileHover={{ scale: 1.05 }}
                >
                  View Our Work
                </motion.span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0"
                  whileHover={{
                    opacity: 0.1,
                    x: ["-100%", "100%"]
                  }}
                  transition={{
                    x: { duration: 0.6, ease: "easeInOut" }
                  }}
                />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Column - Banner Image */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="flex items-center justify-center lg:justify-end order-1 lg:order-2 lg:pr-8"
          >
            <motion.div 
              className="relative"
              whileHover={{ 
                scale: 1.02,
                rotate: [0, 1, -1, 0]
              }}
              transition={{ 
                scale: { duration: 0.3 },
                rotate: { duration: 0.5, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <motion.div
                initial={{ rotate: -5, scale: 0.9, opacity: 0 }}
                animate={{ 
                  rotate: 0, 
                  scale: 1, 
                  opacity: 1,
                  filter: [
                    "brightness(1) contrast(1)",
                    "brightness(1.1) contrast(1.1)",
                    "brightness(1) contrast(1)"
                  ]
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.3,
                  filter: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                className="relative"
              >
                <Image
                  src={`${getImagePrefix()}images/hero/banner.png`}
                  alt="Digital Solutions Banner"
                  width={1200}
                  height={1200}
                  className="w-full h-auto max-w-4xl lg:max-w-5xl"
                />
                {/* Floating elements for extra visual appeal */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0.2, 0.6, 0.2], 
                    scale: [1, 1.2, 1],
                    y: [0, -10, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    delay: 0.8, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full opacity-20"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0.3, 0.7, 0.3], 
                    scale: [1, 1.3, 1],
                    x: [0, 5, 0]
                  }}
                  transition={{ 
                    duration: 4, 
                    delay: 1.0, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -bottom-4 -left-4 w-6 h-6 bg-tealGreen rounded-full opacity-30"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0.25, 0.5, 0.25], 
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ 
                    duration: 5, 
                    delay: 1.2, 
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute top-1/4 -left-8 w-4 h-4 bg-primary rounded-full opacity-25"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0.35, 0.6, 0.35], 
                    scale: [1, 1.4, 1],
                    y: [0, -15, 0]
                  }}
                  transition={{ 
                    duration: 3.5, 
                    delay: 1.4, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-3/4 -right-8 w-5 h-5 bg-tealGreen rounded-full opacity-35"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0.4, 0.8, 0.4], 
                    scale: [1, 1.5, 1],
                    x: [0, -8, 0]
                  }}
                  transition={{ 
                    duration: 2.8, 
                    delay: 1.6, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-1/2 -right-12 w-3 h-3 bg-primary rounded-full opacity-40"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0.3, 0.6, 0.3], 
                    scale: [1, 1.2, 1],
                    rotate: [0, -180, -360]
                  }}
                  transition={{ 
                    duration: 4.5, 
                    delay: 1.8, 
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute top-1/3 -left-12 w-4 h-4 bg-tealGreen rounded-full opacity-30"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0.45, 0.7, 0.45], 
                    scale: [1, 1.3, 1],
                    y: [0, 12, 0]
                  }}
                  transition={{ 
                    duration: 3.2, 
                    delay: 2.0, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute bottom-1/3 -right-6 w-3 h-3 bg-primary rounded-full opacity-45"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0.25, 0.5, 0.25], 
                    scale: [1, 1.1, 1],
                    x: [0, 6, 0]
                  }}
                  transition={{ 
                    duration: 4.2, 
                    delay: 2.2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-2/3 -left-6 w-5 h-5 bg-tealGreen rounded-full opacity-25"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Animated Background gradients */}
      <motion.div 
        className="absolute w-50 h-50 bg-gradient-to-bl from-tealGreen from-50% to-charcoalGray to-60% blur-400 rounded-full -top-64 -right-14 -z-1"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute w-40 h-40 bg-gradient-to-tr from-primary to-tealGreen blur-300 rounded-full -bottom-32 -left-20 -z-1"
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -180, -360],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      <motion.div 
        className="absolute w-32 h-32 bg-gradient-to-br from-primary via-tealGreen to-charcoalGray blur-200 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -z-1"
        animate={{
          scale: [1, 1.5, 1],
          rotate: [0, 90, 180, 270, 360],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      {/* Additional floating elements for more dynamic effect */}
      <motion.div
        className="absolute top-20 left-10 w-2 h-2 bg-primary rounded-full opacity-60"
        animate={{
          y: [0, -20, 0],
          opacity: [0.6, 1, 0.6],
          scale: [1, 1.5, 1]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-40 right-20 w-3 h-3 bg-tealGreen rounded-full opacity-40"
        animate={{
          x: [0, 15, 0],
          opacity: [0.4, 0.8, 0.4],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      <motion.div
        className="absolute bottom-40 left-20 w-1 h-1 bg-primary rounded-full opacity-50"
        animate={{
          y: [0, 30, 0],
          x: [0, 10, 0],
          opacity: [0.5, 1, 0.5],
          scale: [1, 2, 1]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      <motion.div
        className="absolute top-60 left-1/2 w-2 h-2 bg-tealGreen rounded-full opacity-30"
        animate={{
          y: [0, -25, 0],
          x: [0, -15, 0],
          opacity: [0.3, 0.7, 0.3],
          scale: [1, 1.3, 1]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      />

      {/* Bottom gradient overlay for blending with next section */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-darkmode to-transparent z-2"
        animate={{
          opacity: [0.8, 1, 0.8]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Modals for Buy and Sell */}
      {isBuying && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            ref={BuyRef}
            className="relative w-full max-w-md overflow-hidden rounded-lg px-8 pt-14 pb-8 z-999 text-center bg-dark_grey bg-opacity-90 backdrop-blur-md"
          >
            <button
              onClick={() => setIsBuyingOpen(false)}
              className="absolute top-0 right-0 mr-8 mt-8 dark:invert"
              aria-label="Close Buy Modal"
            >
              <Icon
                icon="tabler:currency-xrp"
                className="text-white hover:text-primary text-24 inline-block me-2"
              />
            </button>
            <BuyCrypto />
          </div>
        </div>
      )}
      {isSelling && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            ref={SellRef}
            className="relative w-full max-w-md overflow-hidden rounded-lg px-8 pt-14 pb-8 z-999 text-center bg-dark_grey bg-opacity-90 backdrop-blur-md"
          >
            <button
              onClick={() => setIsSellingOpen(false)}
              className="absolute top-0 right-0 mr-8 mt-8 dark:invert"
              aria-label="Close Sell Modal"
            >
              <Icon
                icon="tabler:currency-xrp"
                className="text-white hover:text-primary text-24 inline-block me-2"
              />
            </button>
            <SellCrypto />
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
