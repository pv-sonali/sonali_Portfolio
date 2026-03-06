'use client';

import { useEffect, useRef, useState } from 'react';

export default function About() {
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

  const skills = {
    'Programming Languages': ['Java', 'Python', 'C++'],
    'Frontend': ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind', 'Flutter'],
    'Backend': ['Node.js', 'Express', 'Firebase'],
    'Database': ['MongoDB', 'MySQL'],
  };

  const highlights = [
    { icon: '🎯', text: 'Strong problem-solving abilities' },
    { icon: '🤝', text: 'Excellent team collaboration' },
    { icon: '💡', text: 'Quick learner with passion for innovation' },
    { icon: '🚀', text: 'Focused on writing clean, efficient code' },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="bg-gradient-to-r from-[#00F5FF] to-[#FF00E5] bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00F5FF] to-[#FF00E5] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - Professional Summary */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 text-[#00F5FF]">Who I Am</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                My journey into development started with curiosity — the curiosity to understand 
                how the websites and applications we use every day actually work.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                Today, as a second-year BTech student at The Apollo University, I focus on 
                full-stack development, building scalable applications and exploring modern 
                technologies that power the web.
              </p>
              <p className="text-gray-300 leading-relaxed">
                What excites me most is the process of turning an idea into something real — 
                a product that people can interact with, use, and benefit from. I believe 
                great software is not just functional, but thoughtful, intuitive, and impactful.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 gap-4">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="glass p-4 rounded-xl hover:bg-white/10 transition-smooth"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{highlight.icon}</span>
                    <p className="text-gray-300">{highlight.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Skills */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6 text-[#00F5FF]">Technical Skills</h3>
              
              <div className="space-y-6">
                {Object.entries(skills).map(([category, items]) => (
                  <div key={category}>
                    <h4 className="text-lg font-semibold mb-3 text-[#FF00E5]">
                      {category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span
                          key={skill}
                          className="px-4 py-2 bg-gradient-to-r from-[#00F5FF]/20 to-[#FF00E5]/20 rounded-full text-sm border border-[#00F5FF]/30 hover:border-[#00F5FF]/60 transition-smooth hover:scale-105"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Card */}
            <div className="grid grid-cols-3 gap-4">
              <div className="glass p-4 rounded-xl text-center hover:scale-105 transition-smooth">
                <p className="text-3xl font-bold text-[#00F5FF]">2+</p>
                <p className="text-sm text-gray-400">Years Learning</p>
              </div>
              <div className="glass p-4 rounded-xl text-center hover:scale-105 transition-smooth">
                <p className="text-3xl font-bold text-[#00F5FF]">10+</p>
                <p className="text-sm text-gray-400">Projects Built</p>
              </div>
              <div className="glass p-4 rounded-xl text-center hover:scale-105 transition-smooth">
                <p className="text-3xl font-bold text-[#00F5FF]">8+</p>
                <p className="text-sm text-gray-400">Technologies</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
