import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Layers, Calendar } from "lucide-react";
import type { Method } from "@/pages/Lessons";
import { cn } from "@/lib/utils";

interface MethodCardProps {
  method: Method;
  onClick: () => void;
  style?: React.CSSProperties;
}

export function MethodCard({ method, onClick, style }: MethodCardProps) {
  const totalSections = method.units.reduce((acc, unit) => acc + unit.sections.length, 0);

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-card-hover hover:-translate-y-1",
        "animate-fadeIn"
      )}
      onClick={onClick}
      style={style}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate">{method.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{method.description}</p>
          </div>
          <Badge variant={method.status === "published" ? "default" : "secondary"}>
            {method.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Layers className="h-4 w-4" />
            <span>{method.units.length} units</span>
          </div>
          <div className="flex items-center gap-1.5">
            <BookOpen className="h-4 w-4" />
            <span>{totalSections} sections</span>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" />
          <span>Updated {method.updatedAt}</span>
        </div>
      </CardContent>
    </Card>
  );
}
