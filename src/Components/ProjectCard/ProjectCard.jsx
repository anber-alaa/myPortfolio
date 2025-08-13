import { useState } from "react";
import Devfolio from '../../assets/images/Projects/Devfolio.png'
import Daniels from '../../assets/images/Projects/Daniels.png'
import LoginSystem  from '../../assets/images/Projects/LoginSystem.png'
import Bookmarker  from '../../assets/images/Projects/Bookmarker.png'
import freshCart  from '../../assets/images/Projects/freshcart.png'
import weather  from '../../assets/images/Projects/weatherApp.png'
import Mealify  from '../../assets/images/Projects/Mealify.png'
import visage  from '../../assets/images/Projects/visage.png'
import Quote  from '../../assets/images/Projects/QuoteGenerator.png'
import yummy  from '../../assets/images/Projects/yummy.png'


function TiltCard({ title, image, link, github }) {
  const threshold = 12;
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setTilt({ x: y * -threshold, y: x * threshold });
  };

  return (
    <div
      className="relative rounded-xl dark:bg-darkColor dark:text-white shadow-xl overflow-hidden transition-transform duration-300 ease-out cursor-pointer max-w-sm bg-white"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      <img src={image} alt={title} className="w-full h-52 object-cover" />
      <h3 className="mt-3 px-4 pt-1 mb-1 text-lg dark:text-white font-semibold text-gray-800">
        {title}
      </h3>
      <div className="flex gap-3 px-4 pb-4">
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-white bg-black/80 py-1 px-2 rounded-xl hover:bg-black/70"
          >
            <i className="fa-regular fa-eye"></i>
            <span className="text-sm">Live Demo</span>
          </a>
        )}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-white bg-black/80 py-1 px-2 rounded-xl hover:bg-black/70"
          >
            <i className="fa-brands fa-github"></i>
            <span className="text-sm">View Code</span>
          </a>
        )}
      </div>
    </div>
  );
}

export default function ProjectCard() {
  const cardData = [
    { title: "FreshCart", image: freshCart, link: "https://fresh-cart-dpon.vercel.app/",github: "https://github.com/anber-alaa/fresh-Cart" },
    { title: "DevFolio", image: Devfolio, link: "https://dev-folio-pink-kappa.vercel.app/", github: "https://github.com/anber-alaa/DevFolio" },
    { title: "Yummy", image: yummy, link: "https://anber-alaa.github.io/yummy/", github: "https://github.com/anber-alaa/yummy" },
    { title: "Weather", image: weather, link: "https://anber-alaa.github.io/weather-v2/",github: "https://github.com/anber-alaa/weather-v2" },
    { title: "Daniels", image: Daniels, link: "https://daniels-demo.vercel.app/" ,github: "https://github.com/anber-alaa/Daniels-Landing-Page"},
    { title: "Quote Generator", image: Quote, link: "https://quotes-generator-rho-three.vercel.app/",github: "https://github.com/anber-alaa/Quotes-generator" },
    { title: "Visage-Beauty", image: visage, link: "https://anber-alaa.github.io/visage-Beauty/",github: "https://github.com/anber-alaa/visage-Beauty" },
    { title: "LoginSystem", image: LoginSystem, link: "https://login-system0-0.vercel.app/",github: "https://github.com/anber-alaa/Login-system0.0" },
    { title: "Mealify", image: Mealify, link: "https://mealify-lac-ten.vercel.app/" ,github: "https://github.com/anber-alaa/Mealify"},
    { title: "Bookmarker", image: Bookmarker, link: "https://bookmark-ten-murex.vercel.app/",github: "https://github.com/anber-alaa/Bookmark" }
  ];

  return (
    <div className="project-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cardData.map((card, index) => (
        <TiltCard key={index} {...card} />
      ))}
    </div>
  );
}
