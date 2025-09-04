import React from "react";
import { ArrowRight, Play, Star, CheckCircle } from "lucide-react";

const FinalCallToAction = () => {
  return (
    <section className="bg-blue-600 py-20">
      <div className="container mx-auto px-8 lg:px-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main heading */}
          <h2 className="font-poppins text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Prêt(e) à découvrir ton avenir ?
          </h2>

          {/* Subtitle */}
          <p className="font-inter text-lg md:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
            Rejoins des milliers de jeunes qui ont déjà trouvé leur voie.
            Commence ton parcours d'orientation dès maintenant, c'est
            entièrement gratuit !
          </p>

          {/* CTA Button */}
          <div className="pt-8">
            <button className="group bg-white hover:bg-gray-100 text-blue-600 font-bold text-lg px-8 py-4 rounded-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto">
              <Play className="w-6 h-6" />
              Commencer maintenant
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 pt-8">
            <div className="flex items-center justify-center gap-3 text-blue-100">
              <CheckCircle className="w-5 h-5 text-green-300" />
              <span className="font-inter">Inscription en 30 secondes</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-blue-100">
              <CheckCircle className="w-5 h-5 text-green-300" />
              <span className="font-inter">Résultats immédiats</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-blue-100">
              <CheckCircle className="w-5 h-5 text-green-300" />
              <span className="font-inter">Support 7j/7</span>
            </div>
          </div>

          {/* Social proof */}
          <div className="pt-8 border-t border-blue-500">
            <div className="flex justify-center items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-300 fill-current"
                  />
                ))}
              </div>
            </div>
            <span className="font-inter text-blue-200 text-sm">
              4.9/5 • Plus de 2,500 avis
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCallToAction;
