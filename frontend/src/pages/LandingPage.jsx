import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Features from '../components/Features';
import CallToAction from '../components/CallToAction';
import Footer from '../components/Footer';

export default function LandingPage({ loginHref, signupHref }) {
  const actionHref = signupHref || '#demo';
  const actionLabel = signupHref ? 'Create an account' : 'Try the demo';

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-2 focus:z-10 focus:rounded focus:bg-white focus:p-3">
        Skip to content
      </a>
      <Navbar loginHref={loginHref} actionHref={actionHref} actionLabel={actionLabel} />
      <main id="main">
        <Hero actionHref={actionHref} actionLabel={actionLabel} />
        <About />
        <Features />
        <CallToAction actionHref={actionHref} actionLabel={actionLabel} />
      </main>
      <Footer />
    </>
  );
}
