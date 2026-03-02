import React from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const item = {
        hidden: { opacity: 0, scale: 0.95 },
        show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
    };

    const services = [
        {
            id: 'web',
            title: 'Web Development',
            description: 'Creating responsive, high-performance web applications using modern frameworks like React and Next.js, focused on exceptional user experience.',
            icon: <Code className="text-[#1d1d1f]" size={28} />,
            features: ['React & Next.js', 'Clean Architecture', 'SEO Optimized', 'Performance Focused']
        },
        {
            id: 'app',
            title: 'App Development',
            description: 'Building native-feeling mobile experiences that users love using React Native. Smooth animations, intuitive gestures, and cross-platform scale.',
            icon: <Smartphone className="text-[#1d1d1f]" size={28} />,
            features: ['iOS & Android', 'React Native', 'Fluid Interfaces', 'App Store Ready']
        }
    ];

    return (
        <section id="services" className="py-24 bg-[#ffffff] relative border-t border-[#f5f5f7]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h2 className="text-[40px] md:text-[56px] font-semibold text-[#1d1d1f] tracking-tight leading-tight">Expertise & Services.</h2>
                        <p className="mt-4 max-w-2xl text-[21px] text-[#86868b] mx-auto font-medium leading-[1.381002381]">
                            Bridging the gap between beautiful design and robust engineering.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {services.map((service, index) => (
                        <motion.div key={index} variants={item} className="h-full">
                            <Link to={`/services/${service.id}`} className="group block h-full rounded-[32px] bg-[#fbfbfd] p-10 md:p-12 border border-[#f5f5f7] hover:border-[#0066cc]/30 hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                                <div className="w-14 h-14 rounded-[20px] bg-white border border-[#d2d2d7] flex items-center justify-center mb-8 shadow-sm group-hover:border-[#0066cc]/50 transition-colors">
                                    {service.icon}
                                </div>

                                <h4 className="text-[28px] font-semibold text-[#1d1d1f] mb-4 tracking-tight group-hover:text-[#0066cc] transition-colors">{service.title}</h4>
                                <p className="text-[17px] text-[#86868b] mb-10 leading-[1.47059] font-medium">
                                    {service.description}
                                </p>

                                <div className="space-y-4">
                                    {service.features.map((feature, i) => (
                                        <div key={i} className="flex items-center text-[15px] font-medium text-[#1d1d1f]">
                                            <div className="w-1.5 h-1.5 rounded-full bg-[#1d1d1f] mr-4 opacity-30 group-hover:bg-[#0066cc] group-hover:opacity-100 transition-all"></div>
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
