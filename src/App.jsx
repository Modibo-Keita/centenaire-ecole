import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Countdown from './components/Countdown';
import ScrollReveal from './components/ScrollReveal';
import './App.css';

function App() {
  // Date du centenaire (15 juin 2026 pour la démo)
  const centenaireDate = new Date('2026-06-15T10:00:00');

  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section id="accueil" className="hero-gradient min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-shadow">
              100 ans d'excellence
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 text-shadow">
              Célébrons l'histoire, les élèves, professeurs et générations qui ont marqué l'école
            </p>
            
            {/* Compte à rebours dynamique */}
            <Countdown targetDate={centenaireDate} />
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => scrollToSection('#programme')}
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-3 rounded-lg font-semibold transition-all hover-lift"
              >
                Voir le programme
              </button>
              <button 
                onClick={() => scrollToSection('#temoignages')}
                className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-3 rounded-lg font-semibold transition-all hover-lift"
              >
                Partager un souvenir
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Histoire Section */}
      <section id="histoire" className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Notre Histoire</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Un siècle d'évolution, d'innovation et de tradition académique
              </p>
            </div>
          </ScrollReveal>
          
          <div className="relative">
            <div className="timeline-line absolute left-1/2 transform -translate-x-1/2 w-1 h-full rounded-full"></div>
            
            {/* Timeline items */}
            <div className="space-y-16">
              {[
                { year: '1925', title: 'Fondation de l\'école', description: 'Création de l\'établissement avec 50 élèves' },
                { year: '1950', title: 'Première expansion', description: 'Construction du nouveau bâtiment principal' },
                { year: '1975', title: 'Modernisation', description: 'Introduction des nouvelles technologies' },
                { year: '2000', title: 'Ère numérique', description: 'Transformation digitale complète' },
                { year: '2025', title: 'Centenaire', description: 'Célébration de 100 ans d\'excellence' }
              ].map((item, index) => (
                <ScrollReveal key={item.year} delay={index * 200}>
                  <div className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className="w-1/2 px-8">
                      <div className="bg-card p-6 rounded-lg shadow-lg hover-lift">
                        <div className="text-secondary font-bold text-xl mb-2">{item.year}</div>
                        <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                    <div className="w-4 h-4 bg-secondary rounded-full border-4 border-background relative z-10"></div>
                    <div className="w-1/2"></div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programme Section */}
      <section id="programme" className="section-padding bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Programme des Événements</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Découvrez tous les événements organisés pour célébrer notre centenaire
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Cérémonie d\'ouverture',
                date: '15 Juin 2025',
                time: '10h00',
                location: 'Grand Amphithéâtre',
                description: 'Cérémonie officielle d\'ouverture du centenaire'
              },
              {
                title: 'Exposition Archives',
                date: '16-30 Juin 2025',
                time: '9h00 - 18h00',
                location: 'Bibliothèque',
                description: 'Exposition des archives historiques de l\'école'
              },
              {
                title: 'Dîner de Gala',
                date: '20 Juin 2025',
                time: '19h30',
                location: 'Salle des Fêtes',
                description: 'Dîner de gala avec anciens élèves et professeurs'
              }
            ].map((event, index) => (
              <div key={index} className="bg-card p-6 rounded-lg shadow-lg hover-lift">
                <h3 className="text-xl font-semibold text-primary mb-3">{event.title}</h3>
                <div className="space-y-2 mb-4">
                  <p className="text-secondary font-medium">{event.date}</p>
                  <p className="text-muted-foreground">{event.time}</p>
                  <p className="text-muted-foreground">{event.location}</p>
                </div>
                <p className="text-muted-foreground mb-4">{event.description}</p>
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                  Je participe
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages Section */}
      <section id="temoignages" className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Témoignages & Souvenirs</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Partagez vos souvenirs et découvrez ceux de nos anciens élèves
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulaire */}
            <div className="bg-card p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-primary mb-6">Partagez votre souvenir</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Nom</label>
                  <input type="text" className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Promotion</label>
                  <input type="text" className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Votre souvenir</label>
                  <textarea rows="4" className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent"></textarea>
                </div>
                <button type="submit" className="w-full bg-secondary text-secondary-foreground py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors">
                  Partager mon souvenir
                </button>
              </form>
            </div>
            
            {/* Témoignages */}
            <div className="space-y-6">
              {[
                {
                  name: 'Marie Dubois',
                  promotion: 'Promotion 1985',
                  message: 'Cette école m\'a donné les bases pour réussir ma carrière. Les professeurs étaient exceptionnels et l\'ambiance familiale.'
                },
                {
                  name: 'Pierre Martin',
                  promotion: 'Promotion 1992',
                  message: 'Mes plus beaux souvenirs d\'adolescence. Les amitiés nouées ici durent encore aujourd\'hui, 30 ans après.'
                }
              ].map((testimonial, index) => (
                <div key={index} className="bg-muted/50 p-6 rounded-lg">
                  <p className="text-muted-foreground italic mb-4">"{testimonial.message}"</p>
                  <div>
                    <p className="font-semibold text-primary">{testimonial.name}</p>
                    <p className="text-sm text-secondary">{testimonial.promotion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Galerie Section */}
      <section id="galerie" className="section-padding bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Galerie Photos</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Découvrez l'évolution de notre école à travers les décennies
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="aspect-square bg-muted rounded-lg overflow-hidden hover-lift">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <span className="text-muted-foreground">Photo {index + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partenaires Section */}
      <section id="partenaires" className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Nos Partenaires</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ils nous accompagnent dans cette célébration exceptionnelle
            </p>
          </div>
          
          <div className="space-y-12">
            {/* Sponsors Or */}
            <div>
              <h3 className="text-2xl font-semibold text-center text-secondary mb-8">Sponsors Or</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="aspect-square bg-card rounded-lg shadow-lg flex items-center justify-center hover-lift">
                    <span className="text-muted-foreground">Logo {index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Sponsors Argent */}
            <div>
              <h3 className="text-2xl font-semibold text-center text-muted-foreground mb-8">Sponsors Argent</h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="aspect-square bg-card rounded-lg shadow-lg flex items-center justify-center hover-lift">
                    <span className="text-muted-foreground text-sm">Logo {index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors hover-lift">
              Devenir sponsor
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
