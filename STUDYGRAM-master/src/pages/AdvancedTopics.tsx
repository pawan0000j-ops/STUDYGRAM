import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookOpen, CheckCircle, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const AdvancedTopics = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50/50">
            <Header variant="explore" />

            <main className="flex-grow container mx-auto px-4 pt-24 pb-16">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-10 text-center">
                        <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
                            Advanced Poultry Farming
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Master the industry. Dive deep into agricultural economics, large-scale commercial operations, export logistics, and cutting-edge genetic insights.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mb-4">
                                <BookOpen size={24} />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">8 Modules</h3>
                            <p className="text-sm text-gray-500">Master-class level operations</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mb-4">
                                <Clock size={24} />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">3 Hours</h3>
                            <p className="text-sm text-gray-500">Estimated completion time</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle size={24} />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Advanced Level</h3>
                            <p className="text-sm text-gray-500">Strictly for experienced professionals</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Modules</h2>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    title: "Advanced Commercial Broiler Production & Management",
                                    image: "/advanced_broiler_production.png",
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
                                    ],
                                    duration: "180 min"
                                },
                                {
                                    title: "Advanced Layer Production & Egg Industry Management",
                                    image: "/advanced_layer_production.png",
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
                                    ],
                                    duration: "180 min"
                                },
                                {
                                    title: "Poultry Nutrition & Feed Technology",
                                    image: "/poultry_nutrition.png",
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
                                    ],
                                    duration: "150 min"
                                },
                                {
                                    title: "Advanced Poultry Disease Control & Biosecurity",
                                    image: "/poultry_disease_control.png",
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
                                    ],
                                    duration: "160 min"
                                },
                                {
                                    title: "Poultry Farm Engineering & Smart Technology Systems",
                                    image: "/farm_engineering.png",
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
                                    ],
                                    duration: "140 min"
                                },
                                {
                                    title: "Advanced Poultry Breeding & Genetics",
                                    image: "/advanced_breeding.png",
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
                                    ],
                                    duration: "150 min"
                                },
                                {
                                    title: "Poultry Agribusiness Management & Export Marketing",
                                    image: "/agribusiness_management.png",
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
                                    ],
                                    duration: "135 min"
                                },
                                {
                                    title: "Sustainable & Organic Poultry Production Systems",
                                    image: "/sustainable_poultry.png",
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
                                    ],
                                    duration: "120 min"
                                }
                            ].map((module, index) => (
                                <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col hover:border-amber-200 transition-all duration-300 hover:shadow-md h-full overflow-hidden">
                                    <div className="h-48 w-full overflow-hidden relative">
                                        <img src={module.image} alt={module.title} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" />
                                        <div className="absolute top-4 right-4 text-xs font-medium text-amber-800 bg-amber-50/90 backdrop-blur-sm px-2.5 py-1 rounded-full whitespace-nowrap shadow-sm">
                                            {module.duration}
                                        </div>
                                        <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm text-amber-700 flex items-center justify-center flex-shrink-0 font-bold text-lg shadow-sm">
                                            {index + 1}
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <h3 className="font-bold text-gray-900 text-xl leading-tight mb-4 flex-grow">{module.title}</h3>
                                        <div className="mt-auto pt-4 border-t border-gray-100">
                                            <Link
                                                to={`/course/${index + 1}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full flex items-center justify-center gap-2 bg-amber-100 hover:bg-amber-200 text-amber-800 font-semibold py-3 px-4 rounded-xl transition-colors duration-200 group"
                                            >
                                                Start Course
                                                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-1 transition-transform">
                                                    <path d="M3.33334 8H12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8 3.33334L12.6667 8L8 12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </Link>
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

export default AdvancedTopics;
