'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const screenshots = [
  '/images/screenshots/Screenshot_1771300647.png',
  '/images/screenshots/Screenshot_1771300698.png',
  '/images/screenshots/Screenshot_1771300718.png',
  '/images/screenshots/Screenshot_1771300822.png',
  '/images/screenshots/Screenshot_1771300955.png',
  '/images/screenshots/Screenshot_1771300965.png',
];

function ScreenshotCard({
  src,
  index,
}: {
  src: string;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative group"
    >
      <div className="relative bg-gray-900 rounded-3xl p-4 shadow-2xl transform transition-transform duration-300 group-hover:scale-105">
        {/* 모바일 프레임 */}
        <div className="relative bg-black rounded-2xl overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-8 bg-gray-900 rounded-t-2xl flex items-center justify-center">
            <div className="w-32 h-1 bg-gray-700 rounded-full"></div>
          </div>
          <div className="relative aspect-[9/16] mt-8">
            <Image
              src={src}
              alt={`Screenshot ${index + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Screenshots() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Screenshots
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See RandomFocus in action
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {screenshots.map((screenshot, index) => (
            <ScreenshotCard key={index} src={screenshot} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
