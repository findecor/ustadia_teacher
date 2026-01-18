import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Headphones,
  MessageCircle,
  Languages,
  PenTool,
  ChevronRight,
  BookMarked,
} from "lucide-react";
import type { Unit, Section } from "@/components/lessons/types";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/LanguageProvider";
import { useParams, useNavigate } from "react-router-dom";

interface UnitCardProps {
  unit: Unit;
  index: number;
}

const sectionTypeIcons: Record<Section["type"], React.ReactNode> = {
  reading: <BookOpen className="h-3.5 w-3.5" />,
  listening: <Headphones className="h-3.5 w-3.5" />,
  speaking: <MessageCircle className="h-3.5 w-3.5" />,
  grammar: <Languages className="h-3.5 w-3.5" />,
  writing: <PenTool className="h-3.5 w-3.5" />,
  vocabulary: <BookMarked className="h-3.5 w-3.5" />,
};

const sectionTypeColors: Record<Section["type"], string> = {
  reading: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  listening: "bg-purple-500/10 text-purple-600 border-purple-500/20",
  speaking: "bg-green-500/10 text-green-600 border-green-500/20",
  grammar: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  writing: "bg-pink-500/10 text-pink-600 border-pink-500/20",
  vocabulary: "bg-teal-500/10 text-teal-600 border-teal-500/20",
};

export function UnitCard({ unit, index }: UnitCardProps) {
  const { id } = useParams<{ id: string }>();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const sectionCounts = unit.sections.reduce(
    (acc, section) => {
      acc[section.type] = (acc[section.type] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-card-hover hover:border-primary/20",
        "animate-fadeIn",
      )}
      onClick={() => navigate(`/lessons/${id}/units/${unit.id}`)}
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-semibold">
            {index}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground">{unit.title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-1">
              {unit.description}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 flex-wrap justify-end">
              {Object.entries(sectionCounts).map(([type, count]) => (
                <Badge
                  key={type}
                  variant="outline"
                  className={cn(
                    "gap-1 text-xs",
                    sectionTypeColors[type as Section["type"]],
                  )}
                >
                  {sectionTypeIcons[type as Section["type"]]}
                  {count}
                </Badge>
              ))}
              {unit.sections.length === 0 && (
                <span className="text-xs text-muted-foreground">
                  {t("section.empty")}
                </span>
              )}
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
