import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface LevelFilterProps {
  selectedLevel: string;
  onLevelChange: (level: string) => void;
}

const LevelFilter = ({ selectedLevel, onLevelChange }: LevelFilterProps) => {
  return (
    <Select value={selectedLevel} onValueChange={onLevelChange}>
      <SelectTrigger className="w-[160px]">
        <SelectValue placeholder="All Levels" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Levels</SelectItem>
        <SelectItem value="beginner">Beginner</SelectItem>
        <SelectItem value="intermediate">Intermediate</SelectItem>
        <SelectItem value="advanced">Advanced</SelectItem>
      </SelectContent>
    </Select>
  );
};

export default LevelFilter;
