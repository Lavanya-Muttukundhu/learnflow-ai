import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import LearningMap from "./LearningMap";
import LevelFilter from "./LevelFilter";

interface LearningMapGeneratorProps {
  topic: string;
  onBack: () => void;
}

export interface LearningNode {
  id: string;
  label: string;
  description: string;
  resources: string[];
  level: "beginner" | "intermediate" | "advanced";
  children?: string[];
}

export interface MapData {
  topic: string;
  nodes: LearningNode[];
}

const LearningMapGenerator = ({ topic, onBack }: LearningMapGeneratorProps) => {
  const [mapData, setMapData] = useState<MapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const { toast } = useToast();

  useEffect(() => {
    generateLearningMap();
  }, [topic]);

  const generateLearningMap = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-learning-map", {
        body: { topic, level: selectedLevel === "all" ? undefined : selectedLevel },
      });

      if (error) {
        console.error("Error generating learning map:", error);
        toast({
          title: "Error",
          description: error.message || "Failed to generate learning map. Please try again.",
          variant: "destructive",
        });
        return;
      }

      if (data?.mapData) {
        setMapData(data.mapData);
      }
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLevelChange = (level: string) => {
    setSelectedLevel(level);
  };

  const handleRegenerate = () => {
    generateLearningMap();
  };

  return (
    <div className="min-h-screen p-4 md:p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-card/80 backdrop-blur-sm p-6 rounded-2xl border border-border shadow-soft">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                {topic}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Interactive Learning Roadmap
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <LevelFilter
              selectedLevel={selectedLevel}
              onLevelChange={handleLevelChange}
            />
            <Button
              variant="outline"
              onClick={handleRegenerate}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                "Regenerate"
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="max-w-7xl mx-auto">
        {loading ? (
          <div className="h-[700px] flex items-center justify-center bg-card/30 backdrop-blur-sm rounded-2xl border border-border/50">
            <div className="text-center space-y-4">
              <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto" />
              <p className="text-lg text-muted-foreground">
                Generating your learning map...
              </p>
            </div>
          </div>
        ) : mapData ? (
          <LearningMap mapData={mapData} selectedLevel={selectedLevel} />
        ) : (
          <div className="h-[600px] flex items-center justify-center bg-card/50 backdrop-blur-sm rounded-2xl border border-border">
            <p className="text-muted-foreground">No map data available</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LearningMapGenerator;
