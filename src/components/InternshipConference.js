import React, { useState } from 'react';
import internshipBg from '../assets/Shias_intern.jpg'; // Example image for internship
import conferenceBg from '../assets/aws_summit.jpeg'; // Example image for conference
import internshipCert from '../assets/Shias_intern.jpg'; // Example certificate image for internship
import conferenceCert from '../assets/aws_summit.jpeg'; // Example certificate image for conference

export default function InternshipAndConference() {
  const [selectedCert, setSelectedCert] = useState(null);

  const items = [
    {
      title: 'Internship',
      description: 'Completed internships at renowned tech companies...',
      backgroundImage: internshipBg,
      certificate: internshipCert
    },
    {
      title: 'Conference',
      description: 'Attended multiple conferences on technology and innovation...',
      backgroundImage: conferenceBg,
      certificate: conferenceCert
    }
  ];

  return (
    <section id='internship-conference' className="flex flex-col py-20 px-5 justify-center bg-primary text-white">
      <div className="w-full max-w-[1200px] mx-auto">
        <div className="flex flex-col px-10 py-5 text-center">
          <h1 className="text-4xl border-b-4 border-sky-500 mb-5 w-[300px] font-bold mx-auto">Intern & Conference</h1>
          <p>Explore my experiences during internships and conferences.</p>
        </div>
      </div>
      <div className="w-full max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row px-10 gap-5 justify-center">
          {items.map((item) => (
            <div 
              key={item.title} // Unique key for each item
              className='relative overflow-hidden group flex-1 h-[300px] rounded-lg transition-transform duration-500 transform hover:scale-95'
              style={{ backgroundImage: `url(${item.backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div className='flex flex-col justify-center items-center h-full bg-black bg-opacity-60'>
                <h2 className='text-3xl font-bold mb-3'>{item.title}</h2>
                <p className='text-center px-5 mb-3'>{item.description}</p>
                <button 
                  onClick={() => setSelectedCert(item.certificate)}
                  className='btn ripple bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>
                  View Certificate
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for Viewing Certificate */}
      {selectedCert && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-70">
          <div className="relative bg-white p-5 rounded-lg max-w-lg">
            <button 
              className="absolute top-2 right-2 text-gray-600 hover:text-black"
              onClick={() => setSelectedCert(null)}>
              &times;
            </button>
            <img src={selectedCert} alt="Certificate" className="max-w-full h-auto" />
          </div>
        </div>
      )}
    </section>
  );
}