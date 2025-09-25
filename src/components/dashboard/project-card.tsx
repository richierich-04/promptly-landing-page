import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

type Project = {
  id: string;
  name: string;
  lastAccessed: string;
  accentColor: string;
};

const accentColorClasses = {
  orange:
    'hover:shadow-[0_0_25px_-5px_#f97316,inset_0_0_0_1px_#f9731644] border-[#f9731644]',
  green:
    'hover:shadow-[0_0_25px_-5px_#22c55e,inset_0_0_0_1px_#22c55e44] border-[#22c55e44]',
  blue: 'hover:shadow-[0_0_25px_-5px_#3b82f6,inset_0_0_0_1px_#3b82f644] border-[#3b82f644]',
  purple:
    'hover:shadow-[0_0_25px_-5px_#a855f7,inset_0_0_0_1px_#a855f744] border-[#a855f744]',
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card
      className={cn(
        'bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 group',
        accentColorClasses[project.accentColor as keyof typeof accentColorClasses]
      )}
    >
      <CardHeader className="flex flex-row items-start justify-between pb-2">
        <CardTitle className="text-lg font-medium font-headline">
          {project.name}
        </CardTitle>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 opacity-50 group-hover:opacity-100 flex-shrink-0 -mt-1 -mr-2"
            >
              <MoreHorizontal className="h-4 w-4" />
              <span className="sr-only">More options</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem>Share</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive">
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <div className="text-sm text-muted-foreground space-y-1">
          <Badge variant="outline" className="font-mono">
            {project.id}
          </Badge>
          <p>Last accessed: {project.lastAccessed}</p>
        </div>
      </CardContent>
    </Card>
  );
}
