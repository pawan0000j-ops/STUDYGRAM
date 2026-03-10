import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { BookOpen, CheckCircle, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";


const StartLearning = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col">
            <Header variant="explore" />
            <main className="flex-grow container mx-auto px-4 pt-24 pb-8">
                {/* User Banner Section */}
                {user && (
                    <div className="bg-gradient-to-r from-amber-600 to-orange-700 rounded-2xl shadow-xl p-8 mb-10 overflow-hidden relative">
                        {/* Decorative background elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-500/10 rounded-full -ml-10 -mb-10 blur-xl"></div>

                        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-center gap-6">
                            {/* Avatar */}
                            <div className="w-24 h-24 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-full flex items-center justify-center text-white text-3xl font-display font-bold shadow-lg flex-shrink-0">
                                {user.fullName.charAt(0).toUpperCase()}
                            </div>

                            {/* User Info */}
                            <div className="text-center md:text-left flex-grow">
                                <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                                    Welcome back, {user.fullName}!
                                </h1>
                                <p className="text-orange-50 text-lg mb-4">
                                    Ready to continue your journey in poultry farming?
                                </p>

                                {/* Credits Badge */}
                                <div className="inline-flex items-center gap-2 bg-black/30 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                                    <div className="w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center shadow-lg">
                                        <span className="text-yellow-950 font-bold text-xs">₵</span>
                                    </div>
                                    <span className="text-white font-medium">
                                        {user.credits || 0} Credits
                                    </span>
                                    <span className="text-orange-200 text-xs ml-1 border-l border-white/20 pl-2">
                                        Leaf Level 1
                                    </span>
                                </div>
                            </div>

                            {/* Action Button */}
                            <div className="mt-4 md:mt-0 flex-shrink-0">
                                <button
                                    onClick={() => navigate('/explore-topics')}
                                    className="bg-white text-orange-700 hover:bg-orange-50 font-semibold py-3 px-8 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 flex items-center gap-2 text-lg"
                                >
                                    Join Course
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* User Dashboard Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <button
                        onClick={() => navigate('/enrolled-courses')}
                        className="bg-white p-6 rounded-xl shadow-card hover:shadow-elevated hover:scale-105 transition-all duration-300 border border-border group text-left"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                                <BookOpen className="w-8 h-8 text-primary" />
                            </div>
                            <span className="text-3xl font-bold text-foreground">0</span>
                        </div>
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Enrolled Courses</h3>
                        <p className="text-sm text-muted-foreground mt-1">Access your active learning modules</p>
                    </button>

                    <button className="bg-white p-6 rounded-xl shadow-card hover:shadow-elevated hover:scale-105 transition-all duration-300 border border-border group text-left">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-secondary/10 rounded-lg group-hover:bg-secondary/20 transition-colors">
                                <CheckCircle className="w-8 h-8 text-secondary" />
                            </div>
                            <span className="text-3xl font-bold text-foreground">0</span>
                        </div>
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-secondary transition-colors">Finished Courses</h3>
                        <p className="text-sm text-muted-foreground mt-1">Review completed topics</p>
                    </button>

                    <button className="bg-white p-6 rounded-xl shadow-card hover:shadow-elevated hover:scale-105 transition-all duration-300 border border-border group text-left">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-amber-100 rounded-lg group-hover:bg-amber-200 transition-colors">
                                <Award className="w-8 h-8 text-amber-600" />
                            </div>
                            <span className="text-3xl font-bold text-foreground">0</span>
                        </div>
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-amber-600 transition-colors">Certificates</h3>
                        <p className="text-sm text-muted-foreground mt-1">View your earned achievements</p>
                    </button>
                </div>



                {/* Introduction to Poultry Farming Section */}
                <div className="bg-white rounded-lg shadow-md p-8 border border-gray-100">
                    <h2 className="font-display text-3xl font-bold text-gray-800 mb-6">Introduction to Poultry Farming</h2>

                    <div className="space-y-6 text-gray-700 leading-relaxed">
                        <p>
                            Poultry farming is the form of animal husbandry which raises domesticated birds such as chickens, ducks, turkeys and geese to produce meat or eggs for food. It has originated from the agricultural era. Poultry - mostly chickens - are farmed in great numbers. More than 60 billion chickens are killed for consumption annually.
                        </p>

                        <h3 className="text-xl font-semibold text-primary mt-4">Why Poultry Farming?</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Source of Protein:</strong> Poultry meat and eggs are a rich source of high-quality protein, essential vitamins, and minerals.</li>
                            <li><strong>Economic Value:</strong> It provides a significant source of income and employment opportunities, especially in rural areas.</li>
                            <li><strong>Rapid Return on Investment:</strong> Compared to other livestock, poultry grows faster and provides a quicker return on investment.</li>
                            <li><strong>Manure:</strong> The waste from poultry farming is a valuable organic fertilizer for crops.</li>
                        </ul>

                        <h3 className="text-xl font-semibold text-primary mt-4">Key Areas of Focus</h3>
                        <p>
                            Successful poultry farming requires knowledge in several key areas:
                        </p>
                        <div className="grid md:grid-cols-2 gap-4 mt-4">
                            <div className="p-4 bg-secondary/10 rounded-lg">
                                <h4 className="font-bold text-secondary mb-2">Housing & Environment</h4>
                                <p className="text-sm">Proper shelter, ventilation, and temperature control are crucial for bird health.</p>
                            </div>
                            <div className="p-4 bg-primary/5 rounded-lg">
                                <h4 className="font-bold text-primary mb-2">Nutrition & Feeding</h4>
                                <p className="text-sm">Balanced diets tailored to the specific needs of layers or broilers.</p>
                            </div>
                            <div className="p-4 bg-primary/5 rounded-lg">
                                <h4 className="font-bold text-primary mb-2">Disease Management</h4>
                                <p className="text-sm">Vaccination schedules and bio-security measures to prevent outbreaks.</p>
                            </div>
                            <div className="p-4 bg-secondary/10 rounded-lg">
                                <h4 className="font-bold text-secondary mb-2">Breed Selection</h4>
                                <p className="text-sm">Choosing the right breed for your goals: meat (broilers) or eggs (layers).</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default StartLearning;
