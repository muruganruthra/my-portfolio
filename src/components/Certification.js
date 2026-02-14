import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Python from '../assets/Python.jpg';
import ML from '../assets/ML.jpg';
import Javascript from '../assets/Javascript.png';
import Chatgpt from '../assets/Chat-Gpt.png';
import DL from '../assets/Deeplearning.jpg';
import Git from '../assets/Git.jpg';
import './Certification.css';

export default function Certification() {
    const [selectedCert, setSelectedCert] = useState(null);
    const [isInView, setIsInView] = useState(false);
    const sectionRef = useRef(null); // Ref to track the Certification section

    const certifications = [
        { title: "Python for DataScience", organization: "Elysium Academy", date: "Apr 2023", certificateUrl: ML },
        { title: "Chat-GPT", organization: "Guvi", date: "Nov 2023", certificateUrl: Chatgpt },
        { title: "Deep Learning", organization: "Infosys Springboard", date: "Aug 2023", certificateUrl: DL },
        { title: "Master in Python Programming", organization: "Elysium Academy", date: "Sep 2022", certificateUrl: Python },
        { title: "Javascript", organization: "Guvi", date: "Nov 2023", certificateUrl: Javascript },
        { title: "Git & Github", organization: "Udemy", date: "June 2024", certificateUrl: Git },
    ];

    // Intersection observer to detect when section is in view
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    setIsInView(entry.isIntersecting); // Update state when section is visible
                });
            },
            { threshold: 0.3 } // Trigger when 30% of the section is visible
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    // Framer Motion animation for page load
    const boxVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: (i) => ({
            opacity: 1,
            scale: 1,
            transition: { delay: i * 0.2, duration: 0.5, ease: "easeOut" },
        }),
        exit: { opacity: 0, scale: 0.8, transition: { duration: 0.5 } },
    };

    return (
        <motion.section
            ref={sectionRef}
            id="certifications"
            className="py-10 bg-primary text-white"
        >
            <div className="text-center mb-5">
                <h1 className="text-3xl md:text-6xl font-bold mb-5 border-b-4 border-blue-500 inline-block">Certifications</h1>
            </div>

            {/* AnimatePresence ensures the animation is triggered when the section is in view */}
            <AnimatePresence>
                {isInView && (
                    <motion.div
                        className="certifications-grid max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 lg:gap-12"
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={index}
                                className="relative overflow-hidden group h-[300px] rounded-lg bg-cover bg-center shadow-md p-5 flex flex-col items-center text-center"
                                style={{ backgroundImage: `url(${cert.certificateUrl})` }}
                                custom={index} // Pass index to delay the animation for each box
                                variants={boxVariants} // Applying zoom-out animation on scroll into view
                                whileHover={{ scale: 1.05 }}  // Retain hover effect
                            >
                                <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col justify-center items-center p-4 rounded-lg">
                                    <h2 className="text-2xl font-semibold mb-3">{cert.title}</h2>
                                    <p className="text-sm md:text-lg">{cert.organization}</p>
                                    <p className="text-xs md:text-sm mb-4">{cert.date}</p>
                                    <button
                                        onClick={() => setSelectedCert(cert.certificateUrl)}
                                        className="btn bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                                    >
                                        View Certificate
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Modal for Viewing Certificate */}
            {selectedCert && (
                <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-70 z-50">
                    <div className="relative bg-white p-5 rounded-lg max-w-lg">
                        <button
                            className="absolute top-2 right-2 text-gray-600 hover:text-black"
                            onClick={() => setSelectedCert(null)}
                        >
                            &times;
                        </button>
                        <img src={selectedCert} alt="Certificate" className="max-w-full h-auto" />
                    </div>
                </div>
            )}
        </motion.section>
    );
}