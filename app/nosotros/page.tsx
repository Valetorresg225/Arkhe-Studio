import Navbar from '../../components/navbar';
import NosotrosSection from '../../components/nosotros-section';

export default function NosotrosPage() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden">
        <NosotrosSection />
      </main>
    </>
  );
}
