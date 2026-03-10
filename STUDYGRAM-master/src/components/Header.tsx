import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, BookOpen, LogOut, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import LogoutDialog from "@/components/LogoutDialog";

interface HeaderProps {
  variant?: "default" | "explore";
}

const Header = ({ variant = "default" }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const navLinks = variant === "explore"
    ? []
    : [
      { label: "Home", href: "#home" },
      { label: "Topics", href: "#topics" },
      { label: "About", href: "#about" },
      { label: "Resources", href: "#resources" },
    ];

  const handleLogout = () => {
    logout();
    setShowLogoutDialog(false);
    navigate("/");
  };

  const getFirstName = (fullName: string) => {
    return fullName.split(" ")[0];
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl md:text-2xl font-semibold text-foreground">
                Study<span className="text-primary">Gram</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {variant === "explore" ? (
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  aria-label="Home"
                >
                  <Home className="w-6 h-6" />
                </Link>
              ) : (
                navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium"
                  >
                    {link.label}
                  </a>
                ))
              )}
            </nav>

            {/* Auth Section - Desktop */}
            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated && user ? (
                <div className="flex items-center gap-3">
                  <span className="text-foreground font-medium">
                    Hi, {getFirstName(user.fullName)}
                  </span>
                  <button
                    onClick={() => setShowLogoutDialog(true)}
                    className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
                    aria-label="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Button asChild className="bg-gradient-primary hover:opacity-90 transition-opacity">
                  <Link to="/get-started">Get Started</Link>
                </Button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden py-4 border-t border-border animate-fade-in">
              <div className="flex flex-col gap-4">
                {variant === "explore" ? (
                  <Link
                    to="/"
                    className="text-foreground hover:text-primary transition-colors duration-200 font-medium py-2 flex items-center gap-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Home className="w-5 h-5" />
                    Home
                  </Link>
                ) : (
                  navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-foreground hover:text-primary transition-colors duration-200 font-medium py-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))
                )}

                {isAuthenticated && user ? (
                  <div className="flex items-center justify-between py-2 mt-2 border-t border-border">
                    <span className="text-foreground font-medium">
                      Hi, {getFirstName(user.fullName)}
                    </span>
                    <button
                      onClick={() => {
                        setIsMenuOpen(false);
                        setShowLogoutDialog(true);
                      }}
                      className="flex items-center gap-2 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Logout</span>
                    </button>
                  </div>
                ) : (
                  <Button asChild className="bg-gradient-primary hover:opacity-90 transition-opacity w-full mt-2">
                    <Link to="/get-started" onClick={() => setIsMenuOpen(false)}>
                      Get Started
                    </Link>
                  </Button>
                )}
              </div>
            </nav>
          )}
        </div>
      </header>

      <LogoutDialog
        open={showLogoutDialog}
        onOpenChange={setShowLogoutDialog}
        onConfirm={handleLogout}
      />
    </>
  );
};

export default Header;
