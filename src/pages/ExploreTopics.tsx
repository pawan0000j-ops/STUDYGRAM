import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Sprout, Users, Award } from "lucide-react";
import { Link } from "react-router-dom";

const ExploreTopics = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50/50">
      <Header variant="explore" />

      <main className="flex-grow container mx-auto px-4 pt-24 pb-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Choose Your Learning Path
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Select the difficulty level that best matches your current knowledge of poultry farming.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Beginner Card */}
          <Link
            to="/topics/beginner"
            className="group relative flex flex-col items-center p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-green-100 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300 pointer-events-none" />
            <div className="w-24 h-24 mb-6 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-inner">
              <Sprout size={48} strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">Beginner Level</h2>
            <p className="text-gray-600 text-center flex-grow">
              Perfect for those just starting out. Learn the absolute basics of keeping poultry, housing, and simple feeding.
            </p>
            <div className="mt-8 font-medium text-green-600 flex items-center gap-2 group-hover:gap-3 transition-all">
              Start Basics <span aria-hidden="true">&rarr;</span>
            </div>
          </Link>

          {/* Intermediate Card */}
          <Link
            to="/topics?level=intermediate"
            className="group relative flex flex-col items-center p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-100 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300 pointer-events-none" />
            <div className="w-24 h-24 mb-6 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-inner">
              <Users size={48} strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">Intermediate Level</h2>
            <p className="text-gray-600 text-center flex-grow">
              For farmers looking to expand. Dive into disease management, advanced nutrition, and scaling your flock.
            </p>
            <div className="mt-8 font-medium text-blue-600 flex items-center gap-2 group-hover:gap-3 transition-all">
              Level Up <span aria-hidden="true">&rarr;</span>
            </div>
          </Link>

          {/* Advanced Card */}
          <Link
            to="/topics?level=advanced"
            className="group relative flex flex-col items-center p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-purple-100 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300 pointer-events-none" />
            <div className="w-24 h-24 mb-6 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-inner">
              <Award size={48} strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">Advanced Level</h2>
            <p className="text-gray-600 text-center flex-grow">
              Expert techniques for maximum yield. Master breeding genetics, large-scale commercial operations, and automation.
            </p>
            <div className="mt-8 font-medium text-purple-600 flex items-center gap-2 group-hover:gap-3 transition-all">
              Master Skills <span aria-hidden="true">&rarr;</span>
            </div>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ExploreTopics;
