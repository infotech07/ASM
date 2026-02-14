import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="https://wa.me/917724014274?text=Hello%20ASM%20Construction%2C%20I%20need%20construction%20services.%20Please%20contact%20me."
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-20 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] rounded-full shadow-lg flex items-center justify-center animate-pulse-gold"
          aria-label="Chat on WhatsApp"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            className="w-7 h-7"
            fill="white"
          >
            <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.908 15.908 0 0 0 16.004 32C24.826 32 32 24.826 32 16.004S24.826 0 16.004 0zm9.35 22.614c-.39 1.1-2.282 2.104-3.148 2.178-.786.066-1.748.094-2.82-.178-.648-.166-1.482-.39-2.55-.762-4.476-1.562-7.396-6.098-7.618-6.384-.222-.286-1.81-2.41-1.81-4.598s1.146-3.264 1.554-3.71c.408-.444.89-.556 1.186-.556.296 0 .594.004.852.016.274.012.642-.104.952.726.338.894 1.146 2.826 1.242 3.032.098.206.162.444.032.716-.13.272-.196.442-.39.68-.196.236-.41.528-.588.71-.194.196-.398.408-.17.8.226.39 1.006 1.66 2.16 2.688 1.484 1.322 2.738 1.732 3.126 1.926.39.194.616.162.844-.098.226-.26.976-1.134 1.236-1.526.26-.39.52-.324.878-.194.358.13 2.27 1.072 2.66 1.266.39.194.648.292.744.454.098.162.098.942-.292 2.014z" />
          </svg>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
