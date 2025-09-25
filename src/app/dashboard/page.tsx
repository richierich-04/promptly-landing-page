import { ActionButtons } from '@/components/dashboard/action-buttons';
import { DashboardHeader } from '@/components/dashboard/header';
import { ProjectsList } from '@/components/dashboard/projects-list';
import { PromptBar } from '@/components/dashboard/prompt-bar';

export default function DashboardPage() {
  return (
    <div className="min-h-screen w-full bg-background bg-dot-white/[0.1] relative">
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <main className="container mx-auto px-4 py-8 md:py-12 relative z-10">
        <DashboardHeader />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-2">
            <PromptBar />
          </div>
          <div className="lg:col-span-3">
            <ProjectsList />
          </div>
        </div>

        <ActionButtons />
      </main>
    </div>
  );
}
