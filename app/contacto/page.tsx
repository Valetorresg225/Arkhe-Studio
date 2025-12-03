import Navbar from '../../components/navbar';
import { ContactForm } from "@/components/ui/contact-form";
import InfiniteGallery from "@/components/infinite-gallery";
import Footer from "@/components/footer";

export default function ContactoPage() {
  return (
    <>
      <Navbar />
      <main className="py-16 px-4 md:px-16 lg:px-24 mt-8 md:mt-12 overflow-x-hidden">
        <h1
          className="text-4xl md:text-5xl font-bold mb-0 text-left text-[70px] md:text-[165px]"
          style={{ color: '#a52b2a', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 'bold' }}
        >
          CONTÁCTANOS
        </h1>
        <div
          className="text-catacomb max-w-2xl text-left mb-32 text-[30px] md:text-[40px]"
          style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded', lineHeight: '1.1', fontWeight: 400 }}
        >
          Y empecemos a cambiar las reglas
        </div>
        <ContactForm />
        <div className="mt-16">
          <InfiniteGallery />
        </div>
      </main>
      <Footer />
    </>
  );
}
