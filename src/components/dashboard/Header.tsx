import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { RefreshCw, Settings, LogOut } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Logo } from '@/components/brand/Logo';
import { toast } from 'sonner';

interface HeaderProps {
  onRegenerate: () => void;
  isLoading: boolean;
}

export const Header = ({ onRegenerate, isLoading }: HeaderProps) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { signOut, user } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success('Signed out');
    } catch (error) {
      toast.error('Could not sign out. Try again.');
    }
  };

  return (
    <header className="sticky top-0 z-50 app-bar">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Logo />

        <div className="flex items-center gap-1.5">
          {user && (
            <span className="mr-2 hidden max-w-[160px] truncate text-xs text-muted-foreground md:block">
              {user.email}
            </span>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/settings')}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Settings"
            title="Settings"
          >
            <Settings className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleLogout}
            className="text-muted-foreground hover:text-destructive"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut className="w-5 h-5" />
          </Button>
          <Button variant="default" onClick={onRegenerate} disabled={isLoading} className="ml-1 gap-2">
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">{isLoading ? t.generating : t.regenerate}</span>
          </Button>
        </div>
      </div>
    </header>
  );
};
