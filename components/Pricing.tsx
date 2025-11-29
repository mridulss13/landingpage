import React from 'react';
import Image from 'next/image';

interface PricingPlan {
  label: string;
  price: string;
  buttonText: string;
  buttonVariant: 'default' | 'primary';
  features: string[];
  popular?: boolean;
  image: string;
}

export default function Pricing() {
  const plans: PricingPlan[] = [
    {
      label: 'Perfect for casual listeners',
      price: '$99',
      buttonText: 'Get Started',
      buttonVariant: 'default',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      features: [
        'Active Noise Cancellation',
        '20-hour battery life',
        'Wireless connectivity',
        'Basic EQ settings',
        'Carrying case included'
      ]
    },
    {
      label: 'For serious audiophiles',
      price: '$199',
      buttonText: 'Get Started',
      buttonVariant: 'primary',
      popular: true,
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop',
      features: [
        'Advanced Noise Cancellation',
        '40-hour battery life',
        'Wireless + Wired mode',
        'Premium EQ presets',
        'Hard-shell carrying case',
        'Audio quality settings',
        'Multi-device pairing'
      ]
    },
    {
      label: 'For professionals',
      price: 'Custom',
      buttonText: 'Contact Sales',
      buttonVariant: 'default',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
      features: [
        'All Premium features',
        'Unlimited battery life',
        'Studio-grade audio',
        'Custom EQ profiles',
        'Professional support',
        'API access',
        'Bulk ordering options'
      ]
    }
  ];

  const CheckIcon = () => (
    <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );

  return (
    <section id="pricing" className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600">
            Choose the plan that works best for you. All plans include a 30-day money-back guarantee.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white border rounded-lg overflow-hidden relative hover:shadow-xl transition-shadow ${
                plan.popular
                  ? 'border-blue-600 shadow-lg'
                  : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="relative h-64 w-full">
                <Image
                  src={plan.image}
                  alt={plan.label}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className="p-8">
                <div className="mb-6">
                  <p className="text-gray-600 mb-2">{plan.label}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    {plan.price !== 'Custom' && (
                      <span className="text-gray-600">/one-time</span>
                    )}
                  </div>
                </div>
                
                <button
                  className={`w-full py-3 rounded-lg mb-8 transition-colors ${
                    plan.buttonVariant === 'primary'
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900 border border-gray-300'
                  }`}
                >
                  {plan.buttonText}
                </button>
                
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <CheckIcon />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

