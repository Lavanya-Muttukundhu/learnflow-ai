import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Map, BookOpen, Brain } from "lucide-react";

interface HeroProps {
  onGenerateMap: (topic: string) => void;
}

const Hero = ({ onGenerateMap }: HeroProps) => {
  const [topic, setTopic] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onGenerateMap(topic.trim());
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-primary rounded-2xl shadow-node">
              <Brain className="w-12 h-12 text-primary-foreground" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-foreground">
            AI Learning Map
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Transform any topic into an interactive learning journey
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-4 my-12">
          <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl border border-border shadow-soft hover:shadow-node transition-all duration-300">
            <Map className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-semibold text-card-foreground mb-2">Visual Structure</h3>
            <p className="text-sm text-muted-foreground">
              See how concepts connect in an interactive graph
            </p>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl border border-border shadow-soft hover:shadow-node transition-all duration-300">
            <BookOpen className="w-8 h-8 text-secondary mb-3" />
            <h3 className="font-semibold text-card-foreground mb-2">Smart Resources</h3>
            <p className="text-sm text-muted-foreground">
              Get curated learning materials for each concept
            </p>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl border border-border shadow-soft hover:shadow-node transition-all duration-300">
            <Sparkles className="w-8 h-8 text-accent mb-3" />
            <h3 className="font-semibold text-card-foreground mb-2">AI Powered</h3>
            <p className="text-sm text-muted-foreground">
              Intelligent topic breakdown tailored to your level
            </p>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-card/80 backdrop-blur-sm p-8 rounded-2xl border border-border shadow-node">
            <label htmlFor="topic" className="block text-sm font-medium text-foreground mb-3">
              What would you like to learn?
            </label>
            <div className="flex gap-3">
              <Input
                id="topic"
                type="text"
                placeholder="e.g., Web Development, Gardening, Machine Learning..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="flex-1 h-12 text-base"
              />
              <Button 
                type="submit" 
                variant="hero" 
                size="lg"
                disabled={!topic.trim()}
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Map
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground mt-3">
              Enter any topic and let AI create a personalized learning roadmap
            </p>
          </div>
        </form>

        {/* Example Topics */}
        <div className="text-center space-y-3">
          <p className="text-sm text-muted-foreground">Try these examples:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["Web Development", "Data Science", "Photography", "Music Theory"].map((example) => (
              <Button
                key={example}
                variant="outline"
                size="sm"
                onClick={() => setTopic(example)}
                className="hover:border-primary hover:text-primary transition-smooth"
              >
                {example}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
