import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { BookOpen, ArrowRight, Mail, User, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import authBackground from "@/assets/auth-background.jpg";

const GetStarted = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login, isAuthenticated } = useAuth();
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/#topics");
    }
  }, [isAuthenticated, navigate]);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = async () => {
    let newErrors = { email: "", password: "" };
    let hasError = false;

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      hasError = true;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
      hasError = true;
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    setErrors({ email: "", password: "" });
    setIsTransitioning(true);

    try {
      const response = await fetch("http://localhost:3001/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 404) {
          setErrors({ email: data.error, password: "" });
        } else if (response.status === 401) {
          setErrors({ email: "", password: data.error });
        } else {
          toast({
            title: "Error",
            description: data.error || "Failed to log in",
            variant: "destructive"
          });
        }
        setIsTransitioning(false);
        return;
      }

      // Login successful
      login(data.user);
      toast({
        title: "Welcome back! 🎉",
        description: "Successfully logged in.",
      });
      navigate("/#topics");
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Could not connect to the server",
        variant: "destructive"
      });
      setIsTransitioning(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: "" });
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${authBackground})` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-hero-overlay" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="py-4 px-4 md:px-8">
          <div className="container mx-auto flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl md:text-2xl font-semibold text-primary-foreground">
                Study<span className="text-secondary">Gram</span>
              </span>
            </Link>

            <nav className="flex items-center gap-6">
              <Link
                to="/"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors font-medium"
              >
                Home
              </Link>
              <Link
                to="/#topics"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors font-medium"
              >
                Topics
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center px-4 py-8">
          <Card className={`w-full max-w-md shadow-elevated bg-card/95 backdrop-blur-sm transition-all duration-300 ${isTransitioning ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}>
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center mb-4">
                <User className="w-7 h-7 text-primary-foreground" />
              </div>
              <CardTitle className="font-display text-2xl md:text-3xl text-foreground">
                Log In to StudyGram
              </CardTitle>
              <CardDescription className="text-muted-foreground text-base">
                Welcome back to your poultry farming journey
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="space-y-4 animate-fade-in">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-medium">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your registered email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                      className={`pl-11 h-12 bg-background border-input focus:border-primary ${errors.email ? 'border-destructive' : ''}`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-foreground font-medium">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                      className={`pl-11 h-12 bg-background border-input focus:border-primary ${errors.password ? 'border-destructive' : ''}`}
                    />
                  </div>
                  {errors.password && (
                    <p className="text-sm text-destructive">{errors.password}</p>
                  )}
                </div>

                <Button
                  onClick={handleLogin}
                  disabled={isTransitioning}
                  className="w-full h-12 bg-gradient-primary hover:opacity-90 transition-all duration-300 text-lg font-medium"
                >
                  {isTransitioning ? "Logging in..." : "Log In"}
                  {!isTransitioning && <ArrowRight className="w-5 h-5 ml-2" />}
                </Button>
              </div>

              {/* Help Text */}
              <div className="text-center pt-4 border-t border-border mt-6">
                <p className="text-sm text-muted-foreground mb-4">
                  Don't have an account in StudyGram?
                </p>
                <Link to="/signup">
                  <Button variant="outline" className="w-full h-12 font-medium">
                    Sign Up Now
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>

        {/* Footer */}
        <footer className="py-6 text-center">
          <p className="text-primary-foreground/70 text-sm">
            © StudyGram · 100% Free Poultry Education
          </p>
        </footer>
      </div>
    </div>
  );
};

export default GetStarted;
