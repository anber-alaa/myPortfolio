import React, { useState } from 'react'
import viewLink from '../../assets/images/liveViewlabel.webp'
import Devfolio from '../../assets/images/Projects/Devfolio.png'
import Daniels from '../../assets/images/Projects/Daniels.png'
import LoginSystem  from '../../assets/images/Projects/LoginSystem.png'
import Bookmarker  from '../../assets/images/Projects/Bookmarker.png'
import freshCart  from '../../assets/images/Projects/freshcart.png'
import weather  from '../../assets/images/Projects/weatherApp.png'
import Mealify  from '../../assets/images/Projects/Mealify.png'
import Quote  from '../../assets/images/Projects/QuoteGenerator.png'

export default function ProjectsGallery() {
    const [stopScroll, setStopScroll] = useState(false);
    const cardData = [
        {
            title: "Unlock Your Creative Flow",
            image: Devfolio,
            link: "https://daniels-demo.vercel.app/",
        },
        {
            title: "Design Your Digital Future",
            image: Daniels,
            link: "https://daniels-demo.vercel.app/",
        },
        {
            title: "Design Your Digital Future",
            image: Quote,
            link: "https://daniels-demo.vercel.app/",
        },
        {
            title: "Build with Passion, Ship with Pride",
            image: LoginSystem,
            link: "https://daniels-demo.vercel.app/",
        },
        {
            title: "Build with Passion, Ship with Pride",
            image: Mealify,
            link: "https://daniels-demo.vercel.app/",
        },
        {
            title: "Think Big, Code Smart",
            image: Bookmarker,
            link: "https://daniels-demo.vercel.app/",
        },
        {
            title: "Think Big, Code Smart",
            image: weather,
            link: "https://daniels-demo.vercel.app/",
        },
        {
            title: "Think Big, Code Smart",
            image: freshCart,
            link: "https://daniels-demo.vercel.app/",
        },
    ];
    
    return (
        <>
            <div className="mt-5 mb-20 marquee-inner overflow-hidden w-full relative group" onMouseEnter={() => setStopScroll(true)} onMouseLeave={() => setStopScroll(false)}>
                <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-black/30 to-transparent" />

                <div className="marquee-inner flex w-fit" style={{ animationPlayState: stopScroll ? "paused" : "running", animationDuration: cardData.length * 5000 + "ms" }}>
                    <div className="flex">
                        {[...cardData, ...cardData].map((card, index) => (
                            <div key={index} className="w-[250px] md:w-[400px] lg:w-[520px] h-[15rem] md:h-[17rem] px-2 relative group/item ">
                                <img
                                    src={card.image}
                                    alt={card.title}
                                    className="w-full h-full object-cover group-hover:grayscale group-hover/item:grayscale-0 transition-all duration-300"
                                />

                                {card.link && (
                                    <a
                                        href={card.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="absolute bottom-0 -left-1"
                                    >
                                        <img src={viewLink} alt="Link" className="w-30" />
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-black/30 to-transparent" />
            </div>
        </>
    )
}
