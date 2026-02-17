import { Award, Users, Calendar } from 'lucide-react';

export default function About() {
  const stats = [
    {
      icon: Users,
      number: '500+',
      label: 'Happy Customers',
    },
    {
      icon: Calendar,
      number: '2018',
      label: 'Established',
    },
    {
      icon: Award,
      number: '100%',
      label: 'Quality Assured',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-sm font-semibold text-amber-600 tracking-widest uppercase mb-4">
              About Us
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Transform Your Space Into Something Special
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Delta Decor is a trusted interior design studio in Chennai since
              2018 with 500+ happy customers. We transform ordinary spaces into
              elegant, functional, and inspiring environments.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our designs balance beauty, comfort, and purpose with attention to
              detail and excellence. Every project is a unique story, crafted
              with passion and precision.
            </p>

            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-amber-100 rounded-full mb-3">
                    <stat.icon className="text-amber-600" size={24} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Interior Design"
                  className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                />
                <img
                  src="https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Living Room"
                  className="rounded-lg shadow-lg w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Bedroom Design"
                  className="rounded-lg shadow-lg w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                />
                <img
                  src="https://images.pexels.com/photos/2343468/pexels-photo-2343468.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Kitchen Design"
                  className="rounded-lg shadow-lg w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
