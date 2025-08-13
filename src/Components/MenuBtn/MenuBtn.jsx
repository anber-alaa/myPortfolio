import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedMenuIcon from '../AnimatedMenuIcon/AnimatedMenuIcon';
import ThemeToggle from '../ToggleTheme/ToggleTheme';

export default function MenuBtn() {
  const [isOpen, setIsOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
    const newTheme = !dark;
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    setDark(newTheme);
  };

  return (
    <>
      {/* Menu button */}
      <div className="fixed top-4 right-4 bg-gray-800/50 border-1 px-3 rounded-xl z-50 md:hidden">
        <AnimatedMenuIcon isOpen={isOpen} toggle={() => setIsOpen(!isOpen)} />
      </div>

      {/* Desktop */}
      <section className="hidden md:block w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto">
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 max-w-[95%] flex-nowrap md:flex-wrap hover:scale-x-105 transition-all duration-300 *:transition-all *:duration-100 flex justify-start text-lg items-center shadow-xl z-10 backdrop-blur-md bg-white/10 dark:bg-white/10 gap-1 sm:gap-2 p-1 sm:p-2 rounded-full border border-white/20">
          <button className="relative before:hidden hover:before:flex before:justify-center before:items-center before:h-4 before:text-[.6rem] before:px-3 before:content-['Root'] before:bg-black/50 dark:before:bg-white before:text-white dark:before:text-black before:absolute before:-top-7 before:rounded-lg hover:-translate-y-3 cursor-pointer hover:scale-130 bg-white/10 dark:bg-[#191818] rounded-full size-8 md:size-10">
            <NavLink to="/">~/</NavLink>
          </button>
          <button className="relative before:hidden hover:before:flex before:justify-center before:items-center before:h-4 before:text-[.6rem] before:px-3 before:content-['About'] before:bg-black/50 dark:before:bg-white before:text-white dark:before:text-black before:absolute before:-top-7 before:rounded-lg hover:-translate-y-3 cursor-pointer hover:scale-130 bg-white/10 dark:bg-[#191818] rounded-full size-8 md:size-10">
            <NavLink to="/about">
              <i className="fa-regular fa-user text-sm md:text-base"></i>
            </NavLink>
          </button>
          <button className="relative before:hidden hover:before:flex before:justify-center before:items-center before:h-4 before:text-[.6rem] before:px-3 before:content-['Projects'] before:bg-black/50 dark:before:bg-white before:text-white dark:before:text-black before:absolute before:-top-7 before:rounded-lg hover:-translate-y-3 cursor-pointer hover:scale-130 bg-white/10 dark:bg-[#191818] rounded-full size-8 md:size-10">
            <NavLink to="/myWorks">
              <i className="fa-solid fa-code text-sm md:text-base"></i>
            </NavLink>
          </button>
          <button className="relative before:hidden hover:before:flex before:justify-center before:items-center before:h-4 before:text-[.6rem] before:px-3 before:content-['Contact'] before:bg-black/50 dark:before:bg-white before:text-white dark:before:text-black before:absolute before:-top-7 before:rounded-lg hover:-translate-y-3 cursor-pointer hover:scale-130 bg-white/10 dark:bg-[#191818] rounded-full size-8 md:size-10">
            <NavLink to="/contact">
              <i className="fa-regular fa-envelope text-sm md:text-base"></i>
            </NavLink>
          </button>
          <span className="w-0.5 h-8 bg-white/10"></span>
          <button className="relative before:hidden hover:before:flex before:justify-center before:items-center before:h-4 before:text-[.6rem] before:px-3 before:content-['Github'] before:bg-black/50 dark:before:bg-white before:text-white dark:before:text-black before:absolute before:-top-7 before:rounded-lg hover:-translate-y-3 cursor-pointer hover:scale-130 bg-white/10 dark:bg-[#191818] rounded-full size-8 md:size-10">
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-github text-sm md:text-base"></i>
            </a>
          </button>
          <button className="relative before:hidden hover:before:flex before:justify-center before:items-center before:h-4 before:text-[.6rem] before:px-3 before:content-['Linkedin'] before:bg-black/50 dark:before:bg-white before:text-white dark:before:text-black before:absolute before:-top-7 before:rounded-lg hover:-translate-y-3 cursor-pointer hover:scale-130 bg-white/10 dark:bg-[#191818] rounded-full size-8 md:size-10">
            <a href="https://www.linkedin.com/in/anber-alaa-281626336/" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-linkedin-in text-sm md:text-base"></i>
            </a>
          </button>
          <button className="relative before:hidden hover:before:flex before:justify-center before:items-center before:h-4 before:text-[.6rem] before:px-3 before:content-['Instagram'] before:bg-black/50 dark:before:bg-white before:text-white dark:before:text-black before:absolute before:-top-7 before:rounded-lg hover:-translate-y-3 cursor-pointer hover:scale-130 bg-white/10 dark:bg-[#191818] rounded-full size-8 md:size-10">
            <a href="https://www.instagram.com/_.anberalaa._art/" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-instagram text-sm md:text-base"></i>
            </a>
          </button>
          <span className="w-0.5 h-8 bg-white/10"></span>
          <div className={`relative before:hidden hover:before:flex before:justify-center before:items-center before:h-4 before:text-[.6rem] before:px-3 before:content-['${dark ? "Light" : "Dark"}'] before:bg-black/50 dark:before:bg-white before:text-white dark:before:text-black before:absolute before:-top-7 before:rounded-lg hover:-translate-y-3 cursor-pointer hover:scale-130 bg-white/10 dark:bg-[#191818] rounded-full size-8 md:size-10`}>
            <ThemeToggle dark={dark} toggleTheme={toggleTheme} />
          </div>
        </div>
      </section>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <section className="sm:block md:hidden w-full">
            <motion.div
              onClick={() => setIsOpen(!isOpen)}
              className="fixed flex flex-col flex-wrap items-center bottom-0 w-full shadow-xl z-10 bg-white dark:bg-black dark:text-white gap-3 p-5 rounded-t-xl border border-white/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="bg-gray-200 dark:bg-gray-500 dark:text-white rounded-4xl w-30 h-2"></div>
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                onDragEnd={(event, info) => {
                  if (info.offset.y > 100) setIsOpen(false);
                }}
                className="flex flex-wrap gap-3 border-b-1 border-gray-300 pb-4"
              >
                <NavLink
                  to="/"
                  className="cursor-pointer py-10 px-13 flex flex-col justify-center items-center dark:bg-[#EFEEEA] rounded-xl size-10 text-black bg-gray-200"
                >
                  <span>~/</span>
                  <span>Root</span>
                </NavLink>
                <NavLink
                  to="/about"
                  className="cursor-pointer py-10 px-13 flex flex-col justify-center items-center dark:bg-[#EFEEEA] rounded-xl size-10 text-black bg-gray-200"
                >
                  <i className="fa-regular fa-user"></i>
                  <span>About</span>
                </NavLink>
                <NavLink
                  to="/myWorks"
                  className="cursor-pointer py-10 px-13 flex flex-col justify-center items-center dark:bg-[#EFEEEA] rounded-xl size-10 text-black bg-gray-200"
                >
                  <i className="fa-solid fa-code"></i>
                  <span>Projects</span>
                </NavLink>
                <NavLink
                  to="/contact"
                  className="cursor-pointer py-10 px-13 flex flex-col justify-center items-center dark:bg-[#EFEEEA] rounded-xl size-10 text-black bg-gray-200"
                >
                  <i className="fa-regular fa-envelope"></i>
                  <span>Contact</span>
                </NavLink>
                <div className="cursor-pointer py-10 px-13 flex flex-col justify-center items-center dark:bg-[#EFEEEA] rounded-xl size-10 text-black bg-gray-200">
                  <ThemeToggle dark={dark} toggleTheme={toggleTheme} />
                  <span>{dark ? 'Light' : 'Dark'}</span>
                </div>
              </motion.div>
              <ul className="flex gap-5">
                <li className="w-14 h-12 bg-gray-200 rounded-xl flex items-center justify-center text-2xl text-black">
                  <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-github"></i>
                  </a>
                </li>
                <li className="w-14 h-12 bg-gray-200 rounded-xl flex items-center justify-center text-2xl text-black">
                  <a href="https://www.linkedin.com/in/anber-alaa-281626336/" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                </li>
                <li className="w-14 h-12 bg-gray-200 rounded-xl flex items-center justify-center text-2xl text-black">
                  <a href="https://www.facebook.com/anber.alaa.7" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-facebook"></i>
                  </a>
                </li>
                <li className="w-14 h-12 bg-gray-200 rounded-xl flex items-center justify-center text-2xl text-black">
                  <a href="https://x.com/_anberalaa_" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-x-twitter"></i>
                  </a>
                </li>
                <li className="w-14 h-12 bg-gray-200 rounded-xl flex items-center justify-center text-2xl text-black">
                  <a href="https://www.instagram.com/_.anberalaa._art/" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                </li>
              </ul>
            </motion.div>
          </section>
        )}
      </AnimatePresence>
    </>
  );
}