"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowDown, Download, Github, Linkedin, Mail, Twitter } from "lucide-react"

const HeroSection = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center relative bg-gradient-to-br from-background to-muted/20 pt-24 pb-12 sm:pt-28 sm:pb-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 sm:mb-8"
          >
            <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 mx-auto rounded-full bg-gradient-to-br from-primary to-primary/60 p-1 overflow-hidden">
              <img 
                src="/images/profile.jpg" 
                alt="Shahnawaz Khan" 
                className="w-full h-full rounded-full object-cover bg-background"
                style={{ 
                  objectPosition: 'center 25%',
                  transform: 'scale(1.3)'
                }}
              />
            </div>
          </motion.div>

          {/* Name and Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3 sm:mb-4 tracking-tight"
          >
            Shahnawaz Khan
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-4 sm:mb-6"
          >
            Software Engineer at CWD Limited 
          </motion.h2>

          {/* Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Computer Engineering graduate with a passion for coding and innovation. 
            Specialized in MERN Stack development and Java programming, dedicated to solving 
            complex problems through analytical thinking and creativity with a strong ability 
            to adapt to new challenges.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-10 max-w-xs sm:max-w-none mx-auto"
          >
            <Button
              size="lg"
              onClick={() => {
                const link = document.createElement('a')
                link.href = 'https://drive.google.com/file/d/18Txxz6ini_T15Qi8A75P-upLK28v6vIc/view?usp=drivesdk'
                link.target = '_blank'
                link.rel = 'noopener noreferrer'
                link.click()
              }}
              className="flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px]"
            >
              <Download className="w-4 h-4" />
              View Resume
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const link = document.createElement('a')
                link.href = 'mailto:shahnawaz6499@gmail.com'
                link.click()
              }}
              className="flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px]"
            >
              <Mail className="w-4 h-4" />
              Get In Touch
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mb-6 sm:mb-8"
          >
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full h-11 w-11"
              asChild
            >
              <a href="https://github.com/Shahnawaz4518" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full h-11 w-11"
              asChild
            >
              <a href="https://www.linkedin.com/in/shahnawaz-khan2512?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full h-11 w-11"
              asChild
            >
              <a href="https://x.com/Iamsk_25?t=onbRyTFciKPQmRXzPb49bw&s=09" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
                <Twitter className="w-5 h-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full h-11 w-11"
              asChild
            >
              <a href="mailto:shahnawaz6499@gmail.com" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </Button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="flex justify-center mt-2 sm:mt-4"
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={() => scrollToSection("#about")}
              aria-label="Scroll to About section"
              className="animate-bounce h-11 w-11 rounded-full"
            >
              <ArrowDown className="w-6 h-6" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection