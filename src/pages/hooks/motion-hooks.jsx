"use client";

import { IconRocket } from "@tabler/icons-react";
import car1 from "../../assets/car-1.png";
import horse from "../../assets/horse-image.png";
import {
  motion,
  useMotionTemplate,
  useSpring,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import React, { useRef, useState } from "react";

export default function MotionHooks() {
  const ref = useRef<HTMLDivElement>(null);

  // track scroll progress
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // animations
  const translateContent = useSpring(
    useTransform(scrollYProgress, [0, 1], [200, -300]),
    {
      stiffness: 100,
      damping: 30,
      mass: 1,
    }
  );

  const opacityContent = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const blur = useTransform(scrollYProgress, [0.5, 1], [0, 10]);
  const scale = useTransform(scrollYProgress, [0.5, 1], [1, 0.8]);

  // background color cycling
  const backgrounds = ["#343434", "#00193b", "#05291c"];
  const [background, setBackground] = useState(backgrounds[0]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const finalValue = Math.floor(latest * backgrounds.length);
    setBackground(backgrounds[finalValue] ?? backgrounds[0]);
  });

  return (
    <motion.div
      animate={{ background }}
      transition={{
        duration: 1,
        ease: "easeInOut",
      }}
      className="min-h-screen bg-neutral-900 flex items-center justify-center"
    >
      {/* ✅ attach ref ONLY to a normal <div>, not a motion.div */}
      <div ref={ref} className="mx-auto flex max-w-4xl flex-col gap-10 py-40">
        {features.map((feature) => (
          <motion.div
            key={feature.title}
            className="grid grid-cols-2 gap-20 items-center py-40"
          >
            <motion.div
              style={{
                filter: useMotionTemplate`blur(${blur}px)`,
                scale,
              }}
              className="flex flex-col gap-5"
            >
              {feature.icon}
              <h2 className="text-4xl font-bold text-white">{feature.title}</h2>
              <p className="text-neutral-400 text-lg">{feature.description}</p>
            </motion.div>

            <motion.div
              style={{
                y: translateContent,
                opacity: opacityContent,
              }}
            >
              {feature.content}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

const features = [
  {
    icon: <IconRocket className="h-8 w-8 text-neutral-200" />,
    title: "Generate ultra realistic images in seconds",
    description:
      "With our state of the art AI, you can generate ultra realistic images in no time at all.",
    content: (
      <div className="relative">
        <img
          src={car1}
          alt="car"
          height="500"
          width="500"
          className="rounded-lg"
        />
      </div>
    ),
  },
  {
    icon: <IconRocket className="h-8 w-8 text-neutral-200" />,
    title: "Replicate great Art",
    description:
      "Generate the painting of renowned artists, like van Gogh, Monet or Majnu bhai.",
    content: (
      <img
        src={horse}
        alt="horse"
        height="500"
        width="500"
        className="rounded-lg"
      />
    ),
  },
];
