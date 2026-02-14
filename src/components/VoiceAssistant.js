import React, { useState, useEffect } from 'react';
import { AiOutlineAudio } from 'react-icons/ai'; // Icon for voice assistant
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import HeroSection from './Hero.js'; // Assuming this is the file where your Hero content is.

export default function Hero() {
    const [listening, setListening] = useState(false); // State to track if listening is active
    const [showHero, setShowHero] = useState(false);  // State to control when to show Hero section
    const { transcript, resetTranscript } = useSpeechRecognition();

    // Function to start and stop voice recognition
    const toggleListening = () => {
        if (listening) {
            SpeechRecognition.stopListening();
        } else {
            SpeechRecognition.startListening({ continuous: true });
        }
        setListening(!listening);
    };

    // Automatically show the Hero page after 5 seconds, or if the user clicks the button
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowHero(true);
        }, 5000); // Show Hero section after 5 seconds

        return () => clearTimeout(timer);
    }, []);

    // Manually trigger Hero section when voice button is clicked
    const handleVoiceButtonClick = () => {
        toggleListening();
        setTimeout(() => {
            setShowHero(true); // Show the Hero page
        }, 1000); // Add a delay to ensure the animation looks smooth
    };

    return (
        <>
            {/* Voice Assistant Fullscreen */}
            {!showHero && (
                <section className="hero-section bg-primary text-white h-screen flex items-center justify-center">
                    <div className="container mx-auto text-center">
                        <h1 className="text-4xl md:text-6xl font-bold mb-5">Voice Assistant Activated</h1>
                        <p>Click the button to start voice commands</p>
                        
                        {/* Voice Command Button */}
                        <div className="relative">
                            <button
                                onClick={handleVoiceButtonClick}
                                className={`bg-blue-500 p-4 rounded-full shadow-md hover:shadow-lg transition transform duration-200 ${listening ? 'animate-pulse' : ''}`}
                                style={{ marginTop: '20px' }}
                            >
                                <AiOutlineAudio size={30} className="text-white" />
                            </button>
                        </div>

                        {/* Optionally display the transcript */}
                        {listening && (
                            <div className="mt-5 p-2 bg-gray-200 text-black rounded-md">
                                <p>Listening for commands...</p>
                                <p>{transcript}</p>
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Hero Section (appears after 5 seconds or on button click) */}
            {showHero && <HeroSection />}
        </>
    );
}