import Head from 'next/head';
import Navigation from '@/components/Navigation';
import HeroSlider from '@/components/HeroSlider';
import StorySection from '@/components/StorySection';
import ReviewSection from '@/components/ReviewSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Burger King House - Le Roi des Burgers</title>
        <meta name="description" content="Les meilleurs burgers de la ville depuis 1985. Des ingrédients frais, une qualité supérieure et des saveurs authentiques." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen">
        <Navigation />
        <main>
          <HeroSlider />
          <StorySection />
          <ReviewSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
