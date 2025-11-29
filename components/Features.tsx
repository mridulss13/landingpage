import React from 'react';
import Image from 'next/image';

interface Feature {
  image: string;
  title: string;
  description: string;
}

export default function Features() {
  const features: Feature[] = [
    {
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&h=400&fit=crop',
      title: 'Lightning Fast Connection',
      description: 'Ultra-low latency wireless connection with advanced Bluetooth 5.3 technology. Seamless pairing in seconds.'
    },
    {
      image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=600&h=400&fit=crop',
      title: 'Smart Noise Cancellation',
      description: 'Active noise cancellation adapts to your environment. Experience studio-quality audio isolation anywhere you go.'
    },
    {
      image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&h=400&fit=crop',
      title: 'Battery Performance',
      description: '40-hour battery life on a single charge. Quick charge gives you 3 hours of playback in just 15 minutes.'
    }
  ];

  return (
    <section id="features" className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Powerful Features for Every Listener
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to experience premium audio quality effortlessly.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48 w-full">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

