import AboutSection from '../../Components/shared/About/About';
import Footer from '../../Components/shared/Footer/Footer';

export default function AboutPage() {
  return (
    <>
      <main className="min-h-[calc(100vh-5rem)] py-10 md:py-16">
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
