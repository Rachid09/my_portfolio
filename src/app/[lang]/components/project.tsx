"use client";

import { useRef } from "react";
import { projectsData } from "../lib/data";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

type ProjectProps = (typeof projectsData)[number] & { githubUrl?: string };

export default function Project({
  title,
  description,
  tags,
  imageUrl,
  projectUrl,
  githubUrl,
}: ProjectProps) {
  // Internal links (case studies) open in the same tab.
  const target = projectUrl.startsWith("http") ? "_blank" : undefined;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgess,
        opacity: opacityProgess,
      }}
      className="group mb-3 sm:mb-8 last:mb-0"
    >
      <section className="bg-gray-100 max-w-[42rem] border border-black/5 rounded-lg overflow-hidden sm:pr-8 relative sm:min-h-[22rem] hover:bg-gray-200 transition sm:group-even:pl-8 dark:text-white dark:bg-white/10 dark:hover:bg-white/20">
        <div className="pt-4 pb-7 px-5 sm:pl-10 sm:pr-2 sm:pt-4 sm:max-w-[50%] flex flex-col h-full sm:group-even:ml-[18rem]">
          <a
            className="cursor-pointer  hover:underline"
            href={projectUrl}
            target={target}
          >
            <h3 className="text-2xl font-semibold">{title}</h3>
          </a>

          <p className="my-2 leading-relaxed text-gray-700 dark:text-white/70 text-sm">
            {description}
          </p>
          {githubUrl && (
            <p className="flex gap-4 text-sm font-medium">
              <a className="underline hover:no-underline" href={projectUrl}>
                Case study →
              </a>
              <a className="underline hover:no-underline" href={githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </p>
          )}
          <ul className="flex flex-wrap mt-4 gap-2 sm:mt-auto">
            {tags.slice(0, 6).map((tag, index) => (
              <li
                className="bg-black/[0.7] px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white rounded-full dark:text-white/70"
                key={index}
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <a href={projectUrl} target={target}>
          <Image
            src={imageUrl}
            alt="Project I worked on"
            quality={95}
            className="absolute hidden sm:block top-12 -right-20 w-[26rem] rounded-t-lg shadow-2xl
        transition 
        group-hover:scale-[1.04]
        group-hover:-translate-x-3
        group-hover:translate-y-3
        group-hover:-rotate-2

        group-even:group-hover:translate-x-3
        group-even:group-hover:translate-y-3
        group-even:group-hover:rotate-2

        group-even:right-[initial] group-even:-left-20"
          />
        </a>
      </section>
    </motion.div>
  );
}
