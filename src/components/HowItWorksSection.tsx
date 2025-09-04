import React from "react";
import {
  Search,
  Map,
  Rocket,
  Play,
  Clock,
  Award,
  Brain,
  Target,
  Zap,
  GraduationCap,
  Compass,
} from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      number: "1",
      title: "Quelle formation Post Bac est faite pour toi ?",
      description:
        "Découvre les formations qui correspondent le mieux à ton profil et tes aspirations. Notre test analyse tes intérêts, tes compétences et tes objectifs pour te proposer les meilleures options.",
      icon: GraduationCap,
      color: "blue",
    },
    {
      number: "2",
      title: "Quel domaine t'intéresse ? 🔍",
      description:
        "Explore les différents secteurs d'activité et identifie ceux qui te passionnent vraiment. De la tech au social, en passant par le commerce et la santé, trouve ta voie !",
      icon: Compass,
      color: "purple",
    },
    {
      number: "3",
      title: "Planifie ton avenir",
      description:
        "Accède à ton plan d'action personnalisé avec des conseils concrets et un accompagnement continu.",
      icon: Rocket,
      color: "green",
    },
  ];

  const tests = [
    {
      name: "Test d'Orientation Parcoursup",
      icon: Target,
      color: "blue",
      duration: "15 min",
      description: "Découvre quelle formation post-bac te correspond",
    },
    {
      name: "Test Métier",
      icon: Brain,
      color: "purple",
      duration: "20 min",
      description: "Trouve le métier fait pour toi",
    },
    {
      name: "Test de Personnalité",
      icon: Zap,
      color: "green",
      duration: "12 min",
      description: "Comprends tes forces et tes motivations",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comment ça marche ?
          </h2>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            Un processus simple en 3 étapes pour découvrir ton orientation
            idéale
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              {/* Step number */}
              <div
                className={`w-20 h-20 mx-auto mb-6 rounded-full bg-${step.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                <span className={`text-3xl font-bold text-${step.color}-600`}>
                  {step.number}
                </span>
              </div>

              {/* Icon */}
              <div
                className={`w-16 h-16 mx-auto mb-6 rounded-full bg-${step.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
              >
                <step.icon className={`w-8 h-8 text-${step.color}-600`} />
              </div>

              {/* Content */}
              <h3 className="font-poppins text-xl font-semibold text-gray-900 mb-4 leading-tight">
                {step.title}
              </h3>
              <p className="font-inter text-gray-600 leading-relaxed text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Tests personnalisés - Style Thotis */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="font-poppins text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Nos Tests Personnalisés
            </h3>
            <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
              Découvre les tests by e-SOA et reçois des idées en fonction de ton
              profil
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {tests.map((test, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-200 cursor-pointer"
              >
                <div
                  className={`w-16 h-16 bg-${test.color}-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <test.icon className={`w-8 h-8 text-${test.color}-600`} />
                </div>
                <h4 className="font-poppins font-semibold text-gray-900 text-lg mb-2">
                  {test.name}
                </h4>
                <p className="font-inter text-gray-600 text-sm mb-3">
                  {test.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-blue-600">
                    ⏱️ {test.duration}
                  </span>
                  <div className="w-2 h-2 bg-blue-600 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="font-poppins font-semibold text-gray-900 text-lg mb-2">
              Rapide
            </h3>
            <p className="font-inter text-gray-600">
              Résultats en moins de 15 minutes
            </p>
          </div>

          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-poppins font-semibold text-gray-900 text-lg mb-2">
              Scientifique
            </h3>
            <p className="font-inter text-gray-600">
              Tests validés par des experts
            </p>
          </div>

          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Play className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="font-poppins font-semibold text-gray-900 text-lg mb-2">
              Interactif
            </h3>
            <p className="font-inter text-gray-600">
              Expérience ludique et engageante
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-lg px-8 py-4 rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg">
            Commencer maintenant
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
