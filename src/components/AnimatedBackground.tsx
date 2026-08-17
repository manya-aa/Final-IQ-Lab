import { motion } from "framer-motion";

export default function AnimatedBackground() {
    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#050d1a] pointer-events-none" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#0066ff]/10 via-[#050d1a]/90 to-[#050d1a]" />

            {/* Scientific grid */}
            <div
                className="absolute inset-[-30%] opacity-[0.13]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(0,212,255,.20) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,.20) 1px, transparent 1px)",
                    backgroundSize: "70px 70px",
                    transform: "perspective(700px) rotateX(58deg) scale(1.35)",
                    transformOrigin: "center bottom",
                }}
            />

            {/* Slow-moving particle field */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
                className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] opacity-20"
                style={{
                    backgroundImage: "radial-gradient(circle at center, #00d4ff 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                }}
            />

            {/* Orbital rings */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                className="absolute left-[56%] top-[28%] w-[34rem] h-[34rem] rounded-full border border-cyan-400/10"
                style={{ boxShadow: "0 0 80px rgba(0,212,255,.04)" }}
            >
                <div className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-[#00d4ff] shadow-[0_0_25px_#00d4ff]" />
            </motion.div>

            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
                className="absolute left-[61%] top-[34%] w-[24rem] h-[24rem] rounded-full border border-blue-500/10"
            >
                <div className="absolute top-1/2 -right-1.5 w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_22px_#0066ff]" />
            </motion.div>

            {/* Ambient laboratory lights */}
            <motion.div
                animate={{ scale: [1, 1.12, 1], opacity: [.08, .16, .08] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[12%] left-[18%] w-96 h-96 bg-[#00d4ff]/10 rounded-full blur-[110px]"
            />
            <motion.div
                animate={{ scale: [1.08, 1, 1.08], opacity: [.04, .10, .04] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[10%] right-[12%] w-[30rem] h-[30rem] bg-[#0066ff]/10 rounded-full blur-[120px]"
            />
        </div>
    );
}
