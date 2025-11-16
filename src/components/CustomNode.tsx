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
        return "bg-node-beginner border-node-beginner/20";
      case "intermediate":
        return "bg-node-intermediate border-node-intermediate/20";
      case "advanced":
        return "bg-node-advanced border-node-advanced/20";
      default:
        return "bg-node-primary border-node-primary/20";
    }
  };

  const getLevelTextColor = () => {
    switch (data.level) {
      case "beginner":
        return "text-node-beginner";
      case "intermediate":
        return "text-node-intermediate";
      case "advanced":
        return "text-node-advanced";
      default:
        return "text-node-primary";
    }
  };

  return (
    <>
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-2.5 h-2.5 !bg-primary border-2 border-background" 
      />
      
      <Card className="w-[280px] shadow-soft hover:shadow-node transition-all duration-300 border hover:border-primary/50 bg-card/95 backdrop-blur">
        <CardHeader className="pb-2.5 pt-3.5 px-4">
          <div className="flex items-center gap-2 mb-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${getLevelColor()}`} />
            <span className={`text-[10px] font-semibold uppercase tracking-wider ${getLevelTextColor()}`}>
              {data.level}
            </span>
          </div>
          <CardTitle className="text-base font-bold leading-tight">
            {data.label}
          </CardTitle>
          <CardDescription className="text-xs mt-1.5 line-clamp-2">
            {data.description}
          </CardDescription>
        </CardHeader>
        
        {data.resources && data.resources.length > 0 && (
          <CardContent className="pt-0 pb-3.5 px-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wide">
                <BookOpen className="w-3 h-3" />
                <span>Resources</span>
              </div>
              <div className="space-y-1">
                {data.resources.slice(0, 3).map((resource, idx) => (
                  <div
                    key={idx}
                    className="text-[11px] text-muted-foreground hover:text-primary cursor-pointer flex items-start gap-1.5 group transition-colors"
                  >
                    <ExternalLink className="w-2.5 h-2.5 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    <span className="line-clamp-1 leading-tight">{resource}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        )}
      </Card>
      
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-2.5 h-2.5 !bg-primary border-2 border-background" 
      />
    </>
  );
});

CustomNode.displayName = "CustomNode";

export default CustomNode;
