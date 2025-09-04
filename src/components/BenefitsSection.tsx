import React from "react";
import {
  CheckCircle,
  Gamepad2,
  BookOpen,
  Users,
  TrendingUp,
  Sparkles,
  Quote,
  Star,
  Clock,
  Shield,
} from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Gamepad2,
      title: "Tests ludiques et scientifiques",
      description:
        "Découvre tes intérêts et ta personnalité à travers des évaluations amusantes, rigoureuses et validées par des psychologues de l'orientation.",
      highlight: "Validés scientifiquement",
    },
    {
      icon: BookOpen,
      title: "Fiches métiers ultra-complètes",
      description:
        "Explore plus de 150 métiers avec des informations détaillées : formations requises, salaires, témoignages de professionnels malgaches.",
      highlight: "150+ métiers",
    },
    {
      icon: Users,
      title: "Accompagnement humain",
      description:
        "Bénéficie de conseils personnalisés d'experts en orientation et d'un suivi adapté à ton profil unique et tes aspirations.",
      highlight: "Experts dédiés",
    },
    {
      icon: TrendingUp,
      title: "Vision du marché local",
      description:
        "Découvre les secteurs porteurs, les opportunités d'emploi et les tendances du marché du travail à Madagascar.",
      highlight: "Données actualisées",
    },
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-8 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="font-inter text-sm font-medium text-blue-900">
                  Pourquoi nous choisir
                </span>
              </div>

              <h2 className="font-poppins text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                L'orientation{" "}
                <span className="text-blue-600">nouvelle génération</span>
              </h2>

              <p className="font-inter text-lg text-gray-600 leading-relaxed">
                Notre plateforme combine technologie de pointe et expertise
                locale pour t'offrir une expérience d'orientation unique et
                personnalisée.
              </p>
            </div>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="group flex gap-4 p-4 rounded-lg hover:bg-white hover:shadow-md transition-all duration-300 border border-transparent hover:border-gray-200"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-300">
                      <benefit.icon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-poppins text-lg font-semibold text-gray-900 leading-tight">
                        {benefit.title}
                      </h3>
                      <span className="bg-yellow-100 text-blue-900 text-xs font-inter font-medium px-2 py-1 rounded-full">
                        {benefit.highlight}
                      </span>
                    </div>
                    <p className="font-inter text-gray-600 leading-relaxed text-sm">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="font-inter font-medium text-gray-700">
                  100% gratuit
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-blue-500" />
                <span className="font-inter font-medium text-gray-700">
                  Données sécurisées
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-purple-500" />
                <span className="font-inter font-medium text-gray-700">
                  Résultats instantanés
                </span>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Interface e-SOA sur mobile"
                className="w-full h-80 object-cover"
              />
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-inter font-medium text-gray-700 text-sm">
                  Tests personnalisés
                </span>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">98%</div>
                <div className="text-xs text-gray-500">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial section */}
        <div className="mt-20 bg-white rounded-lg p-8 shadow-lg border border-gray-200">
          <div className="text-center">
            <Quote className="w-12 h-12 text-blue-600 mx-auto mb-6" />
            <blockquote className="font-inter text-xl text-gray-700 leading-relaxed mb-6 italic max-w-3xl mx-auto">
              « En 15 minutes, j'ai découvert des métiers dont je n'avais jamais
              entendu parler. Le processus était super clair et les résultats
              m'ont vraiment aidée à y voir plus clair pour mon avenir.
              Maintenant, je sais exactement quoi étudier ! »
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-poppins font-bold text-xl">
                R
              </div>
              <div className="text-left">
                <div className="font-poppins font-semibold text-gray-900 text-lg">
                  Riana Andriamampionona
                </div>
                <div className="font-inter text-gray-600">
                  Élève en Terminale S, Lycée Andohalo
                </div>
                <div className="flex items-center gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
