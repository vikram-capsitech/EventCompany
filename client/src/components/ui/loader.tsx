import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: "linear-gradient(135deg, var(--saffron), var(--gold))",
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center">
        {/* Rotating Thali */}
        <motion.div
          className="w-32 h-32 mx-auto mb-8 relative"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-full h-full border-8 border-white rounded-full relative bg-gradient-to-br from-yellow-400 to-orange-500">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-full border-2 border-white flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
            {/* Small decorative elements around the thali */}
            <div className="absolute top-2 right-8 w-3 h-3 bg-white rounded-full"></div>
            <div className="absolute bottom-2 left-8 w-3 h-3 bg-white rounded-full"></div>
            <div className="absolute top-8 left-2 w-3 h-3 bg-white rounded-full"></div>
            <div className="absolute bottom-8 right-2 w-3 h-3 bg-white rounded-full"></div>
          </div>
        </motion.div>

        <motion.h2
          className="text-white font-display text-3xl font-bold mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Rajpurohit Events
        </motion.h2>
        
        <motion.p
          className="text-white/80 font-body text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Taste of Rajasthan
        </motion.p>
        
        <motion.div
          className="mt-6 flex justify-center space-x-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-white rounded-full"
              animate={{ y: [-8, 8, -8] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
