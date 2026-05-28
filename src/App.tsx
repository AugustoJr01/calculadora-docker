import { Route, Routes } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0f14] text-slate-100">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/como-funciona" element={<HowItWorksPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
