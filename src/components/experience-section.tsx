"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, ChevronRight, Layers, Briefcase, ExternalLink } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Smart Meter Analytics Platform",
    subtitle: "Smart Meter",
    description:
      "Developed a real-time SLA Monitoring Dashboard using Angular 19, Tailwind CSS, and ECharts for tracking smart meter performance, availability, latency, and operational KPIs.",
    contributions: [
      "Built reusable UI components, dynamic forms, tables, and server-side pagination to improve scalability and maintainability.",
      "Designed interactive data visualizations and reporting modules for large-scale meter data analysis.",
      "Utilized RxJS and TypeScript to transform complex datasets into actionable business insights.",
      "Improved code reusability by 40–50% through shared modules and reusable component architecture.",
      "Reduced repetitive UI development effort by approximately 30%.",
    ],
    techStack: ["Angular 19", "Tailwind CSS", "ECharts", "RxJS", "TypeScript", "REST APIs"],
    domain: "IoT / Smart Metering",
    image: "/smart-meter.jpg",
    imageAlt: "DLMS Smart Meter Device",
    accent: "from-teal-500/10 to-cyan-500/10",
    badge: "border-teal-500/30 text-teal-600 dark:text-teal-400",
  },
  {
    id: 2,
    title: "FinTech Mobile Transaction App",
    subtitle: "SoundBox",
    description:
      "Developed secure authentication workflows including OTP verification, MPIN setup, device registration, and JWT-based authorization.",
    contributions: [
      "Implemented device-based authentication using public/private key cryptography and challenge-response validation mechanisms.",
      "Built responsive React Native screens and reusable UI components for onboarding, profile management, and transaction flows.",
      "Integrated REST APIs and optimized navigation flows to deliver a seamless mobile user experience.",
      "Developed RBI-compliant transaction services with strong focus on security, reliability, and data consistency.",
      "Worked with Microservices, Kafka, Redis, and Spring Boot to build scalable financial services infrastructure.",
    ],
    techStack: ["React Native", "Java", "Spring Boot", "Microservices", "Kafka", "Redis", "MySQL", "MongoDB", "JWT", "RBAC"],
    domain: "FinTech / Mobile Transactions",
    image: "/soundbox.png",
    imageAlt: "SoundBox Payment Device",
    accent: "from-orange-500/10 to-amber-500/10",
    badge: "border-orange-500/30 text-orange-600 dark:text-orange-400",
  },
]

const allTech = [
  "Angular 19", "React Native", "TypeScript", "Java", "Spring Boot",
  "Microservices", "Kafka", "Redis", "MySQL", "MongoDB",
  "Tailwind CSS", "ECharts", "REST APIs", "JWT Authentication", "RBAC", "Docker", "Git", "GitKraken", "Nginx",
]

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-12 sm:py-16 lg:py-20 bg-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14 lg:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">
            Professional Experience
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Building enterprise-grade web and mobile applications across IoT and FinTech domains.
          </p>
        </motion.div>

        {/* Company Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="mb-8 sm:mb-12"
        >
          <Card className="border-primary/30 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 overflow-hidden">
            <CardContent className="p-5 sm:p-6 lg:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 flex-1 min-w-0">
                  {/* Company Logo */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-border shadow-md bg-white dark:bg-white/5">
                      <Image
                        src="/cwd-logo.svg"
                        alt="CWD Limited Logo"
                        width={80}
                        height={80}
                        className="w-full h-full object-contain p-1"
                      />
                    </div>
                  </div>

                  {/* Company Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <a 
                        href="https://www.cwdin.com/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="group flex items-center gap-1.5"
                      >
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">CWD Limited</h3>
                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                      </a>
                      <Badge className="bg-green-500/15 text-green-600 dark:text-green-400 border-green-500/30 text-xs font-medium">
                        Current
                      </Badge>
                      <Badge className="bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30 text-xs font-medium">
                        Product-Based Company
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5 font-semibold text-foreground">
                        <Briefcase className="w-4 h-4 text-primary shrink-0" />
                        Software Engineer
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 shrink-0" />
                        DEC 2025 – Present
                      </span>
                    </div>
                  </div>
                </div>

                {/* Short Description */}
                <div className="lg:max-w-xs xl:max-w-sm text-sm text-muted-foreground leading-relaxed">
                  Focused on developing scalable UIs, secure authentication systems, analytics
                  dashboards, and high-performance backend services across IoT and FinTech domains.
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-10 sm:mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 + index * 0.15 }}
              viewport={{ once: true }}
              className="group min-w-0"
            >
              <Card className="h-full flex flex-col hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/40 overflow-hidden">

                {/* Product Image Banner */}
                <div className="relative w-full h-48 sm:h-56 md:h-64 overflow-hidden">
                  {/* Accent gradient background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />

                  {/* Soft glow blobs for premium depth */}
                  <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-white/10 blur-3xl pointer-events-none" />
                  <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-white/10 blur-3xl pointer-events-none" />

                  {/* Product image — fills the frame edge-to-edge */}
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />

                  {/* Top vignette for badge readability */}
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/30 to-transparent pointer-events-none" />

                  {/* Bottom fade — blends image into card content */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-card via-card/60 to-transparent pointer-events-none" />

                  {/* Domain badge — top-right */}
                  <div className="absolute top-3 right-3 z-10 max-w-[calc(100%-1.5rem)]">
                    <Badge variant="outline" className={`text-xs bg-background/85 backdrop-blur-sm border font-semibold shadow-md max-w-full truncate ${project.badge}`}>
                      {project.domain}
                    </Badge>
                  </div>

                  {/* Product subtitle — bottom-left overlay */}
                  <div className="absolute bottom-3 left-4 z-10">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-white/70">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <div>
                    <CardTitle className="text-lg leading-snug group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground font-medium mt-0.5">({project.subtitle})</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col space-y-5">
                  {/* Key Contributions */}
                  <div>
                    <h5 className="font-semibold text-sm mb-3 flex items-center gap-1.5">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0" />
                      Key Contributions
                    </h5>
                    <ul className="space-y-2">
                      {project.contributions.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-auto pt-4 border-t border-border/50">
                    <h5 className="font-semibold text-sm mb-2">Technologies Used:</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Full Tech Stack Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          viewport={{ once: true }}
        >
          <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="p-5 sm:p-8">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Layers className="w-5 h-5 text-primary shrink-0" />
                  <h3 className="text-lg sm:text-xl font-semibold">Full Technology Stack at CWD Limited</h3>
                </div>
                <p className="text-muted-foreground mb-6 text-sm">
                  Enterprise technologies used across projects
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {allTech.map((tech, i) => (
                    <motion.div
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: i * 0.04 }}
                      viewport={{ once: true }}
                    >
                      <Badge
                        variant="outline"
                        className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                      >
                        {tech}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </section>
  )
}

export default ExperienceSection
