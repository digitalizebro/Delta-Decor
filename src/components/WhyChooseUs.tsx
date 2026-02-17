import { CheckCircle2, Clock, Palette, Package } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: CheckCircle2,
      title: '500+ Projects',
      description:
        'Successfully completed over 500 interior design projects across Chennai with exceptional results.',
    },
    {
      icon: Clock,
      title: 'On-time Delivery',
      description:
        'We value your time. Our projects are completed within the agreed timeline without compromising quality.',
    },
    {
      icon: Palette,
      title: 'Custom Designs',
      description:
        'Every design is unique and tailored to reflect your personal style and requirements.',
    },
    {
      icon: Package,
      title: 'Quality Materials',
      description:
        'We use only premium quality materials to ensure durability and elegance in every project.',
    },
  ];

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-amber-400 tracking-widest uppercase mb-4">
            Why Choose Us
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-4">
            What Makes Us Different
          </h3>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            We combine expertise, creativity, and commitment to deliver
            exceptional interior design experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-600 rounded-full mb-6 group-hover:bg-amber-500 transition-colors duration-300 group-hover:scale-110">
                <feature.icon size={36} />
              </div>
              <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-amber-600 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Space?
          </h3>
          <p className="text-xl mb-8 text-amber-50">
            Get a free consultation and bring your dream interior to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919790461045"
              className="bg-white text-amber-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors duration-300 font-semibold text-lg shadow-xl hover:scale-105 transform"
            >
              Call: +91 97904 61045
            </a>
            <a
              href="https://wa.me/919790461045"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-4 rounded-full hover:bg-green-600 transition-colors duration-300 font-semibold text-lg shadow-xl hover:scale-105 transform"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
