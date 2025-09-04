import React from "react";
import {
  Building2,
  GraduationCap,
  Users,
  Briefcase,
  Award,
  Globe,
  CheckCircle,
  Code,
  Palette,
  Calculator,
  Heart,
  Globe2,
} from "lucide-react";

const SocialProofSection = () => {
  const partners = [
    {
      name: "Ministère de l'Éducation Nationale",
      icon: GraduationCap,
      description: "Partenaire officiel",
      category: "Gouvernement",
    },
    {
      name: "Université d'Antananarivo",
      icon: Building2,
      description: "Collaboration académique",
      category: "Éducation",
    },
    {
      name: "Groupement des Entreprises",
      icon: Briefcase,
      description: "Réseau professionnel",
      category: "Industrie",
    },
    {
      name: "UNESCO Madagascar",
      icon: Globe,
      description: "Soutien international",
      category: "International",
    },
    {
      name: "Fondation Akbaraly",
      icon: Award,
      description: "Mécénat éducatif",
      category: "Fondation",
    },
    {
      name: "Association des Jeunes",
      icon: Users,
      description: "Impact communautaire",
      category: "Société civile",
    },
  ];

  const categories = [
    {
      name: "Tech & Digital",
      icon: Code,
      color: "blue",
      count: "45+ métiers",
      description: "Développement, IA, Cybersécurité"
    },
    {
      name: "Créatif & Design",
      icon: Palette,
      color: "purple",
      count: "32+ métiers",
      description: "Graphisme, UX, Communication"
    },
    {
      name: "Commerce & Marketing",
      icon: Calculator,
      color: "green",
      count: "38+ métiers",
      description: "Vente, Marketing, Management"
    },
    {
      name: "Santé & Social",
      icon: Heart,
      color: "red",
      count: "28+ métiers",
      description: "Médecine, Soins, Aide sociale"
    },
    {
      name: "International",
      icon: Globe2,
      color: "orange",
      count: "25+ métiers",
      description: "Diplomatie, Commerce international"
    }
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-8 lg:px-16">
        {/* Catégories de métiers - Style Thotis */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Découvre les métiers par catégorie
            </h2>
            <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
              Explore plus de 150 métiers organisés par secteurs d'activité
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <div
                key={index}
                className="group bg-white p-6 rounded-xl hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-200 cursor-pointer"
              >
                <div className={`w-16 h-16 bg-${category.color}-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className={`w-8 h-8 text-${category.color}-600`} />
                </div>
                <h3 className="font-poppins font-semibold text-gray-900 text-lg mb-2">
                  {category.name}
                </h3>
                <p className="font-inter text-gray-600 text-sm mb-3">
                  {category.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-blue-600">
                    {category.count}
                  </span>
                  <div className="w-2 h-2 bg-blue-600 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Partenaires */}
        <div className="text-center mb-16">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ils nous font confiance
          </h2>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            Plus de 25 partenaires nous accompagnent dans notre mission
            d'orientation des jeunes malgaches
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="group text-center p-6 bg-white rounded-lg hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-200"
            >
              <partner.icon className="w-12 h-12 mx-auto mb-4 text-blue-600 group-hover:text-blue-700 transition-colors duration-300" />
              <h3 className="font-poppins font-semibold text-gray-900 text-sm mb-2 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                {partner.name}
              </h3>
              <p className="font-inter text-xs text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                {partner.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="font-poppins font-semibold text-gray-900 text-lg mb-2">
              Certifié
            </h3>
            <p className="font-inter text-gray-600">
              Nos tests sont validés par des experts en psychologie
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-poppins font-semibold text-gray-900 text-lg mb-2">
              Communauté
            </h3>
            <p className="font-inter text-gray-600">
              Rejoins des milliers d'étudiants qui ont trouvé leur voie
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-yellow-600" />
            </div>
            <h3 className="font-poppins font-semibold text-gray-900 text-lg mb-2">
              Reconnu
            </h3>
            <p className="font-inter text-gray-600">
              Prix et distinctions pour notre innovation pédagogique
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
