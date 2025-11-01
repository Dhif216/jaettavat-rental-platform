"use client"

import { useState } from "react"

interface ProjectCardProps {
  title: string
  description: string
  category: string
  gradient: string
}

export function ProjectCard({ title, description, category, gradient }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br p-[1px] transition-all duration-500 hover:scale-[1.02]"
      style={{ backgroundImage: gradient }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-full rounded-2xl bg-white dark:bg-zinc-900 p-8 transition-all duration-500">
        <div className="flex flex-col h-full">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300">
              {category}
            </span>
          </div>
          
          <h3 className="text-2xl font-bold mb-3 text-zinc-900 dark:text-white transition-colors duration-300">
            {title}
          </h3>
          
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed flex-grow">
            {description}
          </p>
          
          <div className={`mt-6 flex items-center text-sm font-medium transition-all duration-300 ${
            isHovered ? 'translate-x-2 text-purple-600 dark:text-purple-400' : 'text-zinc-500 dark:text-zinc-500'
          }`}>
            View Case Study
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
