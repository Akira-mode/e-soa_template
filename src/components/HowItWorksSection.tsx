import React from "react";
import { Search, Map, Rocket, Play, Clock, Award } from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      number: "1",
      title: "Passe le test",
      description:
        "Réponds à nos questions de personnalité et d'intérêts scientifiquement validés. C'est rapide et amusant !",
      icon: Search,
      color: "blue",
    },
    {
      number: "2",
      title: "Découvre tes résultats",
      description:
        "Reçois ton profil personnalisé avec les métiers qui correspondent le mieux à ta personnalité.",
      icon: Map,
      color: "green",
    },
    {
      number: "3",
      title: "Planifie ton avenir",
      description:
        "Accède à ton plan d'action personnalisé avec des conseils concrets et un accompagnement continu.",
      icon: Rocket,
      color: "purple",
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
            <div key={index} className="text-center">
              {/* Step number */}
              <div
                className={`w-16 h-16 mx-auto mb-6 rounded-full bg-${step.color}-100 flex items-center justify-center`}
              >
                <span className={`text-2xl font-bold text-${step.color}-600`}>
                  {step.number}
                </span>
              </div>

              {/* Icon */}
              <div
                className={`w-16 h-16 mx-auto mb-6 rounded-full bg-${step.color}-100 flex items-center justify-center`}
              >
                <step.icon className={`w-8 h-8 text-${step.color}-600`} />
              </div>

              {/* Content */}
              <h3 className="font-poppins text-xl font-semibold text-gray-900 mb-4">
                {step.title}
              </h3>
              <p className="font-inter text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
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
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-8 py-4 rounded-lg transform hover:scale-105 transition-all duration-300">
            Commencer maintenant
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
