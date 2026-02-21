import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookOpen, CheckCircle, Clock } from "lucide-react";

const BeginnerTopics = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50/50">
            <Header variant="explore" />

            <main className="flex-grow container mx-auto px-4 pt-24 pb-16">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-10 text-center">
                        <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
                            Beginner Poultry Farming
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Start your journey here. Learn the absolute basics of keeping poultry, housing, and simple feeding to get your first flock off to a healthy start.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                <BookOpen size={24} />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">15 Modules</h3>
                            <p className="text-sm text-gray-500">Comprehensive basics</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                                <Clock size={24} />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">1 Hour</h3>
                            <p className="text-sm text-gray-500">Estimated completion time</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle size={24} />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Beginner Friendly</h3>
                            <p className="text-sm text-gray-500">No prior experience needed</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Modules</h2>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    title: "Poultry Farming Fundamentals",
                                    image: "/poultry_fundamentals_1771611237857.png",
                                    modules: [
                                        "Introduction to Poultry Farming",
                                        "Types of Poultry Birds",
                                        "Broilers vs Layers",
                                        "Basic Terminology in Poultry",
                                        "Poultry Farming Opportunities",
                                        "Common Beginner Mistakes"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Poultry Farm Setup Basics",
                                    image: "/farm_setup_1771611256856.png",
                                    modules: [
                                        "Choosing a Suitable Location",
                                        "Land Requirements",
                                        "Farm Layout Planning",
                                        "Equipment Checklist",
                                        "Water & Electricity Setup",
                                        "Initial Investment Overview"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Introduction to Broiler Farming",
                                    image: "/broiler_farming_1771611528171.png",
                                    modules: [
                                        "What is Broiler Farming?",
                                        "Broiler Breed Selection",
                                        "Broiler Growth Stages",
                                        "Feeding Schedule",
                                        "Broiler Housing Requirements",
                                        "Harvesting & Marketing Basics"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Introduction to Layer Farming",
                                    image: "/layer_farming_1771611358490.png",
                                    modules: [
                                        "What is Layer Farming?",
                                        "Layer Breed Selection",
                                        "Egg Production Cycle",
                                        "Lighting Management",
                                        "Feeding Layers Properly",
                                        "Egg Collection & Handling"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Backyard Poultry Farming",
                                    image: "/backyard_poultry_1771611382420.png",
                                    modules: [
                                        "Benefits of Backyard Poultry",
                                        "Low-Cost Housing Options",
                                        "Free-Range Management",
                                        "Basic Feeding Guide",
                                        "Health Monitoring",
                                        "Selling Eggs & Birds Locally"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Choosing the Right Poultry Breed",
                                    image: "/poultry_breeds_1771611474880.png",
                                    modules: [
                                        "Broiler Breeds Overview",
                                        "Layer Breeds Overview",
                                        "Dual-Purpose Breeds",
                                        "Climate Considerations",
                                        "Productivity Comparison",
                                        "Breed Selection Checklist"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Poultry Feeding Basics",
                                    image: "/poultry_feeding_1771611498284.png",
                                    modules: [
                                        "Nutritional Requirements of Chickens",
                                        "Starter, Grower & Finisher Feed",
                                        "Feeding Schedule by Age",
                                        "Importance of Clean Water",
                                        "Common Beginner Mistakes",
                                        "Basic Feed Cost Management"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Poultry Housing Essentials",
                                    image: "/poultry_housing_1771611557190.png",
                                    modules: [
                                        "Types of Poultry Housing",
                                        "Ventilation Requirements",
                                        "Temperature Control",
                                        "Lighting Basics",
                                        "Litter Management",
                                        "Cleaning & Sanitation"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Basic Poultry Health Management",
                                    image: "/health_management_1771611405441.png",
                                    modules: [
                                        "Signs of Healthy Birds",
                                        "Common Poultry Diseases",
                                        "Disease Prevention Basics",
                                        "Simple Vaccination Guide",
                                        "Parasite Control",
                                        "When to Call a Veterinarian"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Biosecurity for Beginners",
                                    image: "/biosecurity_1771611286138.png",
                                    modules: [
                                        "What is Biosecurity?",
                                        "Farm Entry Protocols",
                                        "Visitor Control",
                                        "Equipment Disinfection",
                                        "Isolation of Sick Birds",
                                        "Preventing Disease Spread"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Poultry Farm Record Keeping",
                                    image: "/record_keeping_1771611314356.png",
                                    modules: [
                                        "Why Record Keeping Matters",
                                        "Daily Feed Records",
                                        "Mortality Records",
                                        "Egg Production Records",
                                        "Expense Tracking",
                                        "Basic Profit Calculation"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Starting a Small Poultry Business",
                                    image: "/poultry_business_1771611423031.png",
                                    modules: [
                                        "Business Planning Basics",
                                        "Cost Estimation",
                                        "Break-Even Point Explained",
                                        "Local Market Research",
                                        "Risk Management",
                                        "Growth Planning"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Brooding Management for Chicks",
                                    image: "/brooding_management_1771611443263.png",
                                    modules: [
                                        "Preparing the Brooder",
                                        "Temperature Requirements",
                                        "First 7 Days Care Guide",
                                        "Feeding Baby Chicks",
                                        "Common Brooding Mistakes",
                                        "Monitoring Chick Development"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Poultry Waste Management",
                                    image: "/waste_management_1771611594245.png",
                                    modules: [
                                        "Types of Poultry Waste",
                                        "Health Risks of Poor Disposal",
                                        "Composting Poultry Manure",
                                        "Waste Recycling Options",
                                        "Environmental Impact",
                                        "Clean Farm Practices"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Egg Handling & Storage Basics",
                                    image: "/egg_handling_1771611612719.png",
                                    modules: [
                                        "Proper Egg Collection",
                                        "Cleaning Eggs Safely",
                                        "Grading Eggs",
                                        "Storage Temperature",
                                        "Packaging Methods",
                                        "Preventing Egg Breakage"
                                    ],
                                    duration: "60 min"
                                }
                            ].map((module, index) => (
                                <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col hover:border-green-100 transition-all duration-300 hover:shadow-md cursor-pointer group h-fit overflow-hidden">
                                    <div className="h-48 w-full overflow-hidden relative">
                                        <img src={module.image} alt={module.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                                        <div className="absolute top-4 right-4 text-xs font-medium text-green-700 bg-green-50/90 backdrop-blur-sm px-2.5 py-1 rounded-full whitespace-nowrap shadow-sm">
                                            {module.duration}
                                        </div>
                                        <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm text-green-600 flex items-center justify-center flex-shrink-0 font-bold text-lg shadow-sm">
                                            {index + 1}
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <h3 className="font-bold text-gray-900 group-hover:text-green-600 transition-colors text-xl leading-tight">{module.title}</h3>
                                        <div className="flex-grow grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-in-out">
                                            <div className="overflow-hidden">
                                                <ul className="text-sm text-gray-600 space-y-2.5 pt-4">
                                                    {module.modules.map((m, i) => (
                                                        <li key={i} className="flex items-start gap-2.5">
                                                            <span className="text-green-500 mt-1 flex-shrink-0">
                                                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                                </svg>
                                                            </span>
                                                            <span className="leading-snug">{m}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="text-sm font-medium">Enroll Course</span>
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-1 transition-transform">
                                                <path d="M3.33334 8H12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M8 3.33334L12.6667 8L8 12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default BeginnerTopics;
