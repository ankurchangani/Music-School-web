"use client";

import React from 'react';
import courseData from '../data/music_courses.json';
import Link from 'next/link';
import { BackgroundGradient } from './ui/background-gradient';
import Image from 'next/image';

const MusicFeaturedCourese = () => {
  const featuredCourses = courseData.courses.filter((course) => course.isFeatured);

  return (
    <div className="py-12 bg-gray-900">
      <div className="text-center">
        <h2 className="uppercase text-base text-teal-600 font-semibold tracking-widest">
          Featured Courses
        </h2>
        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
          Learn from the best
        </p>
      </div>

      <div className="mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {featuredCourses.map((course) => (
            <BackgroundGradient key={course.id} className="flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden h-full max-w-sm px-4  py-2 ">
              <Image
                src={course.image}
                alt={course.title}
                width={400}
                height={250}
                className="rounded-lg object-cover w-full h-48"
              />
              <h3 className="text-xl font-semibold mt-4">{course.title}</h3>
              <p className="mt-2 text-sm">{course.description}</p>
              <p className="mt-2 font-bold">₹{course.price}</p>
              <Link href={`/courses/${course.slug}`} className="text-teal-400 hover:underline text-sm mt-2 inline-block">
                Learn More
              </Link>
            </BackgroundGradient>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/courses"
          className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700"
        >
          View All Courses
        </Link>
      </div>
    </div>
  );
};

export default MusicFeaturedCourese;
