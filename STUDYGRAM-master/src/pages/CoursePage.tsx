import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, PlayCircle, BookOpen, Clock, Award } from "lucide-react";
import { useState } from "react";

// In a real app, this would be fetched from an API or centralized state
const courseData = {
    1: {
        title: "Advanced Commercial Broiler Production & Management",
        description: "Master the global trends, economics, genetics, and precise daily operations required to run a massive industrial-scale broiler production facility.",
        image: "/advanced_broiler_production.png",
        duration: "180 min",
        modules: [
            "Global Broiler Industry Trends & Economics",
            "Broiler Genetics & Strain Selection",
            "Hatchery Management & Chick Quality Assessment",
            "Precision Brooding & Early Nutrition Programming",
            "Advanced Feed Formulation & Phase Feeding",
            "Growth Modeling & Feed Conversion Optimization",
            "Poultry House Engineering & Environmental Control Systems",
            "Automation in Broiler Production (IoT & Smart Sensors)",
            "Disease Surveillance & Biosecurity Protocols",
            "Antimicrobial Stewardship & Alternative Growth Promoters",
            "Welfare Standards & Compliance",
            "Processing Plant Coordination & Meat Quality Control",
            "Cost Analysis, ROI & Risk Management",
            "Carbon Footprint & Sustainable Broiler Farming"
        ]
    },
    2: {
        title: "Advanced Layer Production & Egg Industry Management",
        description: "Explore the nuanced strategies required to optimize peak egg production, managing everything from pullet rearing to global trade economics.",
        image: "/advanced_layer_production.png",
        duration: "180 min",
        modules: [
            "Global Egg Industry Structure & Trade",
            "Layer Genetics & Strain Comparison",
            "Pullet Rearing for Optimal Peak Production",
            "Lighting Programs & Photostimulation Science",
            "Calcium Metabolism & Shell Quality Management",
            "Cage, Cage-Free & Aviary System Design",
            "Egg Grading, Storage & Cold Chain Management",
            "Nutritional Manipulation for Omega-3 & Enriched Eggs",
            "Reproductive Health & Egg Drop Syndrome Control",
            "Molting Strategies & Flock Lifecycle Planning",
            "Egg Processing & Value-Added Products",
            "Quality Assurance & International Standards",
            "Financial Modeling & Egg Price Forecasting",
            "Sustainability & Waste Recycling in Layer Farms"
        ]
    },
    3: {
        title: "Poultry Nutrition & Feed Technology",
        description: "Dive into avian digestive physiology and the advanced software and chemistry behind precision feeding systems and nutrigenomics.",
        image: "/poultry_nutrition.png",
        duration: "150 min",
        modules: [
            "Avian Digestive Physiology & Nutrient Absorption",
            "Feed Ingredient Evaluation & Anti-Nutritional Factors",
            "Least-Cost Feed Formulation Software Applications",
            "Amino Acid Balancing & Ideal Protein Concept",
            "Enzymes, Probiotics & Functional Additives",
            "Mycotoxin Risk Assessment & Control",
            "Precision Feeding & Phase Feeding Systems",
            "Feed Mill Design & Quality Control",
            "Pellet Quality & Processing Technology",
            "Alternative Protein Sources",
            "Nutrigenomics in Poultry",
            "Regulatory Compliance in Feed Manufacturing",
            "Feed Safety & HACCP Implementation",
            "Economics of Feed Production"
        ]
    },
    4: {
        title: "Advanced Poultry Disease Control & Biosecurity",
        description: "Protect your massive investments with cutting edge immunology, epidimiology modeling, and laboratory diagnostics to contain infectious threats.",
        image: "/poultry_disease_control.png",
        duration: "160 min",
        modules: [
            "Avian Immunology & Vaccination Principles",
            "Epidemiology & Disease Modeling",
            "Avian Influenza: Prevention & Control",
            "Newcastle Disease Management",
            "Coccidiosis Prevention Strategies",
            "Antimicrobial Resistance in Poultry Systems",
            "Laboratory Diagnostics & PCR Applications",
            "Farm Biosecurity Design & Zoning",
            "Emergency Response & Outbreak Containment",
            "Zoonotic Risks & Public Health Integration",
            "Water Sanitation & Litter Management",
            "Vaccination Program Design & Evaluation",
            "Regulatory Reporting & International Health Codes",
            "Case Studies in Disease Eradication"
        ]
    },
    5: {
        title: "Poultry Farm Engineering & Smart Technology Systems",
        description: "Design and retrofit operations with robotic egg collection, IoT analytic sensors, CFD ventilation engineering, and AI behavior monitoring.",
        image: "/farm_engineering.png",
        duration: "140 min",
        modules: [
            "Modern Poultry Housing Architecture",
            "Ventilation Engineering & CFD Modeling",
            "Climate Control Automation Systems",
            "Renewable Energy Integration (Solar, Biogas)",
            "Waste Management & Bioconversion Systems",
            "Smart Sensors & Data Analytics in Poultry",
            "Robotics in Feeding & Egg Collection",
            "Water System Engineering & Treatment",
            "Environmental Impact Assessment",
            "Precision Livestock Farming (PLF)",
            "AI-Based Mortality & Behavior Monitoring",
            "Retrofitting Conventional Farms",
            "Safety Engineering & Risk Prevention",
            "Capital Investment & Infrastructure Budgeting"
        ]
    },
    6: {
        title: "Advanced Poultry Breeding & Genetics",
        description: "Enhance disease resistance, hatchability, and ideal market traits using profound molecular biotechnology and in-field quantitative genetics.",
        image: "/advanced_breeding.png",
        duration: "150 min",
        modules: [
            "Principles of Quantitative Genetics",
            "Heritability & Selection Index Development",
            "Genomic Selection & Marker-Assisted Breeding",
            "Crossbreeding & Hybrid Development",
            "Reproductive Physiology of Poultry",
            "Hatchability & Fertility Optimization",
            "Artificial Insemination Techniques",
            "Inbreeding Management & Genetic Diversity",
            "Molecular Biotechnology in Poultry",
            "Embryonic Development & Incubation Science",
            "Disease-Resistant Strain Development",
            "Ethical & Regulatory Issues in Genetic Engineering",
            "Data Management in Breeding Programs",
            "Case Studies from Global Breeding Companies"
        ]
    },
    7: {
        title: "Poultry Agribusiness Management & Export Marketing",
        description: "Analyze global value chains, secure diverse funding streams, hedge risks on commodity markets, and confidently export international certified products.",
        image: "/agribusiness_management.png",
        duration: "135 min",
        modules: [
            "Global Poultry Value Chain Analysis",
            "Agribusiness Strategic Planning",
            "Poultry Farm Financial Management",
            "Investment Analysis & Funding Models",
            "Risk Hedging & Commodity Markets",
            "Branding & Product Differentiation",
            "Export Regulations & International Trade Policies",
            "Halal & Other Certification Systems",
            "Supply Chain & Logistics Management",
            "Digital Marketing for Poultry Products",
            "Business Intelligence & Market Forecasting",
            "Contract Farming Models",
            "Policy Frameworks & Government Incentives",
            "Entrepreneurship & Scaling Strategies"
        ]
    },
    8: {
        title: "Sustainable & Organic Poultry Production Systems",
        description: "Lead the growing organic markets profitably by establishing verified ethical welfare metrics, climate-smart carbon accounting, and pasture-based agriculture.",
        image: "/sustainable_poultry.png",
        duration: "120 min",
        modules: [
            "Principles of Organic Poultry Farming",
            "Free-Range & Pasture-Based Systems",
            "Organic Feed Standards & Certification",
            "Natural Disease Prevention Methods",
            "Welfare Assessment & Ethical Farming",
            "Environmental Sustainability Metrics",
            "Carbon Accounting & Climate-Smart Practices",
            "Agroecology & Integrated Farming Systems",
            "Waste Recycling & Composting Systems",
            "Water Conservation Techniques",
            "Consumer Trends in Organic Markets",
            "Certification & Audit Processes",
            "Cost-Benefit Analysis of Organic Systems",
            "Case Studies in Sustainable Poultry Enterprises"
        ]
    }
} as const;

const CoursePage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [activeModule, setActiveModule] = useState(0);

    // In a real app we'd fetch generic info, but here we read our placeholder mapping
    const courseId = parseInt(id || "1", 10);
    const course = courseData[courseId as keyof typeof courseData] || courseData[1];

    return (
        <div className="min-h-screen flex flex-col bg-gray-50/50">
            <Header variant="explore" />

            <main className="flex-grow container mx-auto px-4 pt-24 pb-16">
                <div className="max-w-6xl mx-auto">
                    {/* Back Navigation Bar */}
                    <button
                        onClick={() => navigate('/topics/advanced')}
                        className="flex items-center gap-2 text-gray-500 hover:text-amber-700 transition-colors mb-8 group font-medium"
                    >
                        <ArrowLeft size={20} className="transform group-hover:-translate-x-1 transition-transform" />
                        Back to Courses
                    </button>

                    {/* Course Hero Section */}
                    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 mb-10">
                        <div className="grid lg:grid-cols-[1fr,400px]">
                            {/* Video / Image Area */}
                            <div className="relative aspect-video lg:aspect-auto bg-gray-900 flex items-center justify-center group">
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                                <button className="relative z-10 w-20 h-20 rounded-full bg-amber-500/90 text-white flex items-center justify-center hover:scale-110 hover:bg-amber-400 transition-all duration-300 shadow-xl shadow-amber-500/20 backdrop-blur-sm group">
                                    <PlayCircle size={40} className="ml-1" />
                                </button>
                                <div className="absolute bottom-6 left-6 right-6">
                                    <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2 leading-tight">
                                        {course.title}
                                    </h1>
                                </div>
                            </div>

                            {/* Course Quick Stats */}
                            <div className="p-8 lg:p-10 flex flex-col justify-center bg-white">
                                <div className="space-y-6">
                                    <p className="text-gray-600 leading-relaxed text-lg">
                                        {course.description}
                                    </p>

                                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100">
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                                                <BookOpen size={20} />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 font-medium">Modules</p>
                                                <p className="font-bold text-gray-900">{course.modules.length}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                                                <Clock size={20} />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 font-medium">Duration</p>
                                                <p className="font-bold text-gray-900">{course.duration}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3 col-span-2 pt-2">
                                            <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                                                <Award size={20} />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 font-medium">Certificate</p>
                                                <p className="font-bold text-gray-900">Included on completion</p>
                                            </div>
                                        </div>
                                    </div>

                                    <button className="w-full mt-8 bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-amber-600/20 transition-all duration-300">
                                        Resume Learning
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Modules Section */}
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                            Curriculum Overview
                            <span className="text-sm font-medium bg-amber-100 text-amber-800 px-3 py-1 rounded-full ml-2">
                                {course.modules.length} lessons
                            </span>
                        </h2>

                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-2 md:p-4">
                            <div className="space-y-2">
                                {course.modules.map((moduleName, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setActiveModule(index)}
                                        className={`w-full flex items-center justify-between p-4 md:px-6 md:py-5 rounded-2xl transition-all duration-300 text-left ${activeModule === index ? 'bg-amber-50 border-amber-200 border shadow-sm' : 'hover:bg-gray-50 border border-transparent'}`}
                                    >
                                        <div className="flex items-center gap-4 md:gap-6">
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shrink-0 ${activeModule === index ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20' : 'bg-gray-100 text-gray-500 group-hover:bg-amber-100 group-hover:text-amber-700'}`}>
                                                {index + 1}
                                            </div>
                                            <div>
                                                <h4 className={`font-bold md:text-lg pr-4 ${activeModule === index ? 'text-amber-900' : 'text-gray-900'}`}>{moduleName}</h4>
                                                <p className="text-sm text-gray-500 mt-1 flex items-center gap-1.5 min-w-0">
                                                    <PlayCircle size={14} /> Video Lesson {index + 1}
                                                </p>
                                            </div>
                                        </div>

                                        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${activeModule === index ? 'bg-amber-200/50 text-amber-600' : 'bg-gray-50 text-gray-300'}`}>
                                            <PlayCircle size={20} className={activeModule === index ? 'fill-current' : ''} />
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default CoursePage;
