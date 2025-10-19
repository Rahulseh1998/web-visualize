import { Link, useLocation } from 'react-router-dom'
import { Moon, Sun, Settings, Sparkles, Image, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/components/theme-provider'

export default function Header() {
  const { theme, setTheme } = useTheme()
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2 font-semibold text-xl">
            <Sparkles className="h-6 w-6 text-primary" />
            <span>VisualizeAI</span>
          </Link>
        </div>

        <nav className="flex items-center gap-4">
          <Link to="/">
            <Button
              variant={location.pathname === '/' ? 'default' : 'ghost'}
              size="sm"
            >
              Home
            </Button>
          </Link>

          <Link to="/gallery">
            <Button
              variant={location.pathname === '/gallery' ? 'default' : 'ghost'}
              size="sm"
            >
              <Image className="h-4 w-4 mr-2" />
              Gallery
            </Button>
          </Link>

          <Link to="/documents">
            <Button
              variant={location.pathname.startsWith('/documents') ? 'default' : 'ghost'}
              size="sm"
            >
              <FileText className="h-4 w-4 mr-2" />
              Documents
            </Button>
          </Link>

          <Link to="/settings">
            <Button
              variant={location.pathname === '/settings' ? 'default' : 'ghost'}
              size="sm"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        </nav>
      </div>
    </header>
  )
}
