import React, { useState } from 'react';
import emailjs from 'emailjs-com';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Use EmailJS to send the form data
        emailjs.send(
            'service_olnaax7', // Replace with your EmailJS service ID
            'template_8pzuiqq', // Replace with your EmailJS template ID
            {
                name: formData.name,
                email: formData.email,
                message: formData.message,
            },
            'rtrc8LzZVbpPAirm4' // Replace with your EmailJS user ID
        )
        .then((result) => {
            console.log('Email successfully sent!', result.text);
            alert('Message sent successfully!');
        }, (error) => {
            console.log('Failed to send email.', error.text);
            alert('Failed to send message.');
        });

        // Clear the form after submission
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id='contact' className='flex flex-col bg-primary px-5 py-32 text-white'>
            <div className='flex flex-col items-center text-center'>
                <h1 className='text-4xl border-b-4 border-sky-500 mb-5 w-fit font-bold'>Contact</h1>
                <p className='pb-5'>If you want to discuss more in detail, please fill out the form below.</p>
            </div>

            {/* Contact Form */}
            <div className='flex flex-col items-center mt-10'>
                <form className='w-full max-w-lg space-y-6' onSubmit={handleSubmit}>
                    <div className='w-full'>
                        <label className='block text-sm font-bold mb-2' htmlFor='name'>Name</label>
                        <input
                            className='w-full px-4 py-3 text-black bg-white rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary'
                            type='text'
                            id='name'
                            name='name'
                            value={formData.name}
                            onChange={handleChange}
                            placeholder='Enter your name'
                            required
                        />
                    </div>
                    <div className='w-full'>
                        <label className='block text-sm font-bold mb-2' htmlFor='email'>Email</label>
                        <input
                            className='w-full px-4 py-3 text-black bg-white rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary'
                            type='email'
                            id='email'
                            name='email'
                            value={formData.email}
                            onChange={handleChange}
                            placeholder='Enter your email'
                            required
                        />
                    </div>
                    <div className='w-full'>
                        <label className='block text-sm font-bold mb-2' htmlFor='message'>Message</label>
                        <textarea
                            className='w-full px-4 py-3 text-black bg-white rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary'
                            id='message'
                            name='message'
                            rows='5'
                            value={formData.message}
                            onChange={handleChange}
                            placeholder='Write your message...'
                            required
                        ></textarea>
                    </div>
                    <div className='flex justify-center'>
                        <button
                            className='bg-secondary text-white font-bold py-2 px-4 rounded transform hover:scale-105 transition-transform duration-300 ease-in-out hover:bg-sky-500'
                            type='submit'
                        >
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}