import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ProjectCard } from './project-card';

const projects = [
  {
    id: 'PROJ-001',
    name: 'Daily Planner AI',
    lastAccessed: '2 days ago',
    accentColor: 'orange',
  },
  {
    id: 'PROJ-007',
    name: 'Fitness Tracker',
    lastAccessed: '5 days ago',
    accentColor: 'green',
  },
  {
    id: 'PROJ-003',
    name: 'Recipe Recommender',
    lastAccessed: '1 week ago',
    accentColor: 'blue',
  },
  {
    id: 'PROJ-012',
    name: 'Portfolio Website V2',
    lastAccessed: '2 weeks ago',
    accentColor: 'purple',
  },
];

export function ProjectsList() {
  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg h-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">My Projects</CardTitle>
        <CardDescription>
          Your collection of AI-generated prototypes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </CardContent>
    </div>
  );
}
