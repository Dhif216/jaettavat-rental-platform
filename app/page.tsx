"use client"

import { ProjectCard } from "@/components/project-card"
import { SkillBadge } from "@/components/skill-badge"
import { useEffect, useState } from "react"

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const projects = [
    {
      title: "E-Commerce Redesign",
      description: "Complete UX overhaul of a major e-commerce platform, resulting in 45% increase in conversion rates and improved user satisfaction scores.",
      category: "UX/UI Design",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      title: "Healthcare Mobile App",
      description: "Designed an intuitive patient management system with focus on accessibility and ease of use for elderly users.",
      category: "Mobile Design",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      title: "SaaS Dashboard",
      description: "Created a comprehensive analytics dashboard with complex data visualization, prioritizing clarity and actionable insights.",
      category: "Product Design",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
      title: "Banking App Redesign",
      description: "Modernized a legacy banking application with enhanced security features and streamlined user flows for better engagement.",
      category: "Fintech",
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    },
    {
      title: "Social Media Platform",
      description: "Designed an engaging social experience with innovative interaction patterns and community-focused features.",
      category: "Social",
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    },
    {
      title: "Design System",
      description: "Built a comprehensive design system from scratch, ensuring consistency across 20+ products and reducing design time by 60%.",
      category: "Systems",
      gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)"
    }
  ]

  const skills = [
    { name: "Figma", level: 5 },
    { name: "Adobe XD", level: 5 },
    { name: "Sketch", level: 4 },
    { name: "Prototyping", level: 5 },
    { name: "User Research", level: 5 },
    { name: "Wireframing", level: 5 },
    { name: "Design Systems", level: 4 },
    { name: "Interaction Design", level: 5 },
    { name: "Visual Design", level: 5 },
    { name: "Usability Testing", level: 4 },
    { name: "HTML/CSS", level: 4 },
    { name: "React", level: 3 }
  ]

  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div 
            className="absolute top-1/4 -left-1/4 w-96 h-96 bg-purple-300 dark:bg-purple-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-30 animate-blob"
            style={{ transform: `translateY(${scrollY * 0.5}px)` }}
          />
          <div 
            className="absolute top-1/3 -right-1/4 w-96 h-96 bg-pink-300 dark:bg-pink-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-2000"
            style={{ transform: `translateY(${scrollY * 0.3}px)` }}
          />
          <div 
            className="absolute -bottom-1/4 left-1/3 w-96 h-96 bg-blue-300 dark:bg-blue-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-4000"
            style={{ transform: `translateY(${scrollY * 0.4}px)` }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="space-y-8">
            <div className="inline-block">
              <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 p-1">
                <div className="w-full h-full rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center">
                  <span className="text-4xl font-bold bg-gradient-to-br from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    MD
                  </span>
                </div>
              </div>
            </div>

            <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
              <span className="block text-zinc-900 dark:text-white mb-2">Mouadh Dhif</span>
              <span className="block bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                UX/UI Designer
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              Crafting intuitive and beautiful digital experiences that users love.
              Passionate about solving complex problems through thoughtful design.
            </p>

            <div className="flex flex-wrap gap-4 justify-center pt-8">
              <button className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-2xl hover:scale-105 transition-all duration-300">
                View My Work
              </button>
              <button className="px-8 py-4 rounded-full border-2 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white font-medium hover:border-purple-500 dark:hover:border-purple-500 hover:scale-105 transition-all duration-300">
                Get In Touch
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-zinc-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 px-6 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-bold text-zinc-900 dark:text-white mb-6">
                About Me
              </h2>
              <div className="space-y-4 text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                <p>
                  I'm a passionate UX/UI designer with over 5 years of experience creating 
                  digital products that make a difference. My approach combines user-centered 
                  design principles with modern aesthetics to deliver exceptional experiences.
                </p>
                <p>
                  I believe great design is invisible – it just works. My goal is to create 
                  interfaces that are not only beautiful but also intuitive, accessible, and 
                  delightful to use.
                </p>
                <p>
                  When I'm not designing, you'll find me exploring the latest design trends, 
                  contributing to design communities, or mentoring aspiring designers.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 p-1">
                <div className="w-full h-full rounded-3xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl font-bold text-zinc-900 dark:text-white mb-4">5+</div>
                    <div className="text-xl text-zinc-600 dark:text-zinc-400">Years Experience</div>
                    <div className="mt-8 text-6xl font-bold text-zinc-900 dark:text-white mb-4">50+</div>
                    <div className="text-xl text-zinc-600 dark:text-zinc-400">Projects Completed</div>
                    <div className="mt-8 text-6xl font-bold text-zinc-900 dark:text-white mb-4">20+</div>
                    <div className="text-xl text-zinc-600 dark:text-zinc-400">Happy Clients</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-zinc-900 dark:text-white mb-6">
              Featured Projects
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              A selection of my recent work showcasing various design challenges and solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-32 px-6 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-zinc-900 dark:text-white mb-6">
              Skills & Tools
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Technologies and methodologies I use to bring ideas to life
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            {skills.map((skill, index) => (
              <SkillBadge key={index} {...skill} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-zinc-900 dark:text-white mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-12">
            Have a project in mind? I'd love to hear about it. Let's create something amazing together.
          </p>

          <div className="flex flex-wrap gap-6 justify-center mb-12">
            <a
              href="mailto:mouadh.dhif@example.com"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Send Me an Email
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border-2 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white font-medium hover:border-purple-500 dark:hover:border-purple-500 hover:scale-105 transition-all duration-300"
            >
              Connect on LinkedIn
            </a>
          </div>

          <div className="flex gap-8 justify-center text-zinc-600 dark:text-zinc-400">
            <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
              Dribbble
            </a>
            <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
              Behance
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
              Twitter
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto text-center text-zinc-600 dark:text-zinc-400">
          <p>© 2025 Mouadh Dhif. All rights reserved.</p>
          <p className="mt-2 text-sm">Designed & Built with passion</p>
        </div>
      </footer>
    </main>
  )
}
