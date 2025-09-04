import React from "react";
import {
  ArrowRight,
  Star,
  Play,
  Search,
  TrendingUp,
  Users,
  BookOpen,
  Target,
  CheckCircle,
  Award,
  Clock,
} from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative bg-white min-h-screen flex items-center overflow-hidden">
      {/* Header Navigation - Style Udemy */}
      <div className="absolute top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-8 lg:px-16 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="text-2xl font-bold text-blue-600">e-SOA</div>
              <div className="hidden lg:flex items-center gap-6">
                <a
                  href="#"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Catégories
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Métiers
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  À propos
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Contact
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="px-6 py-2 text-gray-700 hover:text-blue-600 font-medium">
                Se connecter
              </button>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium">
                S'inscrire
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-8 lg:px-16 py-24 relative z-10 mt-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main heading - Style Udemy */}
          <h1 className="font-poppins text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
            Découvre ton{" "}
            <span className="text-blue-600">avenir professionnel</span>
          </h1>

          {/* Subtitle - Style Udemy */}
          <p className="font-inter text-xl md:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Tests de personnalité scientifiquement validés, exploration de plus
            de 150 métiers et accompagnement personnalisé pour construire ta
            carrière idéale.
          </p>

          {/* Search Bar - Style Udemy */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Que veux-tu découvrir aujourd'hui ?"
                className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 font-medium">
                Rechercher
              </button>
            </div>
          </div>

          {/* Popular searches - Style Udemy */}
          <div className="flex flex-wrap justify-center gap-3">
            <span className="text-sm text-gray-500">Populaire :</span>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Développeur Web
            </button>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Designer UX
            </button>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Data Scientist
            </button>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Marketing Digital
            </button>
          </div>

          {/* CTA Button - Style Udemy */}
          <div className="pt-8">
            <button className="group bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-12 py-4 rounded-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto shadow-lg">
              <Play className="w-6 h-6" />
              Commencer maintenant
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          {/* Trust indicators - Style Udemy */}
          <div className="flex justify-center gap-12 pt-12">
            <div className="text-center group">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <div className="font-poppins text-2xl font-bold text-gray-900">
                5000+
              </div>
              <div className="font-inter text-sm text-gray-500">
                Étudiants orientés
              </div>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-8 h-8 text-green-600" />
              </div>
              <div className="font-poppins text-2xl font-bold text-gray-900">
                150+
              </div>
              <div className="font-inter text-sm text-gray-500">
                Métiers explorés
              </div>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                <Star className="w-8 h-8 text-purple-600" />
              </div>
              <div className="font-poppins text-2xl font-bold text-gray-900">
                98%
              </div>
              <div className="font-inter text-sm text-gray-500">
                Satisfaction
              </div>
            </div>
          </div>
        </div>

        {/* Hero Visual - Style Udemy */}
        <div className="mt-20 max-w-6xl mx-auto">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Étudiants collaborant sur leur orientation"
              className="w-full h-96 lg:h-[32rem] object-cover rounded-lg shadow-2xl"
            />

            {/* Floating stats card - Style Udemy */}
            <div className="absolute top-8 right-8 bg-white p-6 rounded-lg shadow-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-3">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span className="text-sm font-medium text-gray-700">
                  Croissance
                </span>
              </div>
              <div className="text-2xl font-bold text-gray-900">+45%</div>
              <div className="text-xs text-gray-500">Cette année</div>
            </div>

            {/* Floating testimonial - Style Udemy */}
            <div className="absolute bottom-8 left-8 bg-white p-4 rounded-lg shadow-lg border border-gray-200 max-w-xs">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-700 font-medium">
                "Grâce à e-SOA, j'ai trouvé ma voie !"
              </p>
              <p className="text-xs text-gray-500 mt-1">- Riana, Terminale S</p>
            </div>
          </div>
        </div>

        {/* Section "Quel est ton profil ?" - Style Udemy */}
        <div className="mt-20">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            Quel est ton profil ?
          </h2>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              {
                name: "Collège",
                icon: "🎓",
                color: "blue",
                description: "Découvre tes premiers intérêts",
                count: "11-14 ans",
              },
              {
                name: "Seconde",
                icon: "📚",
                color: "green",
                description: "Explore tes options",
                count: "15-16 ans",
              },
              {
                name: "Première",
                icon: "🔍",
                color: "purple",
                description: "Affine tes choix",
                count: "16-17 ans",
              },
              {
                name: "Terminale",
                icon: "🎯",
                color: "orange",
                description: "Décide de ton avenir",
                count: "17-18 ans",
              },
              {
                name: "Post-bac",
                icon: "🚀",
                color: "red",
                description: "Construis ta carrière",
                count: "18+ ans",
              },
            ].map((profile, index) => (
              <div
                key={index}
                className="group bg-white p-6 rounded-lg hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-200 cursor-pointer text-center"
              >
                <div
                  className={`w-16 h-16 bg-${profile.color}-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                    {profile.icon}
                  </span>
                </div>
                <h3 className="font-poppins font-semibold text-gray-900 text-lg mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {profile.name}
                </h3>
                <p className="font-inter text-gray-600 text-sm mb-3 leading-relaxed">
                  {profile.description}
                </p>
                <div className="flex items-center justify-center">
                  <span
                    className={`text-xs font-medium text-${profile.color}-600 bg-${profile.color}-50 px-2 py-1 rounded-full`}
                  >
                    {profile.count}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA sous les profils - Style Udemy */}
          <div className="text-center mt-12">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-8 py-4 rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg">
              Découvrir mon profil
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
