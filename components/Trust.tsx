import React from 'react';
import Image from 'next/image';

export default function Trust() {
  const brands = [
    { name: 'TechCrunch', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/TechCrunch_logo.svg/2560px-TechCrunch_logo.svg.png' },
    { name: 'The Verge', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/The_Verge_logo.svg/1200px-The_Verge_logo.svg.png' },
    { name: 'Wired', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Wired_logo.svg/1200px-Wired_logo.svg.png' },
    { name: 'Engadget', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Engadget_logo.svg/1200px-Engadget_logo.svg.png' }
  ];
  
  return (
    <section className="py-12 px-6 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-gray-600 mb-8">Trusted by over 50,000 music enthusiasts</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {brands.map((brand, index) => (
            <div key={index} className="relative h-12 w-32 opacity-60 hover:opacity-100 transition-opacity">
              <div className="text-gray-500 font-semibold text-sm md:text-base">
                {brand.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

