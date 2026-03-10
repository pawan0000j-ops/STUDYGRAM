import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { BookOpen, ArrowLeft, Mail, User, Phone, CheckCircle, CalendarDays, Users, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import authBackground from "@/assets/auth-background.jpg";

const SignUp = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        fullName: "",
        contactNumber: "",
        gender: "",
        age: "",
        createPassword: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePhone = (phone: string) => {
        const phoneRegex = /^[\d\s\-+()]{7,15}$/;
        return phone === "" || phoneRegex.test(phone);
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData({ ...formData, [field]: value });
        setErrors({ ...errors, [field]: "" });
    };

    const handleFinishSignIn = async () => {
        let newErrors: Record<string, string> = {};
        let hasError = false;

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
            hasError = true;
        } else if (!validateEmail(formData.email)) {
            newErrors.email = "Please enter a valid email address";
            hasError = true;
        }

        if (!formData.fullName.trim()) {
            newErrors.fullName = "Full name is required";
            hasError = true;
        }

        if (!formData.contactNumber.trim()) {
            newErrors.contactNumber = "Contact number is required";
            hasError = true;
        } else if (!validatePhone(formData.contactNumber)) {
            newErrors.contactNumber = "Please enter a valid phone number";
            hasError = true;
        }

        if (!formData.gender) {
            newErrors.gender = "Gender is required";
            hasError = true;
        }

        if (!formData.age.trim()) {
            newErrors.age = "Age is required";
            hasError = true;
        }

        if (!formData.createPassword.trim()) {
            newErrors.createPassword = "Password is required";
            hasError = true;
        } else if (formData.createPassword.length < 6) {
            newErrors.createPassword = "Password must be at least 6 characters";
            hasError = true;
        }

        if (hasError) {
            setErrors(newErrors);
            toast({
                title: "Missing Information",
                description: "Please fill in all required fields to continue.",
                variant: "destructive"
            });
            return;
        }

        try {
            const response = await fetch("http://localhost:3001/api/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    fullName: formData.fullName.trim(),
                    email: formData.email.trim(),
                    contactNumber: formData.contactNumber.trim(),
                    gender: formData.gender,
                    age: formData.age.trim(),
                    password: formData.createPassword,
                    credits: 100, // Welcome bonus
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                if (response.status === 409) {
                    toast({
                        title: "Account exists",
                        description: "An account with this email already exists. Please log in.",
                        variant: "destructive"
                    });
                    navigate("/get-started");
                    return;
                }
                throw new Error(data.error || "Failed to create account");
            }

            // Log the user in with data from server
            login(data.user);

            toast({
                title: "Welcome to StudyGram! 🎉",
                description: "Your account has been created successfully.",
            });

            navigate("/start-learning");
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "An error occurred during sign up",
                variant: "destructive"
            });
        }
    };

    return (
        <div className="min-h-screen relative">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${authBackground})` }}
            />
            <div className="absolute inset-0 bg-hero-overlay" />

            {/* Content */}
            <div className="relative z-10 min-h-screen flex flex-col">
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
                    </div>
                </header>

                <main className="flex-1 flex items-center justify-center px-4 py-8">
                    <Card className="w-full max-w-md shadow-elevated bg-card/95 backdrop-blur-sm">
                        <CardHeader className="text-center pb-4">
                            <div className="mx-auto w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center mb-4">
                                <User className="w-7 h-7 text-primary-foreground" />
                            </div>
                            <CardTitle className="font-display text-2xl md:text-3xl text-foreground">
                                Create Account
                            </CardTitle>
                            <CardDescription className="text-muted-foreground text-base">
                                Please enter your information to join us
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address <span className="text-destructive">*</span></Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={(e) => handleInputChange("email", e.target.value)}
                                        className={`pl-11 h-12 ${errors.email ? 'border-destructive' : ''}`}
                                    />
                                </div>
                                {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="fullName">Full Name <span className="text-destructive">*</span></Label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                    <Input
                                        id="fullName"
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={formData.fullName}
                                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                                        className={`pl-11 h-12 ${errors.fullName ? 'border-destructive' : ''}`}
                                    />
                                </div>
                                {errors.fullName && <p className="text-sm text-destructive">{errors.fullName}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="contactNumber">Contact Number <span className="text-destructive">*</span></Label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                    <Input
                                        id="contactNumber"
                                        type="tel"
                                        placeholder="Enter your phone number"
                                        value={formData.contactNumber}
                                        onChange={(e) => handleInputChange("contactNumber", e.target.value)}
                                        className={`pl-11 h-12 ${errors.contactNumber ? 'border-destructive' : ''}`}
                                    />
                                </div>
                                {errors.contactNumber && <p className="text-sm text-destructive">{errors.contactNumber}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="createPassword">Create Password <span className="text-destructive">*</span></Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                    <Input
                                        id="createPassword"
                                        type="password"
                                        placeholder="Create your password"
                                        value={formData.createPassword}
                                        onChange={(e) => handleInputChange("createPassword", e.target.value)}
                                        className={`pl-11 h-12 ${errors.createPassword ? 'border-destructive' : ''}`}
                                    />
                                </div>
                                {errors.createPassword && <p className="text-sm text-destructive">{errors.createPassword}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="gender">Gender <span className="text-destructive">*</span></Label>
                                    <div className="relative">
                                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                        <select
                                            id="gender"
                                            value={formData.gender}
                                            onChange={(e) => handleInputChange("gender", e.target.value)}
                                            className={`flex h-12 w-full items-center justify-between rounded-md border bg-background pl-11 pr-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none ${errors.gender ? 'border-destructive' : 'border-input'}`}
                                        >
                                            <option value="" disabled>Select gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    {errors.gender && <p className="text-sm text-destructive">{errors.gender}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="age">Age <span className="text-destructive">*</span></Label>
                                    <div className="relative">
                                        <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                        <Input
                                            id="age"
                                            type="number"
                                            min="1"
                                            max="120"
                                            placeholder="Age"
                                            value={formData.age}
                                            onChange={(e) => handleInputChange("age", e.target.value)}
                                            className={`pl-11 h-12 ${errors.age ? 'border-destructive' : ''}`}
                                        />
                                    </div>
                                    {errors.age && <p className="text-sm text-destructive">{errors.age}</p>}
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <Link to="/get-started" className="flex-none">
                                    <Button variant="outline" className="h-12 px-6 border-input hover:bg-muted w-full">
                                        <ArrowLeft className="w-5 h-5 mr-2" />
                                        Back
                                    </Button>
                                </Link>
                                <Button
                                    onClick={handleFinishSignIn}
                                    className="flex-1 h-12 bg-gradient-warm hover:opacity-90 transition-all duration-300 text-lg font-medium text-accent-foreground"
                                >
                                    <CheckCircle className="w-5 h-5 mr-2" />
                                    Finish Sign In
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </main>

                <footer className="py-6 text-center">
                    <p className="text-primary-foreground/70 text-sm">
                        © StudyGram · 100% Free Poultry Education
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default SignUp;
