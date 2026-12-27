import { Badge } from '@/components/ui/badge';
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock } from 'lucide-react';

interface RequirementCardProps {
  title: string;
  description: string;
  badge: string;
}

export function RequirementCard({ title, description, badge }: RequirementCardProps) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="bg-muted aspect-video w-full flex justify-center items-center">
        <Lock className="text-muted-foreground" size={26} />
      </div>
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{badge}</Badge>
        </CardAction>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  );
}
