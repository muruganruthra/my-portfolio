import { useEffect, useState } from 'react';
import AboutImg from '../assets/About (2).png';
import './About.css'; // Make sure to include this file for custom styles
import React from 'react';

export default function About() {
    const config = {
        line1: 'Hi, My name is Ruthramurugan. I am a Machine Learning and Deep Learning enthusiast with a passion for Front-End web development.',
        line2: 'I specialize in creating responsive and dynamic web applications using technologies like React.js, Redux, Tailwind CSS, and Bootstrap.',
        line3: 'In addition to web development, I have experience working with Machine Learning algorithms, Deep Learning models, and applying them to solve real-world problems.'
    }

    const [spin, setSpin] = useState(false);

    // Trigger the spin animation every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setSpin(true);
            setTimeout(() => setSpin(false), 1000); // Spin duration 1 second
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className='flex flex-col md:flex-row bg-secondary px-5' id='about'>
            {/* Text Content on the Left */}
            <div className='md:w-1/2 flex justify-center'>
  <div className='flex flex-col justify-center text-white'>
    <h1 className="text-6xl font-bold mb-5 inline-block border-b-4 border-sky-500" style={{ width: 'fit-content' }}>
      About Me
    </h1>
    <p className="pb-5 text-large">{config.line1}</p>
    <p className="pb-5 text-large">{config.line2}</p>
    <p className="pb-5 text-large">{config.line3}</p>
  </div>
</div>
            {/* Image on the Right */}
            <div className='py-5 md:w-1/2 flex justify-center md:justify-start'>
                <img
                    src={AboutImg}
                    alt="About Me Image"
                    className={`transition-transform ${spin ? 'spin' : ''}`} // Apply spin class when needed
                />
            </div>
        </section>
    );
}