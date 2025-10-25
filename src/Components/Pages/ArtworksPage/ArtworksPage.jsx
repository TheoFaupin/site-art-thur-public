import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import SocialMediaPopup from '../../SocialMediaPopup/SocialMediaPopup';

import CarouselComponent from './CarouselComponent';

// Import images directly to leverage Vite's optimization
import artworkPlage from '/src/assets/images/artwork_plage.webp';
import artworkBroly from '/src/assets/images/artwork_broly.webp';
import artworkChainsawman from '/src/assets/images/artwork_chainsawman.webp';
import artworkIllustration from '/src/assets/images/artwork_illustration.webp';

const ArtworksPage = () => {
  const [showSocials, setShowSocials] = useState(false);

  // Sample artwork data - using imported images
  const artworks = [
    {
      id: 1,
      image: artworkPlage,
      title: '',
      category: '',
    },
    {
      id: 2,
      image: artworkBroly,
      title: '',
      category: '',
    },
    {
      id: 3,
      image: artworkChainsawman,
      title: '',
      category: '',
    },
    {
      id: 4,
      image: artworkIllustration,
      title: '',
      category: '',
    }
  ];

  return (
    <div className="relative w-full bg-[#D3CDBF] overflow-hidden px-4 md:px-8 pt-0 sm:pt-18 md:pt-18">
      <motion.h1
        className="text-black text-4xl sm:text-5xl md:text-7xl lg:text-[95px] font-hepta mb-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        Artworks
      </motion.h1>

      <motion.div
        className="relative max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
      >
        <CarouselComponent artworks={artworks} />

        <motion.div
          className='text-center text-base pt-4'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          {'You can follow me on '}
          <span
            className='text-[#49111c] font-bold underline cursor-pointer'
            onClick={() => setShowSocials(true)}
          >
            my social medias
          </span>
          {' for all the updates.'}
        </motion.div>

        {/* Render the popup component when showSocials is true */}
        {showSocials && <SocialMediaPopup onClose={() => setShowSocials(false)} />}
      </motion.div>
    </div>
  );
}

export default ArtworksPage;
