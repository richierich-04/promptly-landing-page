
"use client";
import React from "react";
import { HeroParallax } from "@/components/ui/hero-parallax";
import Link from "next/link";
import { Button as MovingBorderButton } from "@/components/ui/moving-border";
import { Code2, Bug, TestTube, FileText, Rocket, Sparkles, Twitter, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signInWithGithub, signInWithGoogle } from "@/firebase/auth";

const GoogleIcon = () => (
  <svg className="w-5 h-5 mr-2" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
    <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
    <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.657-3.356-11.303-8H6.306C9.656,39.663,16.318,44,24,44z" />
    <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.022,35.242,44,30.038,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
  </svg>
);

const handleSignIn = async (e: React.FormEvent) => {
  e.preventDefault();
  // This is a placeholder for email/password sign-in.
  // The logic needs to be implemented using Firebase Authentication.
  alert('Email/password sign in not implemented yet.');
};

const handleOAuth = async (provider: 'google' | 'github') => {
  try {
    let userCredential;
    if (provider === 'google') {
      userCredential = await signInWithGoogle();
    } else {
      userCredential = await signInWithGithub();
    }
    
    if (userCredential?.user) {
      window.location.href = '/dashboard';
    }
  } catch (error) {
    console.error(`Error signing in with ${provider}`, error);
    // You might want to show a toast notification to the user here.
  }
};


export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background bg-dot-white/[0.1] relative overflow-hidden">
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className="relative z-10">
        <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-4 container mx-auto">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold">Neon Board</span>
          </Link>
          <Dialog>
            <DialogTrigger asChild>
              <MovingBorderButton
                as="button"
                containerClassName="h-11 w-auto"
                borderRadius="0.5rem"
                borderClassName="bg-[radial-gradient(var(--dark-purple)_40%,transparent_60%)]"
                className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:scale-105 hover:shadow-lg transition-all duration-300 px-8 py-2 rounded-md text-sm font-medium"
              >
                Get Started
              </MovingBorderButton>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-card/80 backdrop-blur-sm border-border/20 p-0 overflow-hidden">
              <div className="relative p-8">
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary via-accent to-blue-400 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
                <div className="absolute inset-px rounded-lg bg-card" />
                <div className="relative">
                  <DialogHeader className="text-center items-center mb-6">
                    <DialogTitle className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-primary via-accent to-blue-400">
                      Welcome to Neon Board
                    </DialogTitle>
                    <DialogDescription>
                      Sign in to your account to continue.
                    </DialogDescription>
                  </DialogHeader>

                  <form className="space-y-4" onSubmit={handleSignIn}>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="alex@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input id="password" type="password" />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground hover:scale-105 hover:shadow-lg transition-all duration-300">
                      Sign In
                    </Button>
                  </form>

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border/50" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-2 text-muted-foreground">
                        Or continue with
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <Button variant="outline" className="w-full" onClick={() => handleOAuth('google')}>
                      <GoogleIcon />
                      Continue with Google
                    </Button>
                    <Button variant="outline" className="w-full" onClick={() => handleOAuth('github')}>
                      <Github className="mr-2 h-5 w-5" />
                      Continue with GitHub
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </header>
        <HeroParallax products={products} />
      
        <div className="bg-transparent relative z-20">
          <div className="container mx-auto px-4 py-20 md:py-32">
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-primary via-accent to-blue-400 bg-clip-text text-transparent">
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
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-primary via-accent to-blue-400 bg-clip-text text-transparent">
              Build Faster. Collaborate Smarter.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Let AI agents handle the heavy lifting, so you can focus on innovation.
            </p>
            <div className="mt-8">
              <Dialog>
                <DialogTrigger asChild>
                  <MovingBorderButton
                    as="button"
                    containerClassName="h-11 w-auto"
                    borderRadius="0.5rem"
                    borderClassName="bg-[radial-gradient(var(--dark-purple)_40%,transparent_60%)]"
                    className="bg-primary/90 text-primary-foreground hover:bg-primary shadow-[0_0_20px_theme(colors.primary/0.5)] hover:shadow-[0_0_30px_theme(colors.primary/0.7)] transition-shadow duration-300 px-8 py-2 rounded-md text-sm font-medium"
                  >
                    Get Started Free
                  </MovingBorderButton>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md bg-card/80 backdrop-blur-sm border-border/20 p-0 overflow-hidden">
                  <div className="relative p-8">
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary via-accent to-blue-400 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
                    <div className="absolute inset-px rounded-lg bg-card" />
                    <div className="relative">
                      <DialogHeader className="text-center items-center mb-6">
                        <DialogTitle className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-primary via-accent to-blue-400">
                          Welcome to Neon Board
                        </DialogTitle>
                        <DialogDescription>
                          Sign in to your account to continue.
                        </DialogDescription>
                      </DialogHeader>

                      <form className="space-y-4" onSubmit={handleSignIn}>
                        <div className="space-y-2">
                          <Label htmlFor="email-2">Email</Label>
                          <Input id="email-2" type="email" placeholder="alex@example.com" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="password-2">Password</Label>
                          <Input id="password-2" type="password" />
                        </div>
                        <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground hover:scale-105 hover:shadow-lg transition-all duration-300">
                          Sign In
                        </Button>
                      </form>

                      <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                          <span className="w-full border-t border-border/50" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-card px-2 text-muted-foreground">
                            Or continue with
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4">
                         <Button variant="outline" className="w-full" onClick={() => handleOAuth('google')}>
                            <GoogleIcon />
                            Continue with Google
                         </Button>
                         <Button variant="outline" className="w-full" onClick={() => handleOAuth('github')}>
                            <Github className="mr-2 h-5 w-5" />
                            Continue with GitHub
                          </Button>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}

const AgentCard = ({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ delay, duration: 0.5 }}
      className="relative p-px overflow-hidden rounded-xl"
    >
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary via-accent to-blue-400 opacity-0 group-hover:opacity-70 transition-opacity duration-300" />
      <div className="relative p-6 bg-card/80 backdrop-blur-sm rounded-xl text-center flex flex-col items-center h-full">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 border border-primary/20 shadow-[0_0_15px_-2px_hsl(var(--primary)/0.3)]">
          <div className="text-primary">
            {icon}
          </div>
        </div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm flex-grow">{description}</p>
      </div>
    </motion.div>
  );
};


const Footer = () => {
  return (
    <footer className="bg-transparent border-t border-transparent relative z-20">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold">Neon Board</span>
            </Link>
            <p className="text-muted-foreground text-sm">AI Agent Team Collaboration for Software Development</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 col-span-3 gap-8">
            <div>
              <h4 className="font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Features</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Integrations</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Changelog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                <li><Link href="#" className="hovertext-primary transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Resources</h4>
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

    