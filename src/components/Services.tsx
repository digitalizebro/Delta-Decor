import { Home, Utensils, Sofa, BedDouble, Ruler, Wrench } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Home,
      title: 'Residential Interiors',
      description:
        'Complete home interior solutions tailored to your lifestyle and preferences.',
    },
    {
      icon: Utensils,
      title: 'Modular Kitchen',
      description:
        'Functional and stylish kitchen designs with smart storage solutions.',
    },
    {
      icon: Sofa,
      title: 'Living Room Design',
      description:
        'Create a welcoming space where memories are made with family and friends.',
    },
    {
      icon: BedDouble,
      title: 'Bedroom Design',
      description:
        'Comfortable and serene bedroom spaces designed for perfect relaxation.',
    },
    {
      icon: Ruler,
      title: 'Space Planning',
      description:
        'Optimize your space utilization with smart planning and layout designs.',
    },
    {
      icon: Wrench,
      title: 'Renovation',
      description:
        'Transform your existing space with our expert renovation services.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-amber-600 tracking-widest uppercase mb-4">
            Our Services
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What We Offer
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From concept to completion, we provide comprehensive interior design
            services for every space in your home.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="w-16 h-16 bg-amber-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors duration-300">
                <service.icon
                  className="text-amber-600 group-hover:text-white transition-colors duration-300"
                  size={32}
                />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h4>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
