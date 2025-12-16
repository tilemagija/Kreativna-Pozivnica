import React from 'react';
import { PenTool, Scissors, Mail } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      icon: <PenTool className="w-8 h-8 text-lavender" />,
      title: "Уникатан Дизајн",
      description: "Почињемо од празног платна. Ваша прича, боје и атмосфера преточени у јединствен визуелни идентитет."
    },
    {
      icon: <Scissors className="w-8 h-8 text-teal" />,
      title: "Ручна Израда",
      description: "Ми преузимамо захтеван део. Везивање машни, воштани печати и паковање коверти - све радимо ручно у нашем студију."
    },
    {
      icon: <Mail className="w-8 h-8 text-dark-green" />,
      title: "Слање Поштом",
      description: "Прескочите одлазак у пошту. Нудимо комплетно адресирање и слање, како бисте ви могли да уживате."
    }
  ];

  return (
    <section id="services" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-dark-green mb-4">Шта Радимо</h2>
          <div className="w-24 h-1 bg-teal mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-transparent hover:border-lavender/30">
              <div className="bg-cream w-16 h-16 rounded-full flex items-center justify-center mb-6">
                {s.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-dark-green mb-3">{s.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};