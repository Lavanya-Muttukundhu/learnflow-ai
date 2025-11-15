import { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ExternalLink } from "lucide-react";

interface CustomNodeProps {
  data: {
    label: string;
    description: string;
    resources: string[];
    level: "beginner" | "intermediate" | "advanced";
  };
}

const CustomNode = memo(({ data }: CustomNodeProps) => {
  const getLevelColor = () => {
    switch (data.level) {
      case "beginner":
        return "bg-node-beginner text-white";
      case "intermediate":
        return "bg-node-intermediate text-white";
      case "advanced":
        return "bg-node-advanced text-white";
      default:
        return "bg-node-primary text-white";
    }
  };

  return (
    <>
      <Handle type="target" position={Position.Top} className="w-3 h-3 !bg-primary" />
      
      <Card className="min-w-[280px] max-w-[320px] shadow-node hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-lg font-semibold">{data.label}</CardTitle>
            <Badge className={`${getLevelColor()} text-xs shrink-0`}>
              {data.level}
            </Badge>
          </div>
          <CardDescription className="text-sm mt-2">
            {data.description}
          </CardDescription>
        </CardHeader>
        
        {data.resources && data.resources.length > 0 && (
          <CardContent className="pt-0">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <BookOpen className="w-4 h-4" />
                <span>Learning Resources</span>
              </div>
              <div className="space-y-1">
                {data.resources.slice(0, 3).map((resource, idx) => (
                  <div
                    key={idx}
                    className="text-xs text-primary hover:text-primary/80 cursor-pointer flex items-center gap-1 group"
                  >
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="truncate">{resource}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        )}
      </Card>
      
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 !bg-primary" />
    </>
  );
});

CustomNode.displayName = "CustomNode";

export default CustomNode;
