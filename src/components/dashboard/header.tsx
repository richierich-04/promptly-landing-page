import { User } from "firebase/auth";
import { Skeleton } from "@/components/ui/skeleton";

type DashboardHeaderProps = {
  user: User | null;
  isLoading: boolean;
};

export function DashboardHeader({ user, isLoading }: DashboardHeaderProps) {
  const welcomeMessage = user?.displayName
    ? `Hello, ${user.displayName.split(' ')[0]}, Welcome Back`
    : 'Welcome Back';

  return (
    <header className="text-center">
      {isLoading ? (
        <Skeleton className="h-12 w-3/4 mx-auto rounded-md" />
      ) : (
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-br from-primary via-accent to-blue-400 bg-clip-text text-transparent">
          {welcomeMessage}
        </h1>
      )}
      <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
        Let's build the future, one component at a time. What are we creating today?
      </p>
    </header>
  );
}
