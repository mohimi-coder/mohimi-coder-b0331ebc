
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="w-9 h-9 bg-background/20 hover:bg-background/40 border border-border/20 hover:border-border/40 transition-all duration-300"
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4 text-tech-blue" />
      ) : (
        <Moon className="h-4 w-4 text-tech-purple" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
};

export default ThemeToggle;
