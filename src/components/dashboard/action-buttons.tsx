import { Button } from '@/components/ui/button';
import { GitBranch, PlusSquare } from 'lucide-react';

export function ActionButtons() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
      <Button
        variant="outline"
        className="w-full sm:w-auto border-primary/50 text-primary-foreground/80 hover:bg-primary/10 hover:text-primary-foreground hover:shadow-[0_0_15px_-3px_hsl(var(--primary)),inset_0_0_0_1px_hsl(var(--primary))] transition-shadow duration-300"
      >
        <GitBranch className="mr-2 h-4 w-4" />
        Import Repo
      </Button>
      <Button
        variant="outline"
        className="w-full sm:w-auto border-accent/50 text-primary-foreground/80 hover:bg-accent/10 hover:text-primary-foreground hover:shadow-[0_0_15px_-3px_hsl(var(--accent)),inset_0_0_0_1px_hsl(var(--accent))] transition-shadow duration-300"
      >
        <PlusSquare className="mr-2 h-4 w-4" />
        New Workspace
      </Button>
    </div>
  );
}
