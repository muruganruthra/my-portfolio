import React from 'react';
import { AiOutlineMail, AiOutlinePhone, AiOutlineLinkedin, AiOutlineGithub, AiOutlineInstagram } from 'react-icons/ai';
import './Footer.css'; // Add custom styles if needed
import Resume from '../assets/RUTHRAMURUGAN (1).pdf';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark py-10 text-white">
            <div className="container mx-auto px-6">
                {/* Name, Slogan, and Logo */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-6">
                    <div className="mb-6 md:mb-0">
                        <h2 className="text-3xl font-bold">Ruthramurugan</h2>
                        <p className="mt-2">Front-End Developer & Machine Learning Enthusiast</p>
                    </div>
                    {/* Contact Info */}
                    <div>
                        <p className="text-lg">Email: <a href="mailto:muruganruthra125@gmail.com" className="text-sky-400">muruganruthra125@gmail.com</a></p>
                        <p className="text-lg">Phone: <a href="tel:+91 9345660153" className="text-sky-400">+91 9345660153</a></p>
                    </div>
                </div>

                {/* Social Media Links */}
                <div className="flex justify-center md:justify-start space-x-6 mb-6">
                    <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
                        <AiOutlineLinkedin size={32} className="hover:text-sky-400" />
                    </a>
                    <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
                        <AiOutlineGithub size={32} className="hover:text-sky-400" />
                    </a>
                    <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer">
                        <AiOutlineInstagram size={32} className="hover:text-sky-400" />
                    </a>
                </div>

                {/* Quick Links */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6 text-center md:text-left">
                    <div>
                        <h4 className="font-bold text-xl mb-3">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><a href="#about" className="hover:text-sky-400">About Me</a></li>
                            <li><a href="#projects" className="hover:text-sky-400">Projects</a></li>
                            <li><a href="#skills" className="hover:text-sky-400">Skills</a></li>
                            <li><a href="#contact" className="hover:text-sky-400">Contact</a></li>
                        </ul>
                    </div>
                    
                

                    {/* Download Resume */}
                    <div>
                        <h4 className="font-bold text-xl mb-3">Resume</h4>
                        <a 
                            href= {Resume}
                            download 
                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all"
                        >
                            Resume
                        </a>
                    </div>

                    {/* Privacy and Terms */}
                    <div>
                        <h4 className="font-bold text-xl mb-3">Legal</h4>
                        <ul className="space-y-2">
                            <li><a href="/terms" className="hover:text-sky-400">Terms & Conditions</a></li>
                            <li><a href="/privacy" className="hover:text-sky-400">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-700 pt-6 text-center">
                    <p>&copy; {currentYear} TOM. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
}