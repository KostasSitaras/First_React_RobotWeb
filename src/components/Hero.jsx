import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import './editorial-home.css';

export default function Hero() {
  return (
    <section className="story-hero editorial-hero" aria-labelledby="hero-name">
      <div className="editorial-topline"><span>Independent mind. Human perspective.</span><span>Thessaloniki, GR — 40°38′N</span></div>
      <h1 id="hero-name" className="editorial-headline"><span>CODE WITH</span><span>CHARACTER.</span></h1>
      <div className="editorial-note"><span>THE PERSON BEHIND THE PIXELS</span><p>I’m Konstantinos Sitaras. I turn curiosity into useful software — with a little character and a lot of care.</p></div>
      <div className="editorial-signature" aria-hidden="true">a human touch.</div>
      <Link to="/about" className="editorial-card" aria-label="Meet Konstantinos Sitaras — about me">
        <div className="editorial-card-top"><span>KCODE / MEET THE PERSON</span><ArrowUpRight size={22} aria-hidden="true" /></div>
        <span className="editorial-monogram" aria-hidden="true">K<span>S</span></span>
        <div className="editorial-card-bottom"><span>KONSTANTINOS<br />SITARAS</span><span>SOFTWARE<br />ENGINEER</span></div>
      </Link>
      <Link to="/#contact" className="editorial-seal" aria-label="Get in touch — open to junior opportunities"><ArrowUpRight size={25} aria-hidden="true" /><span>OPEN TO<br />WHAT’S NEXT</span></Link>
      <div className="editorial-footer"><p>GOOD PEOPLE.<br />THOUGHTFUL SOFTWARE.</p><Link to="/#work">Explore selected work <ArrowDownRight size={23} aria-hidden="true" /></Link><span>PORTFOLIO / VOL. 01<br />REACT · JAVASCRIPT · NODE.JS</span></div>
    </section>
  );
}
