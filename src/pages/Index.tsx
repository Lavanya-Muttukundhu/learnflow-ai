import { useState } from "react";
import Hero from "@/components/Hero";
import LearningMapGenerator from "@/components/LearningMapGenerator";

const Index = () => {
  const [showMap, setShowMap] = useState(false);
  const [topic, setTopic] = useState("");

  const handleGenerateMap = (selectedTopic: string) => {
    setTopic(selectedTopic);
    setShowMap(true);
  };

  const handleBack = () => {
    setShowMap(false);
    setTopic("");
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      {!showMap ? (
        <Hero onGenerateMap={handleGenerateMap} />
      ) : (
        <LearningMapGenerator topic={topic} onBack={handleBack} />
      )}
    </div>
  );
};

export default Index;
