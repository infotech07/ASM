import { motion } from "framer-motion";

const stats = [
    {
        value: "50+",
        label: "Projects Delivered",
        delay: 0,
    },
    {
        value: "5+",
        label: "Years Experience",
        delay: 0.1,
    },
    {
        value: "100%",
        label: "Client Satisfaction",
        delay: 0.2,
    },
];

export function StatsOverview() {
    return (
        <section className="py-20 bg-charcoal relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(180,140,50,0.15),transparent_70%)] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: stat.delay }}
                            whileHover={{ y: -5 }}
                            className="group glass-card p-10 rounded-2xl border border-white/10 hover:border-accent/50 text-center transition-all duration-500 bg-white/5 backdrop-blur-xl relative overflow-hidden shadow-2xl hover:shadow-[0_0_30px_rgba(180,140,50,0.2)]"
                        >
                            {/* Card Glow Effect on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="text-5xl md:text-6xl font-heading font-bold text-gradient-gold mb-3 drop-shadow-md group-hover:scale-110 transition-transform duration-500">
                                    {stat.value}
                                </div>
                                <div className="text-white/70 text-lg font-medium tracking-wide uppercase">
                                    {stat.label}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
