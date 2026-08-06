"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor } from "lucide-react";

export default function MobileWarning() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Function to check if the screen is mobile width (less than 768px)
    const checkDevice = () => {
      if (window.innerWidth < 768) {
        // Check sessionStorage so it only shows once per visit,
        // preventing it from annoying the user if they refresh
        const hasDismissed = sessionStorage.getItem("mobileWarningDismissed");
        if (!hasDismissed) {
          setIsOpen(true);
        }
      }
    };

    // Run the check on initial load
    checkDevice();
  }, []);

  const handleDismiss = () => {
    setIsOpen(false);
    sessionStorage.setItem("mobileWarningDismissed", "true");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          // z-[99999] ensures this sits above EVERYTHING, even your click sparks
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/40 p-6 backdrop-blur-xl dark:bg-black/60"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ type: "spring", bounce: 0.4, duration: 0.6 }}
            className="w-full max-w-sm rounded-[32px] border border-neutral-200 bg-white/90 p-8 text-center shadow-2xl dark:border-white/10 dark:bg-neutral-900/90"
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
              <Monitor className="h-8 w-8 text-neutral-600 dark:text-neutral-300" />
            </div>

            <h3 className="mb-3 text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Desktop Recommended
            </h3>

            <p className="mb-8 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              For the best immersive experience, complete with custom animations
              and interactive elements, please view this portfolio on a desktop
              or laptop.
            </p>

            <button
              onClick={handleDismiss}
              className="w-full rounded-full bg-black py-4 text-[13px] font-semibold text-white transition-transform hover:scale-[0.98] active:scale-95 dark:bg-white dark:text-black"
            >
              Continue Anyway
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
