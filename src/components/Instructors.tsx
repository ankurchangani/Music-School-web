import React from "react";
import { AnimatedTooltip } from "./ui/animated-tooltip";

const instructors = [
  {
    id: 1,
    name: "Elena Briggs",
    designation: "Vocal Coach",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 2,
    name: "Marcus Reid",
    designation: "Guitar Instructor",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=3540&q=80",
  },
  {
    id: 3,
    name: "Julia Zhang",
    designation: "Piano Teacher",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 4,
    name: "Andre Gomez",
    designation: "Drumming Expert",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
  },
];

const Instructors = () => {
  return (
    <div className="py-16 px-4 md:px-8 bg-gray-900 text-white">
      <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">Meet Our Instructors</h2>
      <div className="flex flex-wrap justify-center gap-8">
        <AnimatedTooltip items={instructors.map((instructor) => ({
          id: instructor.id,
          name: instructor.name,
          designation: instructor.designation,
          image: instructor.image,
        }))} />
      </div>
    </div>
  );
};

export default Instructors;
