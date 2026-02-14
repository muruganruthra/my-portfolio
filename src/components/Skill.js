import React, { useEffect, useState } from 'react';
import './Skill.css'; // Custom CSS for animations

export default function Skills() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const skills = [
        { name: "Python", level: "Expert", percentage: 90 },
        { name: "Machine Learning", level: "Advanced", percentage: 80 },
        { name: "Deep Learning", level: "Intermediate", percentage: 80 },
        { name: "React.js", level: "Intermediate", percentage: 70 },
        { name: "HTML & CSS", level: "Intermediate", percentage: 70 },
        { name: "JavaScript", level: "Advanced", percentage: 85 },
    ];

    const totalSkills = skills.length;

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSkills);
    };

    const handlePrevious = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSkills) % totalSkills);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            handleNext(); // Automatically change skills every 3 seconds
        }, 3000);

        return () => clearInterval(interval); // Cleanup on component unmount
    }, []);

    const getLeftIndex = () => (currentIndex - 1 + totalSkills) % totalSkills;
    const getRightIndex = () => (currentIndex + 1) % totalSkills;

    return (
        <section id="skills" className="relative py-10 bg-white text-black overflow-hidden">
            <div className="text-center relative z-10 mb-5">
                <h1 className="text-3xl md:text-6xl font-bold mb-5 border-b-4 border-blue-500 inline-block">Skills</h1>
            </div>

            <div className="skills-slider-container flex justify-center items-center">
                {/* Skill Box - Previous (Blurry Left) */}
                <div className="skill-box blur-box floating">
                    <h2 className="text-2xl font-semibold">{skills[getLeftIndex()].name}</h2>
                    <p className="text-lg">{skills[getLeftIndex()].level}</p>
                    <div className="w-full mt-2">
                        <div className="bg-gray-200 rounded-full h-4">
                            <div className="bg-green-500 h-full rounded-full" style={{ width: `${skills[getLeftIndex()].percentage}%` }}></div>
                        </div>
                    </div>
                    <span className="mt-2 text-green-500 text-lg font-semibold">{skills[getLeftIndex()].percentage}%</span>
                </div>

                {/* Left Arrow */}
                <div className="arrow left-arrow" onClick={handlePrevious}>
                    &#9664;
                </div>

                {/* Skill Box - Current */}
                <div className="skill-box focus-box floating">
                    <h2 className="text-2xl font-semibold">{skills[currentIndex].name}</h2>
                    <p className="text-lg">{skills[currentIndex].level}</p>
                    <div className="w-full mt-2">
                        <div className="bg-gray-200 rounded-full h-4">
                            <div className="bg-green-500 h-full rounded-full" style={{ width: `${skills[currentIndex].percentage}%` }}></div>
                        </div>
                    </div>
                    <span className="mt-2 text-green-500 text-lg font-semibold">{skills[currentIndex].percentage}%</span>
                </div>

                {/* Right Arrow */}
                <div className="arrow right-arrow" onClick={handleNext}>
                    &#9654;
                </div>

                {/* Skill Box - Next (Blurry Right) */}
                <div className="skill-box blur-box floating">
                    <h2 className="text-2xl font-semibold">{skills[getRightIndex()].name}</h2>
                    <p className="text-lg">{skills[getRightIndex()].level}</p>
                    <div className="w-full mt-2">
                        <div className="bg-gray-200 rounded-full h-4">
                            <div className="bg-green-500 h-full rounded-full" style={{ width: `${skills[getRightIndex()].percentage}%` }}></div>
                        </div>
                    </div>
                    <span className="mt-2 text-green-500 text-lg font-semibold">{skills[getRightIndex()].percentage}%</span>
                </div>
            </div>
        </section>
    );
}