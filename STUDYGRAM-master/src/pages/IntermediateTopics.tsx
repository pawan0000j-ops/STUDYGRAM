import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookOpen, CheckCircle, Clock } from "lucide-react";

const IntermediateTopics = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50/50">
            <Header variant="explore" />

            <main className="flex-grow container mx-auto px-4 pt-24 pb-16">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-10 text-center">
                        <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
                            Intermediate Poultry Farming
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Level up your farm. Dive into disease management, advanced nutrition, scaling your flock, and boosting your operations.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                                <BookOpen size={24} />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">12 Modules</h3>
                            <p className="text-sm text-gray-500">Advanced techniques</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                                <Clock size={24} />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">2 Hours</h3>
                            <p className="text-sm text-gray-500">Estimated completion time</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle size={24} />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Intermediate Level</h3>
                            <p className="text-sm text-gray-500">Prior experience recommended</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Modules</h2>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    title: "Advanced Feed Formulation",
                                    image: "/poultry_feeding_1771611498284.png",
                                    modules: [
                                        "Formulating Custom Rations",
                                        "Feed Conversion Ratio (FCR)",
                                        "Sourcing Raw Ingredients",
                                        "Reducing Feed Costs",
                                        "Supplementation Strategies",
                                        "Feed Quality Control"
                                    ],
                                    duration: "90 min"
                                },
                                {
                                    title: "Advanced Disease Diagnosis",
                                    image: "/health_management_1771611405441.png",
                                    modules: [
                                        "Identifying Viral Diseases",
                                        "Bacterial Infections",
                                        "Post-Mortem Basics",
                                        "Creating a Vaccination Schedule",
                                        "Medication Administration",
                                        "Dealing with Outbreaks"
                                    ],
                                    duration: "120 min"
                                },
                                {
                                    title: "Scaling Your Flock Size",
                                    image: "/broiler_farming_1771611528171.png",
                                    modules: [
                                        "Planning Expansion",
                                        "Upgrading Housing",
                                        "Managing Larger Flocks",
                                        "Equipment Upgrades",
                                        "Staff Training and Hiring",
                                        "Financial Planning for Growth"
                                    ],
                                    duration: "90 min"
                                },
                                {
                                    title: "Peak Layer Management",
                                    image: "/layer_farming_1771611358490.png",
                                    modules: [
                                        "Maximizing Egg Production",
                                        "Lighting Schedules for Layers",
                                        "Molt Management",
                                        "Egg Quality Control",
                                        "Calcium & Shell Strength",
                                        "Handling Cull Hens"
                                    ],
                                    duration: "100 min"
                                },
                                {
                                    title: "Automation in Poultry Farming",
                                    image: "/poultry_housing_1771611557190.png",
                                    modules: [
                                        "Automated Feeding Systems",
                                        "Nipple Drinker Lines",
                                        "Climate Control Automation",
                                        "Automated Egg Collection",
                                        "Pros & Cons of Automation",
                                        "Maintenance and Repair Basics"
                                    ],
                                    duration: "80 min"
                                },
                                {
                                    title: "Marketing & Supply Chain",
                                    image: "/poultry_business_1771611423031.png",
                                    modules: [
                                        "Building Wholesale Contracts",
                                        "Value Addition (Processing)",
                                        "Branding Your Poultry Products",
                                        "Managing Transport & Logistics",
                                        "Pricing Strategies",
                                        "Navigating Market Fluctuations"
                                    ],
                                    duration: "90 min"
                                },
                                {
                                    title: "Hatchery Management Basics",
                                    image: "/brooding_management_1771611443263.png",
                                    modules: [
                                        "Incubator Setup",
                                        "Selecting Hatching Eggs",
                                        "Temperature & Humidity Control",
                                        "Turning Automation",
                                        "Hatch Day Procedures",
                                        "Troubleshooting Poor Hatches"
                                    ],
                                    duration: "90 min"
                                },
                                {
                                    title: "Level 2 Biosecurity Protocols",
                                    image: "/biosecurity_1771611286138.png",
                                    modules: [
                                        "Vehicle Disinfection",
                                        "Shower-in/Shower-out Facilities",
                                        "Wild Bird Mesh and Rodent Control",
                                        "Dead Bird Disposal Systems",
                                        "Auditing Biosecurity Measures",
                                        "Staff Hygiene Protocols"
                                    ],
                                    duration: "60 min"
                                },
                                {
                                    title: "Record Keeping & Analytics Software",
                                    image: "/record_keeping_1771611314356.png",
                                    modules: [
                                        "Transitioning to Digital Records",
                                        "Choosing Farm Management Software",
                                        "Analyzing Production Data",
                                        "Predicting Market Trends",
                                        "Cost Benefit Analysis Tools",
                                        "Tax & Compliance Tracking"
                                    ],
                                    duration: "75 min"
                                }
                            ].map((module, index) => (
                                <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col hover:border-blue-100 transition-all duration-300 hover:shadow-md cursor-pointer group h-fit overflow-hidden">
                                    <div className="h-48 w-full overflow-hidden relative">
                                        <img src={module.image} alt={module.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                                        <div className="absolute top-4 right-4 text-xs font-medium text-blue-700 bg-blue-50/90 backdrop-blur-sm px-2.5 py-1 rounded-full whitespace-nowrap shadow-sm">
                                            {module.duration}
                                        </div>
                                        <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm text-blue-600 flex items-center justify-center flex-shrink-0 font-bold text-lg shadow-sm">
                                            {index + 1}
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors text-xl leading-tight">{module.title}</h3>
                                        <div className="flex-grow grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-in-out">
                                            <div className="overflow-hidden">
                                                <ul className="text-sm text-gray-600 space-y-2.5 pt-4">
                                                    {module.modules.map((m, i) => (
                                                        <li key={i} className="flex items-start gap-2.5">
                                                            <span className="text-blue-500 mt-1 flex-shrink-0">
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
                                        <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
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

export default IntermediateTopics;
