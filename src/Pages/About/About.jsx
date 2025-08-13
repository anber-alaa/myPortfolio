import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Anber from "../../assets/images/Anber.jpg";
import { Link } from "react-router-dom";
import TechStack from "../../Components/TechStack/TechStack";
import DownloadBtn from "../../Components/DownloadBtn/DownloadBtn";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const headerRef = useRef(null);
  const paragraphsRef = useRef([]);

  useEffect(() => {
    document.title = "AboutMe | Anber";
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(headerRef.current, {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Image animation
      gsap.from(imageRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Paragraphs animation (stagger)
      gsap.from(paragraphsRef.current, {
        x: 100,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="px-4 md:px-10 py-20">
      <div className="container">
        <header
          ref={headerRef}
          className="relative text-center"
        >
          <h2
            aria-hidden="true"
            className="absolute inset-0 -top-6 text-5xl md:text-8xl font-londrina font-medium text-gray-200 opacity-20 z-[-1]"
          >
            ABOUT ME
          </h2>
          <h2 className="text-3xl md:text-6xl px-4 font-bold mb-5 gradient-headings">
            About me
          </h2>
        </header>

        <div className="mt-10 flex flex-col md:flex-row justify-between gap-10">
          {/* Image & Download Button */}
          <div
            ref={imageRef}
            className="flex flex-col gap-5 items-center w-full md:w-1/4"
          >
            <img
              src={Anber}
              className="w-full max-w-[200px] rounded-full"
              alt="Portrait of Anber, front-end developer"
              loading="lazy"
            />
            <div>
              <DownloadBtn />
            </div>
          </div>

          {/* Text Content */}
          <div className="flex flex-col gap-5 w-full md:w-3/4 text-center md:text-left">
            {[
              <>
                <p className="text-2xl md:text-3xl font-bold font-caveat">
                  Hey ! I’m <span className="gradient-headings">Anber</span>👋
                </p>
              </>,
              <>
                <p className="text-base md:text-xl leading-relaxed">
                  I'm a front-end developer passionate about creating user-friendly,
                  responsive web interfaces,{" "}
                  <span className="gradient-headings">
                    combining the art of aesthetics with the power of code.
                  </span>
                </p>
              </>,
              <>
                <p className="text-base md:text-xl leading-relaxed">
                  I've built multiple web projects using HTML, CSS, JavaScript,
                  React.js, and Next.js with a strong eye for design and smooth user
                  experiences.{" "}
                  <span className="gradient-headings">
                    I pay attention to UI/UX best practices and responsive layouts,
                    from static landing pages to full-featured web apps with
                    authentication and animated interfaces using GSAP.
                  </span>
                </p>
              </>,
              <>
                <p className="text-base md:text-xl leading-relaxed">
                  Currently, I'm seeking opportunities to apply my skills, grow within
                  a dynamic team, and contribute to impactful products. Beyond coding,
                  I enjoy drawing and exploring creative ideas.
                </p>
              </>
            ].map((el, index) => (
              <div
                key={index}
                ref={(elRef) => (paragraphsRef.current[index] = elRef)}
              >
                {el}
              </div>
            ))}

            <div className="max-w-[90%] md:max-w-4xl mx-auto">
              <TechStack />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
