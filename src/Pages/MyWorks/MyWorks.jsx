import React, { useEffect, useRef } from 'react';
import ProjectCard from '../../Components/ProjectCard/ProjectCard';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MyWorks() {
  const sectionRef = useRef(null);

  useEffect(() => {
    document.title = "Projects | Anber";

    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelector('header'), {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });

      gsap.from(".project-card", {
        y: 60,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.3, 
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        onComplete: () => {
          gsap.to(".project-card", { filter: "blur(0px)", duration: 0.3 });
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="px-4 md:px-10 py-20">
      <header className="relative text-center">
        <h2 className="absolute inset-0 -top-6 text-[clamp(2.5rem,10vw,6rem)] font-londrina font-medium text-gray-200 opacity-20 z-[-1]">
          PROJECTS
        </h2>
        <h2 className="text-4xl md:text-6xl font-bold mb-5 gradient-headings">
          Projects
        </h2>
      </header>

      <p className="gray-txt text-base md:text-lg text-center leading-relaxed max-w-3xl mx-auto mb-10">
        Explore my mini-projects showcasing my skills in web development and design.
      </p>

      <ProjectCard />
    </section>
  );
}
