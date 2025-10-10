"use client";

import { motion } from 'framer-motion';
import { ActionButtons } from '@/components/dashboard/action-buttons';
import { DashboardHeader } from '@/components/dashboard/header';
import { ProjectsList } from '@/components/dashboard/projects-list';
import { PromptBar } from '@/components/dashboard/prompt-bar';
import { useUser } from '@/firebase';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const slideLeftVariants = {
  hidden: { opacity: 0, x: -50, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};

const slideRightVariants = {
  hidden: { opacity: 0, x: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};

const slideUpVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();

  return (
    <div className="min-h-screen w-full bg-background bg-dot-white/[0.1] relative overflow-hidden">
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <motion.main
        className="container mx-auto px-4 py-8 md:py-12 relative z-10"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants}>
          <DashboardHeader user={user} isLoading={isUserLoading} />
        </motion.div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <motion.div className="lg:col-span-2" variants={slideLeftVariants}>
            <PromptBar />
          </motion.div>
          <motion.div className="lg:col-span-3" variants={slideRightVariants}>
            <ProjectsList />
          </motion.div>
        </div>

        <motion.div variants={slideUpVariants}>
          <ActionButtons />
        </motion.div>
      </motion.main>
    </div>
  );
}
