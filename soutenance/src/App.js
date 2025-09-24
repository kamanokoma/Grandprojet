import { Routes, Route } from 'react-router-dom';
import './index.css';
import Accueil from './pages/Accueil';
import Destinations from './pages/Destinations';
import Apropos from './pages/Apropos';
import AccommodationSection from './components/AccommodationSection';
import DestinationDetailPage from './pages/DestinationDetailPage';
import Logements from './pages/Logements';
import LogementDetailPage from './pages/LogementDetailPage';
import ReservationPage from './pages/ReservationPage';
import ReservationSuccess from './pages/ReservationSuccess';
import AuthPage from './pages/AuthPage';
import Contact from './pages/Contact';
import ConditionsGenerales from './pages/ConditionsGenerales';
import NosReseaux from './pages/NosReseaux';
import NosServices from './pages/NosServices';
import RencontresLocales from './pages/RencontresLocales';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Admin from './pages/Admin';
import Dashboard from './pages/Dashboard';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './pages/ProtectedRoute';
import Sejours from './pages/Sejours';
import Voyages from './pages/Voyages';
import Annonces from './pages/Annonces';
import FAQ from './pages/FAQ';
import MentionsLegales from './pages/MentionsLegales';
import PolitiqueConfidentialite from './pages/PolitiqueConfidentialite';
import NosPartenaires from './pages/NosPartenaires';


function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-16">
        <Routes>
          {/* --- Routes Publiques --- */}
          <Route path="/" element={<Accueil />} />
          <Route path="/accueil" element={<Accueil />} /> {/* Alias pour le lien du header */}
          <Route path="/apropos" element={<Apropos />} /> {/* Route principale */}
          <Route path="/a-propos" element={<Apropos />} /> {/* Alias pour les liens avec tiret */}
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/accommodation" element={<AccommodationSection />} />
          <Route path="/destinations/:id" element={<DestinationDetailPage />} />
          <Route path="/logements" element={<Logements />} />
          <Route path="/logement/:id" element={<LogementDetailPage />} />
          <Route path="/reservation-success" element={<ReservationSuccess />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/nos-reseaux" element={<NosReseaux />} />
          <Route path="/nos-services" element={<NosServices />} />
          <Route path="/rencontres-locales" element={<RencontresLocales />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/annonces" element={<Annonces />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/nos-partenaires" element={<NosPartenaires />} />

          {/* --- Alias de routes pour la compatibilité des liens --- */}
          <Route path="/voyages" element={<Voyages />} /> {/* Alias pour la page "Voyages" */}
          <Route path="/sejours" element={<Sejours />} /> {/* Alias pour la page "Séjours" */}
          <Route path="/conditions-generales" element={<ConditionsGenerales />} /> {/* Route principale */}
          <Route path="/conditions-legales" element={<MentionsLegales />} /> {/* Alias pour "Conditions Légales" */}
          <Route path="/mentions-legales" element={<MentionsLegales />} /> {/* Route pour "Mentions Légales" */}
          <Route path="/politique-de-confidentialite" element={<PolitiqueConfidentialite />} />
          {/* Alias avec faute de frappe possible */}
          <Route path="/politique-de-confidentialiter" element={<PolitiqueConfidentialite />} />


          {/* --- Routes Protégées --- */}
          <Route path="/reservation" element={<ProtectedRoute><ReservationPage /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly={true}><Admin /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute adminOnly={true}><Dashboard /></ProtectedRoute>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
