import React, { useState, useEffect } from 'react';

const ImageSlider = ({ images, autoSlideInterval = 6000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, autoSlideInterval);

    return () => clearInterval(interval);
  }, [images.length, autoSlideInterval]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full h-[50vh] lg:h-screen overflow-hidden">
      {/* Image Container */}
      <div 
        className="flex transition-transform duration-500 ease-in-out h-[50vh] lg:h-screen"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((image, index) => (
          <div key={index} className="w-full h-[50vh] lg:h-screen flex-shrink-0 relative">
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-[50vh] lg:h-screen object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            {/* Text Overlay */}
            <div className="absolute top-8 lg:top-16 left-4 lg:left-8 text-white text-center">
              <h2 className="mb-2 lg:mb-4 font-poppins font-medium text-[20px] sm:text-[24px] lg:text-[37px] leading-tight tracking-normal text-center">
                {image.title}
              </h2>
              <p className="opacity-90 font-poppins font-medium text-[16px] sm:text-[18px] lg:text-[37px] leading-tight tracking-normal text-center">
                {image.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-4 lg:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-[#28A745] scale-110' 
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
