import websiteImg1 from '../assets/ecommerce-websites.jpg';
import websiteImg2 from '../assets/food-ecommerce.jpg';
import websiteImg3 from '../assets/website-blog.jpg';
import React, { useState } from 'react';

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState(null); // State to track the selected project

    const config = {
        projects : [
            {
                image: websiteImg1,
                description: 'A Ecommerce Website. Built with MERN Stack.',
                details: 'This is an E-commerce website built using the MERN stack (MongoDB, Express.js, React, Node.js). It offers a seamless shopping experience with secure payment gateways and user authentication. The project emphasizes responsiveness and performance optimization.',
                link: 'https://github.com/jvlcode/jvlcart'
            },
            {
                image: websiteImg2,
                description: 'Food Ecommerce website like Swiggy, Built with Angular & .Net',
                details: 'This project is a Food E-commerce platform similar to Swiggy, developed using Angular on the front-end and .NET for the back-end. It includes features like real-time order tracking, user authentication, and a dynamic food menu with ratings.',
                link: 'https://github.com/jvlcode/food'
            },
            {
                image: websiteImg3,
                description: 'Basic Blog Website. Built with Next JS and MongoDB',
                details: 'A basic blogging platform developed using Next.js and MongoDB. It allows users to create, edit, and delete blog posts, as well as comment on and like posts. It’s a simple and lightweight project ideal for personal blogging.',
                link: 'https://github.com/jvlcode/blog'
            }
        ]
    }

    const handleProjectClick = (project) => {
        setSelectedProject(project); // Set the selected project when "Click Here!" is clicked
    }

    return (
        <section id='projects' className="flex flex-col py-20 px-5 justify-center bg-primary text-white">
            <div className="w-full max-w-[1200px] mx-auto">
                <div className="flex flex-col px-10 py-5 text-center">
                    <h1 className="text-4xl border-b-4 border-sky-500 border-secondary mb-5 w-[150px] font-bold mx-auto">Projects</h1>
                    <p>These are some of my best projects. I have built these with React, MERN, and vanilla CSS. Check them out.</p>
                </div>
            </div>
            <div className="w-full max-w-[1200px] mx-auto">
                <div className='flex flex-col md:flex-row px-10 gap-5 justify-center'>
                    {config.projects.map((project) => (
                        <div key={project.description} className='relative overflow-hidden group'>
                            <img className='h-[200px] w-[500px] rounded-lg' src={project.image} alt="project"/>
                            <div className='project-desc'>
                                <p className='text-center px-5 py-5'>{project.description}</p>
                                <div className='flex justify-center'>
                                    <button 
                                        className='btn ripple'
                                        onClick={() => handleProjectClick(project)} // Trigger project detail view
                                    >
                                        Click Here!
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedProject && (
                <div className="w-full max-w-[1200px] mx-auto mt-10 p-5 bg-secondary text-white rounded-lg">
                    <h2 className="text-3xl font-bold mb-3">{selectedProject.description}</h2>
                    <p>{selectedProject.details}</p>
                    <button 
                        className='mt-5 btn ripple' 
                        onClick={() => setSelectedProject(null)} // Close details view
                    >
                        Close Details
                    </button>
                </div>
            )}
        </section>
    );
}