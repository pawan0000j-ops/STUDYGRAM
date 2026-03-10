import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookOpen } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const EnrolledCourses = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col">
            <Header variant="explore" />
            <main className="flex-grow container mx-auto px-4 pt-24 pb-16">
                <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-primary/10 rounded-xl">
                        <BookOpen className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-display font-bold text-foreground">Enrolled Courses</h1>
                        <p className="text-muted-foreground mt-1">Manage and access your active learning modules</p>
                    </div>
                </div>

                {/* Empty State for now */}
                <div className="bg-white rounded-2xl shadow-sm border border-border p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                        <BookOpen className="w-10 h-10 text-gray-300" />
                    </div>
                    <h2 className="text-xl font-semibold text-foreground mb-2">No active courses yet</h2>
                    <p className="text-muted-foreground max-w-md mx-auto mb-6">
                        You haven't enrolled in any courses yet. Head over to the Topics to start your learning journey in poultry farming.
                    </p>
                    <button
                        onClick={() => navigate('/explore-topics')}
                        className="bg-primary hover:bg-primary/90 text-white font-medium px-6 py-3 rounded-xl shadow-button hover:shadow-hover transition-all duration-300"
                    >
                        Explore Topics
                    </button>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default EnrolledCourses;
