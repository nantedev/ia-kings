import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://burgeraddict.fr/wp-content/uploads/2024/09/MSG-Smash-Burger-FT-RECIPE0124-d9682401f3554ef683e24311abdf342b.jpg',
      title: 'Le Roi des Burgers',
      subtitle: 'Des saveurs authentiques depuis 1985',
    },
    {
      image: 'https://www.yabio.fr/wp-content/uploads/2025/06/ingredients-burger.jpg',
      title: 'Ingrédients Frais',
      subtitle: 'Qualité supérieure garantie',
    },
    {
      image: 'https://cache.marieclaire.fr/data/photo/w1000_ci/76/burger-maison-facile-rapide.jpg',
      title: 'Fait Maison',
      subtitle: 'Préparé avec passion',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-500 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Image */}
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={index === 0}
            className="object-cover"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-light-white px-4">
              <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fadeIn">
                {slide.title}
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                {slide.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/menu">
                  <button className="bg-primary-red text-white px-8 py-4 rounded-lg font-bold text-lg hover:scale-105 transition-all-300 hover:shadow-lg hover:shadow-primary-red/50">
                    Voir le Menu
                  </button>
                </Link>
                <Link href="/#story">
                  <button className="bg-secondary-yellow text-dark-black px-8 py-4 rounded-lg font-bold text-lg hover:scale-105 transition-all-300 hover:shadow-lg hover:shadow-secondary-yellow/50">
                    Notre Histoire
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all-300 ${
              index === currentSlide
                ? 'bg-secondary-yellow w-8'
                : 'bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
