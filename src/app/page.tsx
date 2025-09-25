
"use client";
import React from "react";
import { HeroParallax } from "@/components/ui/hero-parallax";
import Link from "next/link";
import { Button as MovingBorderButton } from "@/components/ui/moving-border";
import { Code2, Bug, TestTube, FileText, Rocket, Sparkles, Twitter, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="relative">
        <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-4 container mx-auto">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold font-headline">Neon Board</span>
          </Link>
          <Link href="/dashboard">
            <MovingBorderButton
              as="button"
              containerClassName="h-11 w-auto"
              borderRadius="0.5rem"
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:scale-105 hover:shadow-lg transition-all duration-300 px-8 py-2 rounded-md text-sm font-medium"
            >
              Get Started
            </MovingBorderButton>
          </Link>
        </header>
        <HeroParallax products={products} />
      </div>
      <div className="bg-background relative z-20">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold font-headline bg-gradient-to-br from-primary via-accent to-blue-400 bg-clip-text text-transparent">
              Introducing Our Agents
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our platform brings specialized AI agents together to streamline every step of your build process.
            </p>
          </div>
          
          <motion.div
            whileInView={{ y: -5, transition: { duration: 0.2 } }}
            className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <AgentCard
              icon={<Code2 className="w-8 h-8" />}
              title="Coding Agent"
              description="Writes and optimizes your code in real time."
              delay={0}
            />
            <AgentCard
              icon={<TestTube className="w-8 h-8" />}
              title="Testing Agent"
              description="Automates test creation, execution, and reporting."
              delay={0.1}
            />
            <AgentCard
              icon={<Bug className="w-8 h-8" />}
              title="Debugging Agent"
              description="Finds and fixes bugs with intelligent recommendations."
              delay={0.2}
            />
            <AgentCard
              icon={<FileText className="w-8 h-8" />}
              title="Documentation Agent"
              description="Generates clear, developer-friendly docs instantly."
              delay={0.3}
            />
            <AgentCard
              icon={<Rocket className="w-8 h-8" />}
              title="Deployment Agent"
              description="Pushes your project live with seamless CI/CD support."
              delay={0.4}
            />
          </motion.div>
        </div>

        <div className="text-center container mx-auto px-4 pb-20 md:pb-32">
          <h2 className="text-4xl md:text-6xl font-bold font-headline bg-gradient-to-br from-primary via-accent to-blue-400 bg-clip-text text-transparent">
            Build Faster. Collaborate Smarter.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Let AI agents handle the heavy lifting, so you can focus on innovation.
          </p>
          <div className="mt-8">
            <Link href="/dashboard">
              <MovingBorderButton
                as="button"
                containerClassName="h-11 w-auto"
                borderRadius="0.5rem"
                className="bg-primary/90 text-primary-foreground hover:bg-primary shadow-[0_0_20px_theme(colors.primary/0.5)] hover:shadow-[0_0_30px_theme(colors.primary/0.7)] transition-shadow duration-300 px-8 py-2 rounded-md text-sm font-medium"
                >
                Get Started Free
              </MovingBorderButton>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

const AgentCard = ({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative p-6 bg-card/50 backdrop-blur-sm border border-border/20 rounded-xl text-center flex flex-col items-center"
    >
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 border border-primary/20 shadow-[0_0_15px_-2px_hsl(var(--primary)/0.3)]">
            <div className="text-primary">
                {icon}
            </div>
        </div>
        <h3 className="text-xl font-headline font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm">{description}</p>
      
      <motion.div
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 rounded-xl border-2 border-transparent bg-gradient-to-r from-primary/50 via-accent/50 to-blue-400/50 [mask-image:radial-gradient(ellipse_at_center,transparent_40%,black)] pointer-events-none"
      />
    </motion.div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-background border-t border-transparent relative z-20">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold font-headline">Neon Board</span>
            </Link>
            <p className="text-muted-foreground text-sm">AI Agent Team Collaboration for Software Development</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 col-span-3 gap-8">
            <div>
              <h4 className="font-headline font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Features</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Integrations</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Changelog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                <li><Link href="#" className="hovertext-primary transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-semibold mb-3">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Documentation</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">API Reference</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Community</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Support</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Neon Board. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="w-5 h-5" />
            </Link>
            <Link href="#" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </Link>
            <Link href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export const products = [
  {
    title: "Moonbeam",
    link: "https://gomoonbeam.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/moonbeam.png",
  },
  {
    title: "Cursor",
    link: "https://cursor.so",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/cursor.png",
  },
  {
    title: "Rogue",
    link: "https://userogue.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/rogue.png",
  },

  {
    title: "Editorially",
    link: "https://editorially.org",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/editorially.png",
  },
  {
    title: "Editrix AI",
    link: "https://editrix.ai",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/editrix.png",
  },
  {
    title: "Pixel Perfect",
    link: "https://app.pixelperfect.quest",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/pixelperfect.png",
  },

  {
    title: "Algochurn",
    link: "https://algochurn.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/algochurn.png",
  },
  {
    title: "Aceternity UI",
    link: "https://ui.aceternity.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/aceternityui.png",
  },
  {
    title: "Tailwind Master Kit",
    link: "https://tailwindmasterkit.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/tailwindmasterkit.png",
  },
  {
    title: "SmartBridge",
    link: "https://smartbridgetech.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/smartbridge.png",
  },
  {
    title: "Renderwork Studio",
    link: "https://renderwork.studio",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/renderwork.png",
  },

  {
    title: "Creme Digital",
    link: "https://cremedigital.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/cremedigital.png",
  },
  {
    title: "Golden Bells Academy",
    link: "https://goldenbellsacademy.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/goldenbellsacademy.png",
  },
  {
    title: "Invoker Labs",
    link: "https://invoker.lol",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/invoker.png",
  },
  {
    title: "E Free Invoice",
    link: "https://efreeinvoice.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/efreeinvoice.png",
  },
];

    

    