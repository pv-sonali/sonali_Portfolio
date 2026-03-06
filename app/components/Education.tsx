'use client';

import { useEffect, useRef, useState } from 'react';

export default function Education() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const education = {
    degree: 'Bachelor of Technology (BTech)',
    institution: 'The Apollo University',
    year: '2024 – 2028',
    status: 'Currently in Second Year',
    description: 'Pursuing BTech with a focus on Computer Science and Engineering, specializing in full-stack web development and software engineering.',
    achievements: [
      'Strong academic performance',
      'Active participation in coding competitions',
      'Member of technical clubs and societies',
      'Continuous learning and project development'
    ]
  };

  return (
    <section
      id="education"
      ref={sectionRef}
      className="py-20 px-6 bg-black/20"
    >
      <div className="container mx-auto max-w-4xl">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#00F5FF] to-[#FF00E5] bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00F5FF] to-[#FF00E5] mx-auto rounded-full"></div>
        </div>

        <div
          className={`relative transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00F5FF] via-[#FF00E5] to-[#FF00E5]"></div>

          {/* Education Card */}
          <div className="relative flex justify-center">
            {/* Timeline Dot */}
            <div className="absolute left-1/2 transform -translate-x-1/2 -top-3 w-6 h-6 rounded-full bg-gradient-to-r from-[#00F5FF] to-[#FF00E5] border-4 border-[#0A0A0A] glow"></div>

            <div className="w-full max-w-2xl pt-8">
              <div className="glass p-8 rounded-2xl hover:shadow-2xl hover:shadow-[#00F5FF]/20 transition-all hover:scale-105">
                {/* Year Badge */}
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-[#00F5FF] to-[#FF00E5] rounded-full text-sm font-semibold mb-4">
                  {education.year}
                </div>

                <h3 className="text-2xl font-bold mb-2 text-[#00F5FF]">
                  {education.degree}
                </h3>

                <p className="text-xl text-[#FF00E5] mb-2">
                  {education.institution}
                </p>

                <p className="text-[#00F5FF] font-semibold mb-4">
                  📚 {education.status}
                </p>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {education.description}
                </p>

                {/* Achievements */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-[#FF00E5]">Highlights:</h4>
                  {education.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-[#00F5FF] mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-300">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-3 w-6 h-6">
              <div className="w-full h-full rounded-full bg-[#FF00E5] border-4 border-[#0A0A0A] animate-pulse"></div>
            </div>
          </div>

          {/* Additional Info Card */}
          <div
            className={`mt-12 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="glass p-6 rounded-2xl text-center">
              <p className="text-gray-300 text-lg">
                🎓 Currently building a strong foundation in{' '}
                <span className="text-[#00F5FF] font-semibold">
                  Computer Science & Engineering
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
