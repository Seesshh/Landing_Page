//THIS INCLUDES ALL THE MODULES AND THEIR EDITS 
//CHANGES NEEDED : Insights cards which should be fetched from the backend database
import { useState } from "react";
import {
  // Existing Icons
  ArrowRight,
  ArrowLeft,
  Shield,
  TrendingUp,
  Calculator,
  Briefcase,
  Users,
  Globe,
  Lightbulb,
  Target,
  BookOpen,
  Newspaper,
  Presentation,
  BarChart,

  // Added Icons for the modules
  Network, // Replaced Sitemap with Network
  Activity,
  Library,
  ShieldAlert,
  RefreshCw,
  Gavel,
  ClipboardList,
  Siren,
  FileText,
  Sliders,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  const services = [
    { icon: Network, title: "Process and Service Mapping", description: "Visualize and map business operations, departments, and processes.", color: "text-ey-yellow", bgColor: "bg-ey-yellow/10" },
    { icon: Activity, title: "Business Impact Analysis", description: "Evaluate disruption impacts and define critical recovery metrics.", color: "text-ey-yellow", bgColor: "bg-ey-yellow/10" },
    { icon: Library, title: "BCM Manual", description: "Centralized, version-controlled repository for BCM framework documentation.", color: "text-ey-yellow", bgColor: "bg-ey-yellow/10" },
    { icon: ShieldAlert, title: "Risk Assessment", description: "Identify, evaluate, and monitor business risk exposure with live dashboards.", color: "text-ey-yellow", bgColor: "bg-ey-yellow/10" },
    { icon: RefreshCw, title: "Recovery Strategy", description: "Define step-by-step post-incident recovery plans and track implementation.", color: "text-ey-yellow", bgColor: "bg-ey-yellow/10" },
    { icon: Gavel, title: "BCM Policy", description: "Establish the governance framework and policies for business continuity efforts.", color: "text-ey-yellow", bgColor: "bg-ey-yellow/10" },
    { icon: ClipboardList, title: "BCM Procedures", description: "Actionable playbooks and step-by-step procedures for incident management.", color: "text-ey-yellow", bgColor: "bg-ey-yellow/10" },
    { icon: Siren, title: "Crisis Management", description: "A rapid response blueprint for managing and communicating during a crisis.", color: "text-ey-yellow", bgColor: "bg-ey-yellow/10" },
    { icon: TrendingUp, title: "Key Risk Indicators", description: "Track and anticipate rising threats with early warning triggers and forecasts.", color: "text-ey-yellow", bgColor: "bg-ey-yellow/10" },
    { icon: FileText, title: "BCM Plan", description: "Visualize and manage the consolidated business continuity plan.", color: "text-ey-yellow", bgColor: "bg-ey-yellow/10" },
    { icon: Sliders, title: "Admin Panel", description: "Admin dashboard to manage users, roles, and platform settings.", color: "text-ey-yellow", bgColor: "bg-ey-yellow/10" },
    { icon: Target, title: "Training and Testing", description: "Conduct platform training and test BCM plans with performance logs.", color: "text-ey-yellow", bgColor: "bg-ey-yellow/10" },
  ];

  const insights = [
    { icon: BookOpen, title: "Industry Outlook 2025", description: "Discover key trends reshaping industries worldwide and how organizations can prepare for the future." },
    { icon: Newspaper, title: "Tax Reform Updates", description: "Stay informed with the latest tax regulation changes and their impact on businesses globally." },
    { icon: Presentation, title: "Leadership in Crisis", description: "Explore strategies for resilient leadership during uncertain economic and political climates." },
    { icon: BarChart, title: "Sustainability Metrics", description: "Understand how sustainability initiatives drive long-term business growth and investor confidence." },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(services.length / itemsPerPage);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + itemsPerPage) % services.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - itemsPerPage + services.length) % services.length);
  };


  return (
    <>
      {/* Services Section */}
      <section id="services" className="py-20 bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl md:text-5xl mb-4">
              Modules
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              A comprehensive suite of modules designed to build organizational resilience and navigate business continuity challenges effectively.
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{
                  transform: `translateX(-${(currentIndex / services.length) * 100 * totalPages}%)`,
                }}
              >
                {Array.from({ length: totalPages }).map(
                  (_, groupIndex) => (
                    <div
                      key={groupIndex}
                      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 flex-shrink-0 w-full px-4"
                    >
                      {services
                        .slice(
                          groupIndex * itemsPerPage,
                          groupIndex * itemsPerPage + itemsPerPage
                        )
                        .map((service, idx) => (
                          <Card
                            key={idx}
                            className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border-border hover:border-ey-yellow/30 bg-card"
                          >
                            <CardContent className="p-8 text-center space-y-4 flex flex-col items-center">
                              <div
                                className={`w-16 h-16 ${service.bgColor} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}
                              >
                                <service.icon
                                  className={`w-8 h-8 ${service.color}`}
                                />
                              </div>
                              <h3 className="text-xl font-bold text-foreground">
                                {service.title}
                              </h3>
                              <p className="text-muted-foreground leading-relaxed flex-grow">
                                {service.description}
                              </p>
                              <Button
                                variant="ghost"
                                className="text-ey-yellow hover:text-ey-yellow-dark group mt-4"
                              >
                                Learn more
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={handlePrev}
              className="absolute top-1/2 -left-4 md:-left-6 transform -translate-y-1/2 w-12 h-12 rounded-full bg-card text-foreground border flex items-center justify-center shadow-lg hover:bg-muted transition-all duration-300 z-10"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute top-1/2 -right-4 md:-right-6 transform -translate-y-1/2 w-12 h-12 rounded-full bg-card text-foreground border flex items-center justify-center shadow-lg hover:bg-muted transition-all duration-300 z-10"
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section id="insights" className="py-20 bg-muted/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl md:text-5xl mb-4">Latest Insights</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore thought leadership, industry research, and the latest
              insights shaping the business landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {insights.map((insight, idx) => (
              <Card
                key={idx}
                className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border-border hover:border-ey-yellow/30 bg-card"
              >
                <CardContent className="p-8 text-center space-y-4 flex flex-col items-center">
                  <div
                    className={`w-16 h-16 bg-ey-yellow/10 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}
                  >
                    <insight.icon className="w-8 h-8 text-ey-yellow" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{insight.title}</h3>
                  <p className="text-muted-foreground leading-relaxed flex-grow">
                    {insight.description}
                  </p>
                  <Button
                    variant="ghost"
                    className="text-ey-yellow hover:text-ey-yellow-dark group mt-4"
                  >
                    Read more
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesSection;


