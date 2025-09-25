import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Lightbulb, Wand2 } from 'lucide-react';

export function PromptBar() {
  return (
    <Card className="bg-card/50 backdrop-blur-sm border border-border/50 h-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          Prototype an app with AI
        </CardTitle>
        <CardDescription>
          Describe your app idea, and let our AI bring it to life.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-4">
            <Textarea
              className="min-h-[120px] bg-background/50 focus:bg-background transition-colors"
              placeholder="An app that helps me plan my day by creating a smart schedule..."
            />
            <Button type="submit" className="w-full">
              <Wand2 className="mr-2 h-4 w-4" />
              Generate Proposal
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or</span>
              </div>
            </div>
            <Button variant="outline">
              <Lightbulb className="mr-2 h-4 w-4" />
              Sample Prompts
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
