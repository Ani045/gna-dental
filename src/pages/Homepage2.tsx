import { useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Star, Shield, Award, CheckCircle, MapPin, Phone, Clock, Users, ArrowUpRight, MessageCircle, Activity, Navigation2 } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import SEO from "@/components/SEO";
import FAQ from "@/components/FAQ";
import CallToAction from "@/components/CallToAction";

const Homepage2 = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

    const services = [
        {
            title: "Dental Implants",
            description: "Permanent, natural-looking tooth replacement customized for you.",
            icon: "/GNA Dental/Icons/Dental-Implants.png",
            link: "/dental-implants"
        },
        {
            title: "Smile Design",
            description: "Digital smile makeovers that transform your confidence instantly.",
            icon: "/GNA Dental/Icons/Dental-Crowns.png",
            link: "/dental-crowns"
        },
        {
            title: "Invisible Aligners",
            description: "Clear, comfortable aligners for a perfectly straight smile.",
            icon: "/GNA Dental/Icons/Wisdom-Tooth.png",
            link: "/aligners"
        },
        {
            title: "Laser Dentistry",
            description: "Painless, precise treatments with advanced laser technology.",
            icon: "/GNA Dental/Icons/Root-Canal.png",
            link: "/laser-dentistry"
        }
    ];

    const stats = [
        { label: "Happy Patients", value: "10k+" },
        { label: "Years Experience", value: "15+" },
        { label: "Success Rate", value: "99%" },
        { label: "Awards Won", value: "12+" },
    ];

    const faqItems = [
        {
            question: "Why is Gnathos Dental considering the best?",
            answer: "We combine 15+ years of expertise with world-class technology like 3D scanning and Laser dentistry to provide painless, precision treatments."
        },
        {
            question: "Do you offer Lifetime Warranty?",
            answer: "Yes, we are confident in our quality. We offer warranties on premium dental implants and ceramic crowns, ensuring your smile lasts a lifetime."
        },
        {
            question: "Is the treatment painful?",
            answer: "Absolutely not. We specialize in 'Painless Dentistry' using advanced anesthesia and laser techniques to ensure maximum comfort."
        },
        {
            question: "How can I book a consultation?",
            answer: "You can book instantly online or call us at +91 9955 708 885. We act as your personal dental concierge."
        }
    ];

    const schemaData = {
        "@context": "https://schema.org",
        "@type": "Dentist",
        "name": "Gnathos Dental",
        "description": "Premium dental clinic in Hyderabad offering advanced implants, smile design, and painless dentistry.",
        "url": "https://www.gnathosdental.in/homepage2",
        "telephone": "090006 66476",
        "priceRange": "₹₹",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "CARE Hospitals, Old Mumbai Hwy, HITEC City",
            "addressLocality": "Hyderabad",
            "addressRegion": "Telangana",
            "postalCode": "500032",
            "addressCountry": "IN"
        }
    };

    return (
        <div className="bg-white overflow-hidden">
            <style>{`
                /* Override gnathos-primary color with #00bbb0 */
                .bg-gnathos-primary { background-color: #00bbb0 !important; }
                .bg-gnathos-primary\\/10 { background-color: rgba(0, 187, 176, 0.1) !important; }
                .bg-gnathos-primary\\/20 { background-color: rgba(0, 187, 176, 0.2) !important; }
                .bg-gnathos-primary\\/5 { background-color: rgba(0, 187, 176, 0.05) !important; }
                .bg-gnathos-primary\\/95 { background-color: rgba(0, 187, 176, 0.95) !important; }
                .bg-gnathos-primary\\/70 { background-color: rgba(0, 187, 176, 0.7) !important; }
                .bg-gnathos-primary\\/30 { background-color: rgba(0, 187, 176, 0.3) !important; }
                .text-gnathos-primary { color: #00bbb0 !important; }
                .fill-gnathos-primary { fill: #00bbb0 !important; }
                .border-gnathos-primary { border-color: #00bbb0 !important; }
                .from-gnathos-primary { --tw-gradient-from: #00bbb0 !important; }
                .to-gnathos-primary { --tw-gradient-to: #00bbb0 !important; }
                .hover\\:bg-gnathos-primary\\/20:hover { background-color: rgba(0, 187, 176, 0.2) !important; }
                .hover\\:border-gnathos-primary:hover { border-color: #00bbb0 !important; }
                .hover\\:text-gnathos-primary:hover { color: #00bbb0 !important; }
                .group-hover\\:text-gnathos-primary:hover { color: #00bbb0 !important; }
            `}</style>
            <SEO
                title="Gnathos Dental | Premium Dental Care in Hyderabad"
                description="Experience world-class painless dentistry. Implants, Aligners, and Smile Makeovers by top experts in Hyderabad."
                keywords="luxury dentist hyderabad, best dental implants, invisible aligners, smile makeover"
                canonical="https://gnathosdentalcare.com/homepage2"
                schema={schemaData}
            />

            {/* Hero Section - Premium Light Design */}
            <section ref={targetRef} className="relative min-h-[500px] sm:min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden py-12 sm:py-16 lg:py-20 bg-gradient-to-tr from-[#f8fafc] via-[#e6fffe]/40 to-white">
                {/* Premium Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(0,187,176,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(20,184,166,0.05) 0%, transparent 50%)' }}></div>
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-gnathos-primary/5 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-teal-500/5 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }}></div>

                <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        {/* Left Content */}
                        <motion.div
                            style={{ opacity, scale }}
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="space-y-6 sm:space-y-8 max-w-2xl"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <Badge className="bg-gnathos-primary/10 text-gnathos-primary border-none px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4 sm:mb-6 backdrop-blur-sm">
                                    <Star className="w-3 sm:w-3.5 h-3 sm:h-3.5 mr-2 fill-gnathos-primary" />
                                    Ranked #1 Dental Clinic
                                </Badge>
                                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-black leading-[1.1] tracking-tight mb-4 sm:mb-6">
                                    Re-Imagine Your <br />
                                    <span className="text-gnathos-primary">
                                        Perfect Smile
                                    </span>
                                </h1>
                                <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed font-medium">
                                    Experience the future of dentistry. Painless, precise, and premium care tailored exclusively for you in Hyderabad.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="flex flex-col sm:flex-row gap-3 sm:gap-4"
                            >
                                <Link to="/contact" className="w-full sm:w-auto">
                                    <Button size="lg" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg rounded-full bg-gnathos-primary text-white hover:bg-gnathos-primary/90 hover:scale-105 transition-all duration-300 shadow-xl shadow-gnathos-primary/20">
                                        Book Your Visit
                                        <ArrowRight className="ml-2 w-4 sm:w-5 h-4 sm:h-5" />
                                    </Button>
                                </Link>
                                <a href="https://wa.me/919900666476?text=Hi%2C%20I%20would%20like%20to%20schedule%20a%20virtual%20consultation" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                                    <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg rounded-full border-2 border-gnathos-primary text-gnathos-primary hover:bg-gnathos-primary hover:text-white transition-all">
                                        Virtual Consult
                                    </Button>
                                </a>
                            </motion.div>

                            {/* Review Badge */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="flex items-center gap-3 sm:gap-4 pt-2 sm:pt-4"
                            >
                                <div className="flex -space-x-3 sm:-space-x-4">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="w-8 sm:w-10 h-8 sm:h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-md">
                                            <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Patient" className="w-full h-full object-cover" />
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <div className="flex text-gnathos-primary">
                                        {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 sm:w-4 h-3 sm:h-4 fill-current" />)}
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-700 font-medium">
                                        <span className="font-bold text-gray-900">500+</span> 5-Star Reviews
                                    </p>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Right Side - Image Collage */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                            className="relative hidden lg:flex items-center justify-center"
                        >
                            <div className="relative w-full max-w-[500px] aspect-square">
                                {/* Circular collage container */}
                                <div className="absolute inset-0 rounded-full overflow-hidden shadow-2xl">
                                    {/* Grid of images */}
                                    <div className="grid grid-cols-4 grid-rows-4 gap-1 w-full h-full p-8">
                                        {[
                                            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1557862921-37829c790f19?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces",
                                            "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop&crop=faces",
                                        ].map((img, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 0.5 + idx * 0.03, duration: 0.3 }}
                                                className="relative rounded-lg overflow-hidden bg-gray-200 shadow-sm hover:scale-105 transition-transform duration-300"
                                            >
                                                <img
                                                    src={img}
                                                    alt={`Happy patient ${idx + 1}`}
                                                    className="w-full h-full object-cover"
                                                />
                                            </motion.div>
                                        ))}
                                    </div>
                                    {/* Central highlight image */}
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 1, duration: 0.5 }}
                                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-2xl overflow-hidden shadow-2xl border-4 border-white z-10"
                                    >
                                        <img
                                            src="/GNA Dental/Icons/Dr-Naveetha.jpg"
                                            alt="Featured Doctor"
                                            className="w-full h-full object-cover"
                                        />
                                    </motion.div>
                                </div>

                                {/* Decorative elements */}
                                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gnathos-primary/20 rounded-full blur-2xl"></div>
                                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-teal-500/20 rounded-full blur-2xl"></div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Running Stats Marquee */}
            <div className="bg-gnathos-primary py-2 sm:py-3 overflow-hidden relative">
                <div className="absolute inset-0 bg-[url('/pattern.png')] opacity-10"></div>
                <div className="flex whitespace-nowrap relative">
                    <motion.div
                        className="flex gap-4 sm:gap-8 items-center flex-shrink-0"
                        initial={{ x: "0%" }}
                        animate={{ x: "-50%" }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 30,
                            repeatType: "loop"
                        }}
                    >
                        {/* First set of content */}
                        {[...Array(8)].map((_, i) => (
                            <div key={`first-${i}`} className="flex items-center gap-4 sm:gap-8 text-white font-bold text-sm sm:text-base lg:text-lg uppercase tracking-wider">
                                <span>1000+ Happy Patients</span>
                                <span className="text-white">•</span>
                                <span>15+ Years Experience</span>
                                <span className="text-white">•</span>
                                <span>99% Success Rate</span>
                                <span className="text-white">•</span>
                            </div>
                        ))}
                        {/* Duplicate set for seamless loop */}
                        {[...Array(8)].map((_, i) => (
                            <div key={`second-${i}`} className="flex items-center gap-4 sm:gap-8 text-white font-bold text-sm sm:text-base lg:text-lg uppercase tracking-wider">
                                <span>1000+ Happy Patients</span>
                                <span className="text-white">•</span>
                                <span>15+ Years Experience</span>
                                <span className="text-white">•</span>
                                <span>99% Success Rate</span>
                                <span className="text-white">•</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Technology - Advanced Dental Solutions (Dark Theme) */}
            <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-[#001817] via-[#002b2a] to-[#001817] relative overflow-hidden">
                {/* Animated gradient orbs */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-gnathos-primary/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                {/* Decorative Background Elements */}
                <div className="absolute inset-0 opacity-[0.05]">
                    <svg className="w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
                        <path d="M 0,500 Q 250,300 500,500 T 1000,500" stroke="#00bbb0" strokeWidth="2" fill="none" opacity="0.3">
                            <animate attributeName="d"
                                values="M 0,500 Q 250,300 500,500 T 1000,500;M 0,500 Q 250,400 500,500 T 1000,500;M 0,500 Q 250,300 500,500 T 1000,500"
                                dur="8s"
                                repeatCount="indefinite" />
                        </path>
                    </svg>
                </div>

                {/* Floating particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-gnathos-primary/20 rounded-full"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animation: `float ${5 + Math.random() * 10}s ease-in-out infinite`,
                                animationDelay: `${Math.random() * 5}s`
                            }}
                        ></div>
                    ))}
                </div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
                                we are equipped with <br />
                                <span className="text-gnathos-primary">world's most advanced</span><br />
                                dental technology
                            </h2>
                            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
                                Experience precision dentistry with state-of-the-art equipment imported from Germany and the USA.
                                Our advanced technology ensures painless, precise, and premium care.
                            </p>
                        </motion.div>
                    </div>

                    <div className="relative max-w-6xl mx-auto">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                            {[
                                { number: "01", title: "3D Digital Smile Design", desc: "Visualize your perfect smile before treatment begins with advanced digital planning" },
                                { number: "02", title: "Guided Implant Surgery", desc: "Computer-guided precision for perfect implant placement every time" },
                                { number: "03", title: "Painless Laser Dentistry", desc: "Advanced laser technology for comfortable, precise treatments" },
                                { number: "04", title: "Class B Autoclave", desc: "Hospital-grade sterilization ensuring your complete safety" },
                                { number: "05", title: "Microscope Root Canals", desc: "Enhanced precision with microscopic visualization technology" },
                                { number: "06", title: "Same Day Implants", desc: "Immediate loading protocols for instant, life-changing results" }
                            ].map((tech, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group relative"
                                >
                                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gnathos-primary rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform z-10">
                                        {tech.number}
                                    </div>
                                    <div className="bg-[#001817]/60 backdrop-blur-xl border border-gnathos-primary/20 hover:border-gnathos-primary/50 shadow-2xl rounded-2xl p-6 pt-10 transition-all duration-300 h-full">
                                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gnathos-primary transition-colors">
                                            {tech.title}
                                        </h3>
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            {tech.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mt-12"
                    >
                        <Link to="/technology">
                            <Button className="bg-gnathos-primary hover:bg-gnathos-primary/90 text-white font-bold rounded-full px-10 py-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                                Explore Our Technology
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Awards & Recognition Section - Premium Light */}
            <section className="py-12 sm:py-16 md:py-20 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-teal-50/40 via-white to-white relative overflow-hidden">
                {/* Premium Background Elements */}
                <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00bbb0 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-gnathos-primary/10 rounded-full blur-[100px] opacity-30"></div>
                <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-teal-500/10 rounded-full blur-[100px] opacity-30"></div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    {/* Main Award Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-6 sm:mb-8"
                    >
                        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-1 text-gray-900">
                            Awarded as the
                        </h2>
                        <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gnathos-primary to-teal-600 mb-3 px-4 leading-tight pb-1">
                            Best Dental Clinic in Hyderabad
                        </h3>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 mb-1">
                            <Award className="w-5 sm:w-6 h-5 sm:h-6 text-gnathos-primary" />
                            <p className="text-base sm:text-lg md:text-xl font-bold text-gray-900 text-center px-4">
                                We won! The Prestigious Patient Service Award
                            </p>
                        </div>
                        <p className="text-gray-600 text-sm sm:text-base px-4">
                            Awarded in recognition of excellence in patient experience
                        </p>
                    </motion.div>

                    {/* Warranty & Price Guarantee Badges */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 mb-8 sm:mb-10 px-4"
                    >
                        {/* Lifetime Warranty */}
                        <div className="bg-gradient-to-r from-teal-50 to-white text-gray-900 rounded-full px-4 sm:px-6 py-2 sm:py-3 flex items-center gap-2 sm:gap-3 shadow-md border border-teal-100 hover:scale-105 transition-transform w-full sm:w-auto max-w-xs">
                            <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gnathos-primary rounded-full flex items-center justify-center flex-shrink-0">
                                <Award className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
                            </div>
                            <div className="text-left">
                                <p className="text-base sm:text-lg font-bold">Lifetime Warranty</p>
                                <p className="text-[10px] sm:text-xs text-gray-600">On All Treatments</p>
                            </div>
                        </div>

                        {/* Lowest Price */}
                        <div className="bg-gradient-to-r from-teal-50 to-white text-gray-900 rounded-full px-4 sm:px-6 py-2 sm:py-3 flex items-center gap-2 sm:gap-3 shadow-md border border-teal-100 hover:scale-105 transition-transform w-full sm:w-auto max-w-xs">
                            <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gnathos-primary rounded-full flex items-center justify-center flex-shrink-0">
                                <svg className="w-5 sm:w-6 h-5 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div className="text-left">
                                <p className="text-base sm:text-lg font-bold">Lowest Price</p>
                                <p className="text-[10px] sm:text-xs text-gray-600">Guaranteed</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Yearly Awards Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-5xl mx-auto"
                    >
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                            {/* 2021 Award */}
                            <div className="text-center">
                                <div className="mb-1 sm:mb-2">
                                    <img
                                        src="/GNA Dental/homepage2/2021.png"
                                        alt="Best Dental Clinic in India 2021"
                                        className="w-full h-20 sm:h-24 md:h-28 object-contain"
                                    />
                                </div>
                                <h4 className="font-bold text-gray-900 text-[10px] sm:text-xs mb-0.5">Excellence Summit</h4>
                                <p className="text-[9px] sm:text-[10px] text-gray-600">Forbes India</p>
                            </div>

                            {/* 2022 Award */}
                            <div className="text-center">
                                <div className="mb-1 sm:mb-2">
                                    <img
                                        src="/GNA Dental/homepage2/2022.png"
                                        alt="Best Dental Clinic in India 2022"
                                        className="w-full h-20 sm:h-24 md:h-28 object-contain"
                                    />
                                </div>
                                <h4 className="font-bold text-gray-900 text-[10px] sm:text-xs mb-0.5">Asia Healthcare</h4>
                                <p className="text-[9px] sm:text-[10px] text-gray-600">Award</p>
                            </div>

                            {/* 2023 Award */}
                            <div className="text-center">
                                <div className="mb-1 sm:mb-2">
                                    <img
                                        src="/GNA Dental/homepage2/2023.png"
                                        alt="Best Dental Clinic in India 2023"
                                        className="w-full h-20 sm:h-24 md:h-28 object-contain"
                                    />
                                </div>
                                <h4 className="font-bold text-gray-900 text-[10px] sm:text-xs mb-0.5">International</h4>
                                <p className="text-[9px] sm:text-[10px] text-gray-600">Business Award</p>
                            </div>

                            {/* 2024 Award */}
                            <div className="text-center">
                                <div className="mb-1 sm:mb-2">
                                    <img
                                        src="/GNA Dental/homepage2/2024.png"
                                        alt="Best Dental Clinic in India 2024"
                                        className="w-full h-20 sm:h-24 md:h-28 object-contain"
                                    />
                                </div>
                                <h4 className="font-bold text-gray-900 text-[10px] sm:text-xs mb-0.5">International</h4>
                                <p className="text-[9px] sm:text-[10px] text-gray-600">Excellence Award</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section >
            {/* Services Showcase - Flip Card Design (Dark Theme) */}
            < section className="py-10 sm:py-12 md:py-16 bg-gradient-to-b from-[#001817] via-[#002b2a] to-[#001817] relative overflow-hidden" >
                {/* Dotted Pattern Overlay */}
                < div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div >
                <div className="absolute top-0 left-0 w-96 h-96 bg-gnathos-primary/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 relative z-10">
                        <Badge className="bg-gnathos-primary/20 text-gnathos-primary hover:bg-gnathos-primary/30 mb-4 border border-gnathos-primary/30 text-white">Our Expertise</Badge>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6"><span className="text-gnathos-primary">Advanced</span> Dental Solutions</h2>
                        <p className="text-gray-300 text-base sm:text-lg">We merge art and science to create stunning smiles. Choose from our specialized treatments designed for your unique needs.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {[
                            { title: "Dental Implant", desc: "Permanent Tooth Replacement Solution. Restores reliability and natural look. Prevents bone loss.", link: "/dental-implant", icon: "GNA Dental/homepage2/Dental Implant.jpg" },
                            { title: "Painless Root Canal", desc: "Save Your Natural Tooth. Relieves pain and eliminates infection using advanced rotary instruments.", link: "/root-canal", icon: "/GNA Dental/Save-Your-Natural-Tooth.png" },
                            { title: "Crowns & Bridges", desc: "Restore Damaged Teeth. Custom-made to strengthen weakened teeth and replace missing ones.", link: "/dental-crowns", icon: "/GNA Dental/Restore-Your-Smile-With-Dental-Crowns.png" },
                            { title: "Oral Surgeries", desc: "Advanced Dental Surgical Care. Safe procedures for complex conditions including cyst removal.", link: "/oral-surgeries", icon: "/GNA Dental/Oral- Surgery.png" },
                            { title: "Wisdom Tooth Removal", desc: "Safe & Comfortable Extraction. Minimally invasive techniques for impacted or infected teeth.", link: "/wisdom-tooth-removal", icon: "/GNA Dental/Safe & Painless-Wisdom-Tooth-Removal.png" },
                            { title: "General Dentistry", desc: "Complete Family Dental Care. Routine check-ups, cleanings, and preventive treatments.", link: "/general-dentistry", icon: "GNA Dental/homepage2/general.jpg" },
                            { title: "Laser Dentistry", desc: "Precise & Comfortable Treatment. Ideal for gum reshaping and cavity removal with minimal bleeding.", link: "/laser-dentistry", icon: "/GNA Dental/laser-technology.png" },
                            { title: "Aligners", desc: "Invisible Braces for a Perfect Smile. Comfortable, discreet way to straighten teeth without metal.", link: "/aligners", icon: "GNA Dental/homepage2/Aligners.jpg" }
                        ].map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="group h-[280px] sm:h-[320px] perspective-[1000px] cursor-pointer"
                            >
                                <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-xl rounded-2xl">
                                    {/* Front Side */}
                                    <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-2xl overflow-hidden bg-black">
                                        <img src={service.icon} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                                        <div className="absolute inset-0 flex flex-col items-center justify-end p-4 sm:p-6 text-center">
                                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 drop-shadow-md">{service.title}</h3>
                                            <div className="w-12 h-1 bg-gnathos-primary rounded-full mb-3"></div>
                                        </div>
                                    </div>

                                    {/* Back Side */}
                                    <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gnathos-primary rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center text-white">
                                        <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{service.title}</h3>
                                        <p className="text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 text-white/90">
                                            {service.desc}
                                        </p>
                                        <Link to={service.link}>
                                            <Button className="bg-white text-gnathos-primary hover:bg-gray-100 font-bold rounded-full text-xs px-4 sm:px-6">
                                                Learn More
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section >

            {/* Complete Dental Care Solutions - Premium Light */}
            <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-[#f8fafc] via-white to-teal-50/30 relative overflow-hidden">
                {/* Premium Background Elements */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(0,187,176,0.06)_0%,_transparent_50%)]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(20,184,166,0.04)_0%,_transparent_50%)]"></div>
                <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#00bbb0 0.5px, transparent 0.5px), linear-gradient(90deg, #00bbb0 0.5px, transparent 0.5px)', backgroundSize: '60px 60px' }}></div>
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-gnathos-primary/5 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-teal-500/5 rounded-full blur-[100px]"></div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
                    <div className="text-center mb-12 sm:mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <Badge className="bg-gnathos-primary/10 text-gnathos-primary hover:bg-gnathos-primary/20 mb-4 border-none px-4 py-1.5">
                                Our Services
                            </Badge>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                                Complete Dental <span className="text-gnathos-primary">Care Solutions</span>
                            </h2>
                            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                                From cosmetic dentistry to emergency care, we provide comprehensive oral health solutions.
                            </p>
                        </motion.div>
                    </div>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                        {/* Cosmetic Dentistry */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="group"
                        >
                            <div className="relative h-[380px] sm:h-[400px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                {/* Background Image */}
                                <img
                                    src="/GNA Dental/homepage2/Cosmetic Dentistry.jpg"
                                    alt="Cosmetic Dentistry"
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />

                                {/* Gradient Overlay - Always visible but changes on hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 group-hover:from-gnathos-primary/95 group-hover:via-gnathos-primary/70 group-hover:to-gnathos-primary/30 transition-all duration-500"></div>

                                {/* Content */}
                                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                                    {/* Icon - Moves up on hover */}
                                    <img
                                        src="/GNA Dental/homepage2/teeth_icon.png"
                                        alt="Cosmetic Dentistry Icon"
                                        className="w-12 h-12 mb-4 transform group-hover:scale-110 transition-transform duration-300 filter brightness-0 invert"
                                    />

                                    {/* Title */}
                                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 drop-shadow-lg">
                                        Cosmetic Dentistry
                                    </h3>

                                    {/* Decorative Line */}
                                    <div className="w-16 h-1 bg-white/80 mb-4 rounded-full group-hover:w-24 transition-all duration-500"></div>

                                    {/* Description - Hidden by default, shown on hover */}
                                    <div className="max-h-0 group-hover:max-h-48 overflow-hidden transition-all duration-500">
                                        <ul className="space-y-2 mb-4">
                                            <li className="flex items-center gap-2 text-white/90 text-sm">
                                                <CheckCircle className="w-4 h-4 text-white flex-shrink-0" />
                                                <span>Smile designing & makeovers</span>
                                            </li>
                                            <li className="flex items-center gap-2 text-white/90 text-sm">
                                                <CheckCircle className="w-4 h-4 text-white flex-shrink-0" />
                                                <span>Dental bonding & veneers</span>
                                            </li>
                                            <li className="flex items-center gap-2 text-white/90 text-sm">
                                                <CheckCircle className="w-4 h-4 text-white flex-shrink-0" />
                                                <span>Porcelain veneers</span>
                                            </li>
                                        </ul>
                                    </div>

                                    {/* CTA - Visible on hover */}
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        <Link to="/contact">
                                            <Button className="bg-white text-gnathos-primary hover:bg-gray-100 font-bold rounded-full text-sm px-6">
                                                Book Consulting
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* General Dentistry */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="group"
                        >
                            <div className="relative h-[380px] sm:h-[400px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                {/* Background Image */}
                                <img
                                    src="/GNA Dental/homepage2/General Dentistry.jpg"
                                    alt="General Dentistry"
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 group-hover:from-teal-600/95 group-hover:via-teal-600/70 group-hover:to-teal-600/30 transition-all duration-500"></div>

                                {/* Content */}
                                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                                    {/* Icon */}
                                    <img
                                        src="/GNA Dental/homepage2/teeth_icon.png"
                                        alt="General Dentistry Icon"
                                        className="w-12 h-12 mb-4 transform group-hover:scale-110 transition-transform duration-300 filter brightness-0 invert"
                                    />

                                    {/* Title */}
                                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 drop-shadow-lg">
                                        General Dentistry
                                    </h3>

                                    {/* Decorative Line */}
                                    <div className="w-16 h-1 bg-white/80 mb-4 rounded-full group-hover:w-24 transition-all duration-500"></div>

                                    {/* Description */}
                                    <div className="max-h-0 group-hover:max-h-48 overflow-hidden transition-all duration-500">
                                        <ul className="space-y-2 mb-4">
                                            <li className="flex items-center gap-2 text-white/90 text-sm">
                                                <CheckCircle className="w-4 h-4 text-white flex-shrink-0" />
                                                <span>Regular checkups & cleanings</span>
                                            </li>
                                            <li className="flex items-center gap-2 text-white/90 text-sm">
                                                <CheckCircle className="w-4 h-4 text-white flex-shrink-0" />
                                                <span>Cavity fillings</span>
                                            </li>
                                            <li className="flex items-center gap-2 text-white/90 text-sm">
                                                <CheckCircle className="w-4 h-4 text-white flex-shrink-0" />
                                                <span>Gum disease treatment</span>
                                            </li>
                                        </ul>
                                    </div>

                                    {/* CTA */}
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        <Link to="/contact">
                                            <Button className="bg-white text-teal-600 hover:bg-gray-100 font-bold rounded-full text-sm px-6">
                                                Book Consulting
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Oral Surgery */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="group"
                        >
                            <div className="relative h-[380px] sm:h-[400px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                {/* Background Image */}
                                <img
                                    src="/GNA Dental/homepage2/oral surgery.jpg"
                                    alt="Oral Surgery"
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 group-hover:from-cyan-600/95 group-hover:via-cyan-600/70 group-hover:to-cyan-600/30 transition-all duration-500"></div>

                                {/* Content */}
                                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                                    {/* Icon */}
                                    <img
                                        src="/GNA Dental/homepage2/teeth_icon.png"
                                        alt="Oral Surgery Icon"
                                        className="w-12 h-12 mb-4 transform group-hover:scale-110 transition-transform duration-300 filter brightness-0 invert"
                                    />

                                    {/* Title */}
                                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 drop-shadow-lg">
                                        Oral Surgery
                                    </h3>

                                    {/* Decorative Line */}
                                    <div className="w-16 h-1 bg-white/80 mb-4 rounded-full group-hover:w-24 transition-all duration-500"></div>

                                    {/* Description */}
                                    <div className="max-h-0 group-hover:max-h-48 overflow-hidden transition-all duration-500">
                                        <ul className="space-y-2 mb-4">
                                            <li className="flex items-center gap-2 text-white/90 text-sm">
                                                <CheckCircle className="w-4 h-4 text-white flex-shrink-0" />
                                                <span>Wisdom tooth extraction</span>
                                            </li>
                                            <li className="flex items-center gap-2 text-white/90 text-sm">
                                                <CheckCircle className="w-4 h-4 text-white flex-shrink-0" />
                                                <span>Dental implant surgery</span>
                                            </li>
                                            <li className="flex items-center gap-2 text-white/90 text-sm">
                                                <CheckCircle className="w-4 h-4 text-white flex-shrink-0" />
                                                <span>Gum disease treatment</span>
                                            </li>
                                        </ul>
                                    </div>

                                    {/* CTA */}
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        <Link to="/contact">
                                            <Button className="bg-white text-cyan-600 hover:bg-gray-100 font-bold rounded-full text-sm px-6">
                                                Book Consulting
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section >


            {/* Meet Our Team - Dark Theme (Checkered Flow) */}
            < section className="py-10 sm:py-12 md:py-16 bg-gradient-to-br from-[#001817] via-[#002b2a] to-[#001817] relative overflow-hidden" >
                {/* Radial Gradient Overlay */}
                < div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gnathos-primary/10 via-transparent to-transparent" ></div >
                {/* Decorative Elements */}
                < div className="absolute top-0 left-0 w-48 sm:w-72 h-48 sm:h-72 bg-gnathos-primary/5 rounded-full blur-3xl" ></div >
                <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-teal-500/5 rounded-full blur-3xl"></div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
                    <div className="text-center mb-12 sm:mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <Badge className="bg-gnathos-primary/20 text-gnathos-primary hover:bg-gnathos-primary/30 mb-4 border border-gnathos-primary/30 px-4 py-1.5">
                                Our Experts
                            </Badge>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
                                Meet Our <span className="text-gnathos-primary">Expert Dental Team</span>
                            </h2>
                            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4">
                                Our experienced dental professionals are committed to providing top-quality care for a healthy and confident smile.
                            </p>
                        </motion.div>
                    </div>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                        {/* Dr. Navatha Mortha */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="group"
                        >
                            <div className="relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-[450px] border-2 border-gnathos-primary/20 hover:border-gnathos-primary/40 hover:-translate-y-2">
                                {/* Background Image */}
                                <img
                                    src="/GNA Dental/Icons/Dr-Naveetha.jpg"
                                    alt="Dr. Navatha Mortha"
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />

                                {/* Minimal Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white text-center sm:text-left">
                                    <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">
                                        Dr. Navatha Mortha
                                    </h3>
                                    <div className="w-16 h-1 bg-gradient-to-r from-gnathos-primary to-teal-500 mb-3 rounded-full mx-auto sm:mx-0"></div>
                                    <p className="text-xs uppercase tracking-wider mb-3 font-semibold text-gnathos-primary bg-white/90 inline-block px-3 py-1.5 rounded-full">
                                        MDS Oral and Maxillofacial Surgeon
                                    </p>
                                    <p className="text-sm leading-relaxed text-white/90">
                                        Specialist in oral and maxillofacial surgery with expertise in complex dental procedures.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Dr. Pratyusha */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="group"
                        >
                            <div className="relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-[450px] border-2 border-gnathos-primary/20 hover:border-gnathos-primary/40 hover:-translate-y-2">
                                {/* Background Image */}
                                <img
                                    src="GNA Dental/homepage2/Dr-Pratyusha_.jpg"
                                    alt="Dr. Pratyusha"
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />

                                {/* Minimal Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white text-center sm:text-left">
                                    <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">
                                        Dr. Pratyusha
                                    </h3>
                                    <div className="w-16 h-1 bg-gradient-to-r from-gnathos-primary to-teal-500 mb-3 rounded-full mx-auto sm:mx-0"></div>
                                    <p className="text-xs uppercase tracking-wider mb-3 font-semibold text-gnathos-primary bg-white/90 inline-block px-3 py-1.5 rounded-full">
                                        BDS Consultant Dental Surgeon
                                    </p>
                                    <p className="text-sm leading-relaxed text-white/90">
                                        Clinical Superintendent & Head of Operations, ensuring excellent patient care and coordination.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Dr. Suresh PL */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="group"
                        >
                            <div className="relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-[450px] border-2 border-gnathos-primary/20 hover:border-gnathos-primary/40 hover:-translate-y-2">
                                {/* Background Image */}
                                <img
                                    src="/GNA Dental/Icons/Dr-Suresh.jpg"
                                    alt="Dr. Suresh PL"
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />

                                {/* Minimal Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white text-center sm:text-left">
                                    <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">
                                        Dr. Suresh PL
                                    </h3>
                                    <div className="w-16 h-1 bg-gradient-to-r from-gnathos-primary to-teal-500 mb-3 rounded-full mx-auto sm:mx-0"></div>
                                    <p className="text-xs uppercase tracking-wider mb-3 font-semibold text-gnathos-primary bg-white/90 inline-block px-3 py-1.5 rounded-full">
                                        MDS, MOMS RCPS (UK)
                                    </p>
                                    <p className="text-sm leading-relaxed text-white/90">
                                        Senior Consultant, Oral and Maxillofacial Surgeon with international expertise.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section >

            {/* Our Work Section */}
            {/* Our Work - Premium Light Design */}
            <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
                {/* Background Textures */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00bbb0 1.5px, transparent 1.5px)', backgroundSize: '40px 40px' }}></div>
                <div className="absolute top-1/2 left-0 w-80 h-80 bg-gnathos-primary/5 rounded-full blur-[100px]"></div>
                <div className="absolute top-1/2 right-0 w-80 h-80 bg-teal-500/5 rounded-full blur-[100px]"></div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
                    <div className="text-center mb-12 sm:mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <Badge className="bg-gnathos-primary/10 text-gnathos-primary hover:bg-gnathos-primary/20 mb-4 px-4 py-1.5 border-none">Our Work</Badge>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                                Smile <span className="text-gnathos-primary">Transformations</span>
                            </h2>
                            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4 font-medium">
                                See how we've helped our patients achieve their dream smiles with precision care.
                            </p>
                        </motion.div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {[
                            { title: "Dental Implant", imgBefore: "/GNA Dental/homepage2/before1.png", imgAfter: "/GNA Dental/homepage2/after1.png" },
                            { title: "Smile Design", imgBefore: "/GNA Dental/homepage2/before2.png", imgAfter: "/GNA Dental/homepage2/after2.png" },
                            { title: "Invisible Aligners", imgBefore: "/GNA Dental/homepage2/before3_.png", imgAfter: "/GNA Dental/homepage2/after3.png" }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-[0_20px_50px_rgba(0,187,176,0.08)] border border-white hover:-translate-y-2 transition-all duration-500"
                            >
                                {/* Before Image */}
                                <div className="relative rounded-xl sm:rounded-2xl overflow-hidden mb-2 sm:mb-3 h-40 sm:h-48">
                                    <img src={item.imgBefore} alt={`${item.title} Before`} className="w-full h-full object-cover" />
                                    <span className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-white/95 px-2 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase shadow-sm text-gnathos-primary tracking-wider">{item.title}</span>
                                    <span className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 bg-gnathos-primary text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[9px] sm:text-[10px] font-bold uppercase tracking-wider shadow-sm">Before</span>
                                </div>

                                {/* After Image */}
                                <div className="relative rounded-xl sm:rounded-2xl overflow-hidden h-40 sm:h-48">
                                    <img src={item.imgAfter} alt={`${item.title} After`} className="w-full h-full object-cover" />
                                    <span className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 bg-gnathos-primary text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[9px] sm:text-[10px] font-bold uppercase tracking-wider shadow-sm">After</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-8 sm:mt-12">
                        <Link to="/contact" className="w-full sm:w-auto inline-block">
                            <Button className="w-full sm:w-auto bg-gradient-to-r from-gnathos-primary to-emerald-500 hover:scale-105 text-white text-base sm:text-lg font-bold rounded-full px-8 sm:px-10 py-4 sm:py-5 shadow-2xl hover:shadow-3xl transition-all flex items-center justify-center gap-3 mx-auto">
                                <div className="bg-white text-gnathos-primary p-1.5 rounded-full"><Phone className="w-4 h-4 fill-current" /></div>
                                Book An Appointment
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Gnathos Dental */}
            {/* Why Choose Gnathos Dental - Dark Theme */}
            <section className="py-10 sm:py-12 md:py-16 bg-gradient-to-br from-[#001817] via-[#002b2a] to-[#001817] relative overflow-hidden">
                {/* Animated gradient orbs */}
                <div className="absolute top-10 right-10 w-64 h-64 bg-gnathos-primary/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-10 left-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

                {/* Decorative grid pattern */}
                <div className="absolute inset-0 opacity-[0.05]">
                    <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#00bbb0 1px, transparent 1px), linear-gradient(90deg, #00bbb0 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                </div>

                {/* Floating particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(12)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-gnathos-primary/30 rounded-full"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animation: `float ${10 + Math.random() * 15}s ease-in-out infinite`,
                                animationDelay: `${Math.random() * 5}s`
                            }}
                        ></div>
                    ))}
                </div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2">
                            Why Choose <span className="text-gnathos-primary relative">Us?
                                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gnathos-primary to-transparent"></div>
                            </span>
                        </h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                        {/* Left Side - Feature Cards */}
                        <div className="space-y-4 sm:space-y-6 order-2 lg:order-1">
                            {/* Feature 1 */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="bg-[#001817]/40 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-gnathos-primary/10 hover:border-gnathos-primary/30 transition-all duration-300 flex items-start gap-5 group hover:-translate-x-2"
                            >
                                <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                    <Clock className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gnathos-primary transition-colors">Less Time in the Chair</h3>
                                    <p className="text-gray-300 leading-relaxed text-sm">
                                        Advanced technology and efficient procedures ensure faster treatments without compromising quality, saving you valuable time.
                                    </p>
                                </div>
                            </motion.div>

                            {/* Feature 2 */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="bg-[#001817]/40 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-gnathos-primary/10 hover:border-gnathos-primary/30 transition-all duration-300 flex items-start gap-5 group hover:-translate-x-2"
                            >
                                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                    <Activity className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gnathos-primary transition-colors">More Efficient</h3>
                                    <p className="text-gray-300 leading-relaxed text-sm">
                                        Streamlined processes and state-of-the-art equipment deliver superior results with minimal visits and maximum comfort.
                                    </p>
                                </div>
                            </motion.div>

                            {/* Feature 3 */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="bg-[#001817]/40 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-gnathos-primary/10 hover:border-gnathos-primary/30 transition-all duration-300 flex items-start gap-5 group hover:-translate-x-2"
                            >
                                <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                    <Award className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gnathos-primary transition-colors">Longer Lasting</h3>
                                    <p className="text-gray-300 leading-relaxed text-sm">
                                        Premium materials and expert craftsmanship ensure your dental work stands the test of time with lifetime warranties.
                                    </p>
                                </div>
                            </motion.div>

                            {/* Feature 4 */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                                className="bg-[#001817]/40 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-gnathos-primary/10 hover:border-gnathos-primary/30 transition-all duration-300 flex items-start gap-5 group hover:-translate-x-2"
                            >
                                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                    <Star className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gnathos-primary transition-colors">More Comfortable Experience</h3>
                                    <p className="text-gray-300 leading-relaxed text-sm">
                                        Painless dentistry with advanced anesthesia techniques and a calming environment for stress-free treatments.
                                    </p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Side - Image */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="relative order-1 lg:order-2"
                        >
                            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 sm:border-8 border-gnathos-primary/20 group h-[400px] sm:h-[500px] lg:h-[600px]">
                                <img
                                    src="/GNA Dental/homepage2/why.png"
                                    alt="Modern Dental Clinic"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                {/* Decorative Corner Elements */}
                                <div className="absolute top-0 right-0 w-16 sm:w-24 h-16 sm:h-24 border-t-4 border-r-4 border-gnathos-primary rounded-tr-2xl sm:rounded-tr-3xl"></div>
                                <div className="absolute bottom-0 left-0 w-16 sm:w-24 h-16 sm:h-24 border-b-4 border-l-4 border-gnathos-primary rounded-bl-2xl sm:rounded-bl-3xl"></div>
                            </div>

                            {/* Floating Badge */}
                            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-[#001817]/90 backdrop-blur-xl rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 border border-gnathos-primary/20 hidden sm:block">
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gnathos-primary rounded-full flex items-center justify-center">
                                        <CheckCircle className="w-6 sm:w-7 h-6 sm:h-7 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xl sm:text-2xl font-bold text-white">1000+</p>
                                        <p className="text-xs sm:text-sm text-gray-300">Happy Patients</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>



            {/* Stunning Smiles Gallery */}
            {/* <section className="py-10 sm:py-12 md:py-16 bg-white overflow-hidden">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center mb-6 sm:mb-8">
                        <h3 className="text-gnathos-primary font-bold text-lg sm:text-xl uppercase tracking-wider mb-2">Over 1 Million+</h3>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#002b2a] tracking-tight">
                            Happy Smiles
                        </h2>
                    </div>

                    <div className="flex justify-center mb-6">
                        <img
                            src="/GNA Dental/homepage2/smiles_.png"
                            alt="Stunning Smiles"
                            className="w-full h-auto rounded-2xl sm:rounded-3xl shadow-2xl"
                        />
                    </div>

                    {/* <div className="w-full text-justify mb-10 space-y-6 mt-8 px-[20px]">
                        <p className="text-gray-600 leading-relaxed text-base">
                            At Gnathos Dental, we believe every smile deserves world-class care. Recognized as one of the best dental clinics in Hyderabad, we combine advanced dental technology, experienced specialists, and a patient-first approach to deliver exceptional dental experiences. Our mission is simple — to help you achieve a healthy, confident, and beautiful smile that lasts a lifetime.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-base">
                            Located in the heart of Gachibowli, Hyderabad, Gnathos Dental is a modern, fully equipped dental centre offering comprehensive services in cosmetic dentistry, orthodontics, dental implants, root canal treatment, smile design, and preventive care. Every treatment we provide is customized to meet your specific dental needs, ensuring comfort, precision, and lasting results.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-base">
                            Our team of skilled dentists and specialists are dedicated to maintaining the highest standards of safety and hygiene while using state-of-the-art technology to ensure painless and effective dental care. From routine checkups to complex smile makeovers, Gnathos Dental offers a seamless blend of professionalism, compassion, and innovation.
                        </p>
                    </div> */}

            {/* <div className="flex justify-center mb-8 sm:mb-12 gap-3 sm:gap-4 flex-wrap px-4">
                        <Link to="/contact" className="w-full sm:w-auto">
                                        <Button className="w-full sm:w-auto bg-gnathos-primary hover:bg-[#001817] text-white text-base sm:text-lg font-bold rounded-full px-8 sm:px-10 py-4 sm:py-5 shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                                Book An Appointment
                            </Button>
                        </Link>

                        <a href="https://wa.me/919955708885" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                            <Button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#128C7E] text-white text-base sm:text-lg font-bold rounded-full px-8 sm:px-10 py-4 sm:py-5 shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2">
                                <MessageCircle className="w-5 h-5 fill-current" />
                                WhatsApp Us
                            </Button>
                        </a>
                    </div> */}

            {/* <div className="flex flex-wrap justify-center gap-4">
                        <div className="bg-[#002b2a] text-white px-6 py-3 rounded-l-full rounded-r-lg shadow-lg flex items-center cursor-pointer hover:scale-105 transition-transform">
                            <div className="bg-white/20 p-2 rounded-full mr-3">
                                <ArrowRight className="w-5 h-5 text-white" />
                            </div>
                            <div className="text-left">
                                <p className="text-xs font-bold uppercase">Free</p>
                                <p className="text-sm font-bold">Video Consult</p>
                            </div>
                        </div>

                        <div className="bg-gnathos-primary text-white px-6 py-3 rounded-l-lg rounded-r-full shadow-lg flex items-center cursor-pointer hover:scale-105 transition-transform">
                            <div className="bg-white/20 p-2 rounded-full mr-3">
                                <Clock className="w-5 h-5 text-white" />
                            </div>
                            <div className="text-left">
                                <p className="text-xs font-bold uppercase">Request</p>
                                <p className="text-sm font-bold">Price List</p>
                            </div>
                        </div>
                    </div> */}
            {/* </div>
            // </section> 
 */}





            {/* Guaranteed Lowest Price Section */}
            {/* <section className="py-8 sm:py-10 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
                    <div className="text-center mb-6 sm:mb-8">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#002b2a]">
                            Guaranteed <span className="text-gnathos-primary">Lowest Price</span>
                        </h2>
                    </div>

                    <div className="relative">
                        
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-center justify-center bg-[#002b2a] text-white w-24 sm:w-28 h-24 sm:h-28 rounded-full shadow-2xl border-4 border-white transform hover:scale-110 transition-transform duration-300">
                            <span className="text-2xl sm:text-3xl font-extrabold leading-none drop-shadow-md text-gnathos-primary">70%</span>
                            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">OFF</span>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4 sm:gap-x-8 sm:gap-y-6">
                            {[
                                { title: "Dental Implants", img: "/GNA Dental/homepage2/dental-implants.jpg" }, // Generic Image
                                { title: "Invisible Aligners", img: "/GNA Dental/homepage2/invisible-aligners.jpg" },
                                { title: "Teeth Whitening", img: "/GNA Dental/homepage2/teeth-whitening.jpg" }, // Placeholder re-use
                                { title: "Smile Design / Veneers", img: "/GNA Dental/homepage2/smile-design-veneers.jpg" }, // Placeholder re-use
                                { title: "TMJ & Orofacial Pain", img: "/GNA Dental/homepage2/tmj-orofacial-pain.jpg" }, // Placeholder re-use
                                { title: "Full Mouth Rehabilitation", img: "/GNA Dental/homepage2/full-mouth-rehabilitation.jpg" } // Placeholder re-use
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-gray-50 hover:bg-white rounded-r-2xl rounded-l-md border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex items-center overflow-hidden group h-20 sm:h-24"
                                >
                                    <div className="w-20 sm:w-24 h-full bg-gray-200 overflow-hidden shrink-0 relative">
                                        <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        <div className="absolute inset-0 bg-gnathos-primary/10 group-hover:bg-transparent transition-colors" />
                                    </div>
                                    <div className="p-3 sm:p-4 flex-grow">
                                        <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-800 group-hover:text-gnathos-primary transition-colors leading-tight">{item.title}</h3>
                                    </div>
                                    <div className="pr-3 sm:pr-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0">
                                        <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 text-gnathos-primary" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="text-center mt-6 sm:mt-8">
                        <Link to="/contact" className="w-full sm:w-auto inline-block">
                            <Button className="w-full sm:w-auto bg-[#002b2a] hover:bg-[#001817] text-white text-base sm:text-lg md:text-xl font-bold rounded-full px-8 sm:px-10 py-5 sm:py-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-3 mx-auto">
                                <span className="bg-gnathos-primary text-white p-1 rounded-full"><Phone className="w-4 h-4 fill-current" /></span>
                                Book An Appointment
                            </Button>
                        </Link>
                    </div>
                </div>
            </section> */}





            {/* Feature Split Section */}


            {/* Grand Finale: Integrated CTA & Locations Section */}
            <section className="py-20 sm:py-24 md:py-32 relative overflow-hidden bg-[#001817]">
                {/* Unified Premium Background */}
                <div className="absolute inset-0">
                    <img
                        src="GNA Dental/homepage2/hm.png"
                        alt="Gnathos Dental Architecture"
                        className="w-full h-full object-cover opacity-40 transform scale-105 group-hover:scale-100 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#001817] via-[#001817]/90 to-[#001817]/80"></div>
                </div>

                {/* Pulsing Atmosphere */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-gnathos-primary/10 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)]"
                    >
                        <div className="grid lg:grid-cols-2 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-white/10">

                            {/* Left Side: The Call to Action */}
                            <div className="p-8 sm:p-12 md:p-16 flex flex-col justify-center text-center lg:text-left relative group">
                                <div className="absolute inset-0 bg-gradient-to-br from-gnathos-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                                <div className="relative z-10">
                                    <Badge className="bg-gnathos-primary/20 text-gnathos-primary border border-gnathos-primary/30 mb-6 px-4 py-1.5 text-xs font-bold tracking-widest uppercase rounded-full">
                                        Your Transformation Awaits
                                    </Badge>

                                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 leading-[1.1] tracking-tight">
                                        Ready for the <br className="hidden xl:block" />
                                        <span className="text-gnathos-primary bg-clip-text text-transparent bg-gradient-to-r from-gnathos-primary to-emerald-400">Perfect Smile?</span>
                                    </h2>

                                    <p className="text-lg sm:text-xl text-gray-300 mb-10 font-medium leading-relaxed">
                                        Join <span className="text-white font-bold">10,000+</span> happy patients who trust our world-class specialists in Hyderabad.
                                    </p>

                                    <div className="flex flex-col sm:flex-row gap-5 mb-12">
                                        <Link to="/contact" className="flex-1">
                                            <Button className="w-full bg-gnathos-primary hover:bg-emerald-500 text-[#001817] font-black rounded-2xl h-16 text-lg uppercase tracking-wider shadow-2xl hover:shadow-gnathos-primary/30 transition-all hover:scale-105 active:scale-95">
                                                Book Now
                                            </Button>
                                        </Link>
                                        <a href="tel:+919955708885" className="flex-1">
                                            <Button className="w-full border-2 border-white/20 bg-white/5 hover:bg-white/10 text-white rounded-2xl h-16 text-lg font-bold flex items-center justify-center gap-3 transition-all">
                                                <Phone className="w-6 h-6" />
                                                <span>Call Today</span>
                                            </Button>
                                        </a>
                                    </div>

                                    {/* Trust Metrics */}
                                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 pt-8 border-t border-white/10">
                                        <div className="flex items-center gap-3">
                                            <div className="flex -space-x-3">
                                                {[1, 2, 3].map((i) => (
                                                    <img key={i} src={`https://i.pravatar.cc/100?img=${i + 20}`} className="w-10 h-10 rounded-full border-2 border-[#001817] shadow-lg" alt="Patient" />
                                                ))}
                                            </div>
                                            <p className="text-sm text-gray-400 leading-tight">
                                                <span className="text-white font-bold block">4.9/5 Rating</span>
                                                by Google Reviews
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side: The Destination */}
                            <div className="p-8 sm:p-12 md:p-16 bg-white/[0.02] relative overflow-hidden group/loc">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-gnathos-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>

                                <div className="relative z-10 space-y-10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gnathos-primary/20 rounded-2xl flex items-center justify-center border border-gnathos-primary/30">
                                            <MapPin className="w-6 h-6 text-gnathos-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-3xl font-black text-white tracking-tight">Visit Us</h3>
                                            <p className="text-gnathos-primary font-bold uppercase tracking-widest text-xs">Hyderabad Headquarters</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h4 className="text-2xl font-bold text-white">Hitech City</h4>
                                        <p className="text-lg text-gray-400 leading-relaxed">
                                            Care Hospital, Near Cyberabad Police Commissionerate,<br />
                                            Jayabheri Pine Valley, Hyderabad, 500032
                                        </p>

                                        <div className="flex items-center gap-3 text-white/80 py-2">
                                            <Clock className="w-5 h-5 text-gnathos-primary" />
                                            <span className="text-sm font-medium">Mon - Sat: 10:00 AM - 08:00 PM</span>
                                        </div>
                                    </div>

                                    {/* Amenities Row */}
                                    <div className="grid grid-cols-3 gap-3">
                                        {[
                                            { icon: Users, label: "Valet" },
                                            { icon: Shield, label: "Secure" },
                                            { icon: CheckCircle, label: "Accessible" }
                                        ].map((item, idx) => (
                                            <div key={idx} className="bg-white/5 rounded-2xl p-4 flex flex-col items-center gap-2 border border-white/5 hover:bg-white/10 transition-colors">
                                                <item.icon className="w-5 h-5 text-gnathos-primary" />
                                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{item.label}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-4">
                                        <Link to="/contact">
                                            <Button className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl h-14 font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 transition-all">
                                                <Navigation2 className="w-4 h-4 text-gnathos-primary" />
                                                Get Directions
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </motion.div>
                </div>
            </section>





            <FAQ items={faqItems} />
        </div >
    );
};

export default Homepage2;