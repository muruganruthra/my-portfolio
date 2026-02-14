import HeroImg from '../assets/Hero.png';
import { AiOutlineLinkedin, AiOutlineInstagram } from "react-icons/ai";
import { FiPhone, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import Resume from '../assets/RUTHRAMURUGAN (1).pdf';

export default function Hero({ userName }) {
    const [subtitle, setSubtitle] = useState("I'm a Front-End developer and Designer");
    const [fadeIn, setFadeIn] = useState(true);

    const config = {
        contact: {
            phone: '+91 9345660153',
            email: 'muruganruthra125@gmail.com',
            whatsapp: '+91 9345660153',
            instagram: 'https://www.instagram.com/yourusername',
        },
        social: {
            linkedin: 'https://in.linkedin.com/company/jvl-code',
        },
    };

    // Alternate between two subtitles every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setFadeIn(false);
            setTimeout(() => {
                setSubtitle(prevSubtitle =>
                    prevSubtitle === "I'm a Front-End developer and Designer"
                        ? 'Machine Learning Enthusiast'
                        : "I'm a Front-End developer and Designer"
                );
                setFadeIn(true);
            }, 500);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.section
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 1, y: 0 }}
            transition={{ duration: 0 }}
            className='flex flex-col px-5 py-20 bg-primary justify-center items-center w-full pt-0 lg:pt-0'
            style={{ marginTop: 0 }} // Ensure no top margin
        >
            {/* Main Hero Content */}
            <div className='flex flex-col md:flex-row justify-center items-center md:space-x-6 w-full'>
                {/* Hero Image */}
                <div className='md:w-1/3 flex justify-center md:justify-end'>
                    <motion.img
                        src={HeroImg}
                        alt="Hero Image"
                        className="transform transition-transform duration-300 hover:scale-105"
                        style={{
                            width: '500px',
                            height: 'auto',
                        }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                    />
                </div>

                {/* Hero Text & Icons */}
                <div className='md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left md:ml-4'>
                    <motion.h1
                        className='text-white text-6xl lg:text-8xl font-hero-font leading-tight'
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        Hi, <br /> I'm Ruthramurugan{' '}
                        <motion.p
                            className={`text-2xl lg:text-4xl mt-4 transition-opacity duration-500 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: fadeIn ? 1 : 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            {subtitle}
                        </motion.p>
                    </motion.h1>

                    {/* Contact Icons */}
                    <motion.div
                        className='flex items-center py-6 space-x-4'
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        <a href={`tel:${config.contact.phone}`} className='text-white'>
                            <FiPhone size={40} className='hover:text-orange-500 cursor-pointer transform transition-transform duration-200 hover:scale-110' />
                        </a>
                        <a href={`mailto:${config.contact.email}`} className='text-white'>
                            <FiMail size={40} className='hover:text-orange-500 cursor-pointer transform transition-transform duration-200 hover:scale-110' />
                        </a>
                        <a href={`https://wa.me/${config.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className='text-white'>
                            <FaWhatsapp size={40} className='hover:text-orange-500 cursor-pointer transform transition-transform duration-200 hover:scale-110' />
                        </a>
                        <a href={config.contact.instagram} target="_blank" rel="noopener noreferrer" className='text-white'>
                            <AiOutlineInstagram size={40} className='hover:text-orange-500 cursor-pointer transform transition-transform duration-200 hover:scale-110' />
                        </a>
                        <a href={config.social.linkedin} target="_blank" rel="noopener noreferrer" className='text-white'>
                            <AiOutlineLinkedin size={40} className='hover:text-orange-500 cursor-pointer transform transition-transform duration-200 hover:scale-110' />
                        </a>
                        <a 
                            href={Resume} 
                            download 
                            className='bg-green-500 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition duration-300 transform hover:scale-110'
                        >
                            Resume
                        </a>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}