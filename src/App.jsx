
import React, { useState } from 'react';
import {
  ArrowRight,
  Menu,
  X,
  Instagram,
  MessageCircle,
  Sparkles,
  Heart,
  Gem,
  Flower2
} from 'lucide-react';

const collections = [
  {
    name: 'Everyday Elegance',
    note: 'Little details for every day',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=88',
    label: 'THE EVERYDAY EDIT'
  },
  {
    name: 'A Touch of Grace',
    note: 'Pieces that make a moment',
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=88',
    label: 'THE STATEMENT EDIT'
  },
  {
    name: 'Made to Be Yours',
    note: 'Thoughtful gifts, chosen with love',
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=88',
    label: 'THE GIFT EDIT'
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Add your WhatsApp number with country code, digits only.
  const businessNumber = '918224853113';
  const instagramUrl = 'https://www.instagram.com/findyourself.fy?jplx=MTE4NjBxcTJqdmlrZQ==';

  const message = encodeURIComponent(
    "Hello FIND YOURSELF, I'd love to know more about your jewellery collection."
  );

  const whatsappUrl = businessNumber
    ? `https://wa.me/${businessNumber}?text=${message}`
    : `https://wa.me/?text=${message}`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="top-note">
        A LITTLE BEAUTY. A LITTLE MORE YOU
        <span>✦</span>
        DISCOVER FIND YOURSELF
      </div>

      <header className="header">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          FIND <i>YOURSELF</i>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'navigation is-open' : 'navigation'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#collection" onClick={closeMenu}>Collection</a>
          <a href="#philosophy" onClick={closeMenu}>Our Philosophy</a>
          <a href="#about" onClick={closeMenu}>About Us</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a
          className="header-order"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={16} />
          Order on WhatsApp
        </a>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">

          <div className="hero-copy">

            <p className="eyebrow">
              BEYOND LIMITATIONS. BEYOND EXPECTATIONS.
            </p>

            <h1>
              Crafted to<br />
              <em>CAPTIVATE.</em>
            </h1>

            <div className="ornament">
              <span></span>
              <Flower2 size={20} />
              <span></span>
            </div>

            <p className="hero-intro">
              Jewellery that celebrates every version of you.
              <br />
              Timeless pieces. Meaningful connections.
              <br />
              Made to reflect the <i>real you.</i>
            </p>

            <a className="primary-button" href="#collection">
              Explore collection <ArrowRight size={16} />
            </a>

            <p className="hero-foot">
              BEYOND CULTURES <b>✦</b> BEYOND EXPECTATIONS <b>✦</b> BEYOND LIMITATIONS
            </p>

          </div>

          <div className="hero-art" aria-label="FIND YOURSELF circular brand logo">

            <div className="halo halo-one"></div>
            <div className="halo halo-two"></div>

            <div className="logo-wrap">
              <img
                src={`${import.meta.env.BASE_URL}assets/find-yourself-logo.png`}
                alt="FIND YOURSELF — women of every generation"
              />
            </div>
{/* 
            <div className="logo-caption">
              <Sparkles size={16} />
              <span>
                Made to reflect<br />
                <i>the real you.</i>
              </span>
            </div> */}

            <span className="side-note">
              A CELEBRATION OF YOU
            </span>

          </div>
        </section>

        {/* PROMISE SECTION */}
        <section className="promise" id="about">

          <div className="promise-heading">
            <p className="eyebrow">OUR PROMISE</p>

            <h2>
              More than jewellery,
              <br />
              <em>it's a reflection of you.</em>
            </h2>

            <div className="small-flourish">
              <span></span>
              <Flower2 size={18} />
              <span></span>
            </div>
          </div>

          <div className="promise-values">

            <div className="promise-item">
              <Gem />
              <h3>Timeless<br />Designs</h3>
            </div>

            <div className="promise-item">
              <Heart />
              <h3>Made with<br />Purpose</h3>
            </div>

            <div className="promise-item">
              <Flower2 />
              <h3>Celebrate Your<br />Individuality</h3>
            </div>

          </div>
        </section>

        {/* COLLECTION SECTION */}
        <section className="collection section" id="collection">

          <div className="section-heading">

            <div>
              <p className="eyebrow">THE FIND YOURSELF EDIT</p>
              <h2>
                Jewellery for <em>every you.</em>
              </h2>
            </div>

            <p>
              From the everyday to the unforgettable, discover pieces
              that feel personal, beautiful and entirely yours.
            </p>

          </div>

          <div className="collection-grid">

            {collections.map((item, index) => (
              <article className="collection-card" key={item.name}>

                <a className="collection-photo" href="#contact">
                  <img src={item.image} alt={item.name} />

                  <span className="photo-label">
                    {item.label}
                  </span>

                  <span className="photo-arrow">
                    <ArrowRight />
                  </span>
                </a>

                <div className="collection-info">

                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.note}</p>
                  </div>

                  <span>0{index + 1}</span>

                </div>
              </article>
            ))}

          </div>

          <p className="collection-note">
            A GROWING COLLECTION, CURATED WITH YOU IN MIND
          </p>

        </section>

        {/* PHILOSOPHY SECTION */}
        <section className="philosophy" id="philosophy">

          <div className="philosophy-mark">
            <img
              src={`${import.meta.env.BASE_URL}assets/find-yourself-logo.png`}
              alt="FIND YOURSELF logo"
            />
          </div>

          <div className="philosophy-copy">

            <p className="eyebrow">OUR PHILOSOPHY</p>

            <h2>
              Not just what<br />
              you wear. <em>Who you are.</em>
            </h2>

            <p>
              FIND YOURSELF is a celebration of individuality.
              Beyond cultures, beyond expectations, beyond limitations
              — because your story belongs to you.
            </p>

            <p>
              At every age and every stage, choose what makes you feel
              like yourself. Let your style be your own expression.
            </p>

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact" id="contact">

          <p className="eyebrow">
            YOUR NEXT FAVOURITE PIECE IS WAITING
          </p>

          <h2>
            Find something<br />
            <em>that feels like you.</em>
          </h2>

          <p>
            For orders, product details and availability,
            we'd love to hear from you.
          </p>

          <a
            className="contact-button"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} />
            Chat with us on WhatsApp
            <ArrowRight size={15} />
          </a>

        </section>

      </main>

      {/* FOOTER */}
      <footer>

        <a className="footer-mark" href="#home">
          FIND <i>YOURSELF</i>
        </a>

        <p>
          Beyond cultures. Beyond expectations. Beyond limitations.
        </p>

        <div className="footer-right">
          <a
  href={instagramUrl}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Visit FIND YOURSELF on Instagram"
>
  <Instagram size={17} />
</a>

          <span>
            © {new Date().getFullYear()} FIND YOURSELF
          </span>
        </div>

      </footer>
    </>
  );
}
