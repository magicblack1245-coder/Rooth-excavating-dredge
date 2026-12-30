import { FormEvent, ReactNode, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Asterisk,
  Check,
  CircleArrowUp,
  Compass,
  Cylinder,
  Facebook,
  Hammer,
  LandPlot,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Minus,
  Mountain,
  Phone,
  Plus,
  Send,
  Shovel,
  Sparkles,
  TreePine,
  Waves,
  X,
} from 'lucide-react';

const logo = '/image copy.png';
const localExcavator = '/image copy 2.png';
const localDredging = '/image copy 3.png';
const localClearing = '/image copy 4.png';

const projectPhoto = (id: string) => `https://cdn.builder.io/api/v1/image/assets%2F0379fe4597704bf28b1d949d2e08d93f%2F${id}?format=webp&width=800`;

const hydroSeedingPhoto = projectPhoto('80c0cbf22e0d431b94f436110eeff453');

const pexels = (id: number, ext = 'jpeg') => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&w=1600`;

const stockImages = {
  nightExcavator: pexels(2449603, 'png'),
  towerCranes: pexels(10143238),
  sunsetCranes: pexels(30278762),
  mobileCrane: pexels(9906887),
  excavator: 'https://images.pexels.com/photos/27986721/pexels-photo-27986721.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bulldozer: 'https://images.pexels.com/photos/9577586/pexels-photo-9577586.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  dredging: 'https://images.pexels.com/photos/35612964/pexels-photo-35612964.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  land: 'https://images.pexels.com/photos/16075869/pexels-photo-16075869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

type PageKey = 'home' | 'about' | 'services' | 'projects' | 'contact' | 'privacy';
type ServiceId = 'dozing' | 'excavating' | 'dredging' | 'hydro' | 'clearing' | 'tile' | 'erosion';
type GalleryFilter = 'All' | 'Dozing' | 'Excavating' | 'Dredging' | 'Hydro Seeding' | 'Land Clearing';

interface Service {
  id: ServiceId;
  title: string;
  navTitle: string;
  description: string;
  image: string;
  icon: typeof Shovel;
  bullets: string[];
}

interface GalleryItem {
  title: string;
  category: Exclude<GalleryFilter, 'All'>;
  image: string;
  alt: string;
  local?: boolean;
}

const services: Service[] = [
  {
    id: 'dozing',
    title: 'Dozing / Bulldozing',
    navTitle: 'Dozing',
    description: 'Move earth, shape terrain, level land, and prepare properties for the next phase of work.',
    image: stockImages.bulldozer,
    icon: LandPlot,
    bullets: ['Land leveling', 'Soil moving', 'Terrain shaping', 'Site preparation', 'Property grading'],
  },
  {
    id: 'excavating',
    title: 'Excavating',
    navTitle: 'Excavating',
    description: 'Dependable digging and earthmoving for property improvements, site preparation, and land development.',
    image: localExcavator,
    icon: Shovel,
    bullets: ['General excavation', 'Site preparation', 'Earthmoving', 'Trenching where applicable', 'Land development preparation'],
  },
  {
    id: 'dredging',
    title: 'Dredging',
    navTitle: 'Dredging',
    description: 'Remove accumulated sediment and unwanted material from suitable ponds and waterways.',
    image: localDredging,
    icon: Waves,
    bullets: ['Pond dredging', 'Sediment removal', 'Waterway maintenance', 'Pond improvement projects'],
  },
  {
    id: 'hydro',
    title: 'Hydro Seeding',
    navTitle: 'Hydro Seeding',
    description: 'Efficiently distribute a seed mixture over prepared soil to establish grass and vegetation.',
    image: hydroSeedingPhoto,
    icon: Leaf,
    bullets: ['Residential hydro seeding', 'Large-area seeding', 'Prepared soil seeding', 'Vegetation establishment'],
  },
  {
    id: 'clearing',
    title: 'Land Clearing',
    navTitle: 'Land Clearing',
    description: 'Transform overgrown or obstructed properties into more accessible and usable spaces.',
    image: localClearing,
    icon: TreePine,
    bullets: ['Brush removal', 'Vegetation clearing', 'Overgrown property clearing', 'Land preparation', 'Site access improvement'],
  },
  {
    id: 'tile',
    title: 'Drain Tile',
    navTitle: 'Drain Tile',
    description: 'Install drain tile to move excess water off fields and wet areas of your property.',
    image: projectPhoto('bedcd46d235f416d989e4f4b154ebafb'),
    icon: Cylinder,
    bullets: ['Field drain tile', 'Trenching', 'Tile installation', 'Wet area drainage'],
  },
  {
    id: 'erosion',
    title: 'Erosion Control',
    navTitle: 'Erosion Control',
    description: 'Manage water runoff and help keep soil in place on sloped and washout-prone ground.',
    image: projectPhoto('edabeeb4639b4259b9ed31579542cf09'),
    icon: Mountain,
    bullets: ['Runoff management', 'Tile inlets', 'Slope and washout repair', 'Soil stabilization'],
  },
];

const galleryItems: GalleryItem[] = [
  { title: 'Breaking ground for what is next', category: 'Excavating', image: localExcavator, alt: 'Yellow excavator working across a broad field', local: true },
  { title: 'Pond and waterway work', category: 'Dredging', image: localDredging, alt: 'Yellow excavator dredging along a wooded pond', local: true },
  { title: 'Clearing a path forward', category: 'Land Clearing', image: localClearing, alt: 'Cleared field with brush gathered at the edge', local: true },
  { title: 'Earthmoving in action', category: 'Dozing', image: stockImages.bulldozer, alt: 'Bulldozer moving earth on a construction site' },
  { title: 'Rock-lined pond bank', category: 'Excavating', image: projectPhoto('69d8263bd58245a1ba62575f0ed42409'), alt: 'Pond with a new rock-lined bank and a picnic table in the foreground', local: true },
  { title: 'Seeded wooded hillside', category: 'Hydro Seeding', image: projectPhoto('6a0e1de60b624e05960351c5b9a759b0'), alt: 'Freshly hydro seeded hillside among trees', local: true },
  { title: 'Hydro seeding in progress', category: 'Hydro Seeding', image: projectPhoto('1539e121455c48ac83af61051af9bcb1'), alt: 'Hydro seed mixture being sprayed over prepared soil', local: true },
  { title: 'Pond bank grading', category: 'Dozing', image: projectPhoto('a2ac101d7817483d9aca91284f17d0a4'), alt: 'Pickup truck on a freshly graded pond bank', local: true },
  { title: 'Staging rock for the shoreline', category: 'Excavating', image: projectPhoto('72e3a9d9252b45feb6a8d85b8b380258'), alt: 'Rows of rock piles along a graded pond bank', local: true },
  { title: 'Long-reach creek dredging', category: 'Dredging', image: projectPhoto('c47b75d214c042f5ad3fb66cf1cd1bc8'), alt: 'Long-reach excavator dredging a wooded creek', local: true },
  { title: 'Shoreline riprap', category: 'Excavating', image: projectPhoto('b2737eb440ff4ce0981ab30eb1cc21b2'), alt: 'Rock riprap placed along a pond shoreline', local: true },
  { title: 'Pond muck removal', category: 'Dredging', image: projectPhoto('ce1fed86e8fd4f96b2fe5a583f7a9a66'), alt: 'Long-reach excavator removing muck from a pond lined with pine trees', local: true },
  { title: 'Opening up new ground', category: 'Land Clearing', image: projectPhoto('98380665cc4c447993b3b8578cb38914'), alt: 'Excavator working on a cleared hillside next to a tree line', local: true },
  { title: 'Dredging at sunset', category: 'Dredging', image: '/project-sunset-dredging.webp', alt: 'View from an excavator cab of dredging work at sunset', local: true },
  { title: 'Site preparation', category: 'Excavating', image: stockImages.excavator, alt: 'Yellow excavator working on a gravel construction site' },
  { title: 'Waterfront excavation', category: 'Dredging', image: stockImages.dredging, alt: 'Dredging barge working on open water' },
  { title: 'Making room for growth', category: 'Land Clearing', image: stockImages.land, alt: 'Bulldozer working in a rural landscape' },
  { title: 'Prepared soil, ready to grow', category: 'Hydro Seeding', image: hydroSeedingPhoto, alt: 'Hydro seed being sprayed across bare soil on a property', local: true },
];

const faqs = [
  { question: 'What areas does Rooth Excavating serve?', answer: 'Rooth Excavating is based in Joy, Illinois and serves customers throughout Illinois, Iowa, Missouri, and Western Indiana.' },
  { question: 'How do I know which service my property needs?', answer: 'Tell us about your property, access, terrain, and goal. We can talk through the appropriate service or combination of services for the work you have in mind.' },
  { question: 'Can I request a quote online?', answer: 'Yes. Complete the quote form with the project details you have available, or call (309) 507-3674 to speak directly about your project.' },
  { question: 'Can I share photos of my property?', answer: 'You can mention photo details in the quote form, and our team can discuss the best way to review images of your property during the initial conversation.' },
];

function getPageFromPath(pathname: string): PageKey {
  const path = pathname.replace(/\/$/, '') || '/';
  const pageMap: Record<string, PageKey> = {
    '/': 'home',
    '/about': 'about',
    '/services': 'services',
    '/projects': 'projects',
    '/contact': 'contact',
    '/privacy': 'privacy',
  };
  return pageMap[path] ?? 'home';
}

function usePageNavigation(): [PageKey, (path: string) => void] {
  const [page, setPage] = useState<PageKey>(() => getPageFromPath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setPage(getPageFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string): void => {
    window.history.pushState({}, '', path);
    setPage(getPageFromPath(path));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return [page, navigate];
}

function App() {
  const [page, navigate] = usePageNavigation();
  const [isLoading, setIsLoading] = useState(true);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 950);
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    document.title = pageMeta[page].title;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', pageMeta[page].description);
  }, [page]);

  return (
    <div className="site-shell">
      {isLoading && <PageLoader />}
      <Header page={page} navigate={navigate} />
      <main className="route-frame" key={page}>
        {page === 'home' && <HomePage navigate={navigate} />}
        {page === 'about' && <AboutPage navigate={navigate} />}
        {page === 'services' && <ServicesPage navigate={navigate} />}
        {page === 'projects' && <ProjectsPage navigate={navigate} />}
        {page === 'contact' && <ContactPage />}
        {page === 'privacy' && <PrivacyPage />}
      </main>
      <Footer navigate={navigate} />
      {showTop && (
        <button className="back-to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <CircleArrowUp size={20} />
        </button>
      )}
    </div>
  );
}

const pageMeta: Record<PageKey, { title: string; description: string }> = {
  home: { title: 'Rooth Excavating | Joy, Illinois', description: 'Professional excavation and land services across Illinois, Iowa, Missouri, and Western Indiana.' },
  about: { title: 'About Rooth Excavating | Joy, Illinois', description: 'Learn about Rooth Excavating and the dependable groundwork services we provide across the region.' },
  services: { title: 'Excavation Services | Rooth Excavating', description: 'Explore dozing, excavating, dredging, hydro seeding, land clearing, drain tile, and erosion control services.' },
  projects: { title: 'Projects | Rooth Excavating', description: 'Explore heavy equipment, excavation, dredging, and land preparation photography.' },
  contact: { title: 'Request a Quote | Rooth Excavating', description: 'Talk with Rooth Excavating about your next excavation or land services project.' },
  privacy: { title: 'Privacy Policy | Rooth Excavating', description: 'Privacy information for the Rooth Excavating website.' },
};

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-label="Loading Rooth Excavating">
      <div className="loader-mark"><img src={logo} alt="Rooth Excavating" /></div>
      <div className="loader-line"><span /></div>
      <p>PREPARING THE GROUNDWORK</p>
    </div>
  );
}

function Header({ page, navigate }: { page: PageKey; navigate: (path: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links: Array<{ label: string; path: string; page: PageKey }> = [
    { label: 'Home', path: '/', page: 'home' },
    { label: 'About', path: '/about', page: 'about' },
    { label: 'Services', path: '/services', page: 'services' },
    { label: 'Projects', path: '/projects', page: 'projects' },
    { label: 'Contact', path: '/contact', page: 'contact' },
  ];
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const go = (path: string): void => {
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="utility-bar">
        <a href="tel:+13095073674"><Phone size={13} /> (309) 507-3674</a>
        <span><MapPin size={13} /> Joy, Illinois · Serving IL · IA · MO · IN</span>
      </div>
      <div className="header-inner">
        <button className="brand" onClick={() => go('/')} aria-label="Rooth Excavating home">
          <img src={logo} alt="Rooth Excavating logo" />
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <button key={link.path} className={page === link.page ? 'active' : ''} onClick={() => go(link.path)}>{link.label}</button>
          ))}
          <button className="mobile-call" onClick={() => { setMenuOpen(false); window.location.href = 'tel:+13095073674'; }}><Phone size={16} /> Call now</button>
        </nav>
        <div className="header-actions">
          <a className="header-phone" href="tel:+13095073674" aria-label="Call (309) 507-3674"><Phone size={17} /></a>
          <button className="button button-small" onClick={() => go('/contact')}>Request a quote <ArrowRight size={15} /></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer({ navigate }: { navigate: (path: string) => void }) {
  return (
    <footer className="site-footer">
      <div className="footer-top section-wrap">
        <div className="footer-brand">
          <img src={logo} alt="Rooth Excavating" />
          <p>Professional excavation and land services based in Joy, Illinois.</p>
          <a className="social-link" href="https://www.facebook.com/profile.php?id=61593635653983" target="_blank" rel="noopener noreferrer" aria-label="Rooth Excavating on Facebook"><Facebook size={17} /></a>
        </div>
        <div className="footer-column"><h3>Explore</h3><button onClick={() => navigate('/')}>Home</button><button onClick={() => navigate('/about')}>About us</button><button onClick={() => navigate('/services')}>Services</button><button onClick={() => navigate('/projects')}>Projects</button><button onClick={() => navigate('/contact')}>Contact</button></div>
        <div className="footer-column"><h3>Services</h3>{services.map((service) => <button key={service.id} onClick={() => navigate('/services')}>{service.navTitle}</button>)}</div>
        <div className="footer-column footer-contact"><h3>Contact</h3><a href="tel:+13095073674">(309) 507-3674</a><a href="mailto:roothexcavating@yahoo.com">roothexcavating@yahoo.com</a><span>Joy, IL 61260</span><span>Serving IL · IA · MO · IN</span></div>
      </div>
      <div className="footer-bottom section-wrap"><span>© 2026 Rooth Excavating. All Rights Reserved.</span><div><button onClick={() => navigate('/privacy')}>Privacy Policy</button><span className="footer-divider">/</span><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions</a></div></div>
    </footer>
  );
}

function ButtonLink({ children, onClick, secondary = false }: { children: ReactNode; onClick: () => void; secondary?: boolean }) {
  return <button className={`button ${secondary ? 'button-outline' : ''}`} onClick={onClick}>{children}<ArrowRight size={16} /></button>;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow"><Asterisk size={13} /> {children}</div>;
}

function PageHero({ eyebrow, title, description, image, word }: { eyebrow: string; title: string; description: string; image: string; word: string }) {
  return <section className="page-hero" style={{ backgroundImage: `linear-gradient(180deg, rgba(10,10,11,.35), rgba(10,10,11,.2) 40%, rgba(10,10,11,.92)), url("${image}")` }}><span className="ghost-word" aria-hidden="true">{word}</span><div className="section-wrap page-hero-inner"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{description}</p></div></section>;
}

function SectionHeading({ eyebrow, title, children, align = 'left' }: { eyebrow: string; title: string; children?: ReactNode; align?: 'left' | 'center' }) {
  return <div className={`section-heading align-${align}`}><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

function HomePage({ navigate }: { navigate: (path: string) => void }) {
  const featured = [services[1], services[2]];
  return <>
    <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(10,10,11,.88), rgba(10,10,11,.3) 55%, rgba(10,10,11,.15)), linear-gradient(0deg, rgba(10,10,11,.75), transparent 45%), url("${stockImages.nightExcavator}")` }}>
      <span className="ghost-word" aria-hidden="true">excavate</span>
      <div className="section-wrap hero-inner">
        <div className="hero-copy">
          <p>From excavation and dozing to dredging, hydro seeding, and land clearing, Rooth Excavating delivers dependable land services across the region.</p>
          <h1>Building the Groundwork <span>For What's Next.</span></h1>
          <div className="hero-buttons">
            <button className="pill-light" onClick={() => navigate('/contact')}>Request a free quote</button>
            <button className="pill-light" onClick={() => navigate('/services')}>All services</button>
          </div>
        </div>
        <div className="hero-cards">
          {featured.map((service) => <button key={service.id} className="hero-card" onClick={() => navigate('/services')}><span className="hero-card-image"><img src={service.image} alt="" /></span><small>Our service</small><strong>{service.navTitle}</strong><em>Free quote</em></button>)}
        </div>
      </div>
    </section>
    <section className="category-section section-wrap">
      <SectionHeading eyebrow="Find the right service" title="Explore by Service" align="center" />
      <div className="category-grid">{services.map((service) => <button key={service.id} className="category-card" onClick={() => navigate('/services')}><strong>{service.navTitle}</strong><img src={service.image} alt="" loading="lazy" /></button>)}</div>
    </section>
    <section className="coverage-strip section-wrap" aria-label="Service coverage">
      <span><MapPin size={22} /> Illinois</span><span><Compass size={22} /> Iowa</span><span><LandPlot size={22} /> Missouri</span><span><TreePine size={22} /> Western Indiana</span><span><Hammer size={22} /> Based in Joy, IL</span>
    </section>
    <section className="banner-grid section-wrap">
      <PromoBanner word="dig" tag="From the ground up" title="Excavation & Site Preparation" image={stockImages.sunsetCranes} onClick={() => navigate('/services')} />
      <PromoBanner word="flow" tag="Ponds & waterways" title="Dredging & Sediment Removal" image={stockImages.dredging} onClick={() => navigate('/services')} />
    </section>
    <LatestWork navigate={navigate} />
    <section className="split-section section-wrap"><div className="split-image image-frame"><img src={stockImages.mobileCrane} alt="Mobile crane lifting a load from a truck" loading="lazy" /><div className="image-label"><span>Rooth Excavating</span><strong>Work that holds<br />its ground.</strong></div></div><div className="split-copy"><Eyebrow>Why Rooth</Eyebrow><h2>Reliable equipment.<br /><span>Quality groundwork.</span></h2><p>We focus on the practical details that make a property easier to use, improve, or build on. The result is straightforward service for the work in front of you.</p><div className="feature-list"><Feature icon={Compass} title="Regional coverage" text="Serving customers across four states from Joy, Illinois." /><Feature icon={Hammer} title="Versatile capabilities" text="One team for excavation, land, water, and vegetation work." /><Feature icon={Check} title="Professional approach" text="Clear communication and a focus on dependable project work." /></div><ButtonLink onClick={() => navigate('/services')}>Explore our services</ButtonLink></div></section>
    <ServiceArea navigate={navigate} />
    <FaqSection />
    <FinalCta navigate={navigate} />
  </>;
}

function PromoBanner({ word, tag, title, image, onClick }: { word: string; tag: string; title: string; image: string; onClick: () => void }) {
  return <button className="promo-banner" onClick={onClick}><img src={image} alt="" loading="lazy" /><span className="ghost-word" aria-hidden="true">{word}</span><span className="promo-content"><span className="eyebrow"><Asterisk size={13} /> {tag}</span><span className="promo-row"><strong>{title}</strong><em>Explore services <ArrowRight size={15} /></em></span></span></button>;
}

function LatestWork({ navigate }: { navigate: (path: string) => void }) {
  return <section className="latest-section section-wrap"><SectionHeading eyebrow="Selected work" title="Our Work in Action" align="center" /><div className="latest-grid">{galleryItems.slice(0, 4).map((item) => <button key={item.title} className="work-card" onClick={() => navigate('/projects')}><span><img src={item.image} alt={item.alt} loading="lazy" /></span><small>{item.category}</small><strong>{item.title}</strong></button>)}</div><ButtonLink secondary onClick={() => navigate('/projects')}>Explore projects</ButtonLink></section>;
}

function Feature({ icon: Icon, title, text }: { icon: typeof Compass; title: string; text: string }) {
  return <div className="feature"><div className="feature-icon"><Icon size={18} /></div><div><h3>{title}</h3><p>{text}</p></div></div>;
}

function ServiceArea({ navigate }: { navigate: (path: string) => void }) {
  return <section className="area-section"><div className="section-wrap area-inner"><div className="area-copy"><Eyebrow>Where we work</Eyebrow><h2>Proudly serving<br /><span>four states.</span></h2><p>Based in Joy, Illinois, Rooth Excavating serves customers throughout Illinois, Iowa, Missouri, and Western Indiana.</p><ButtonLink onClick={() => navigate('/contact')}>Discuss your project</ButtonLink></div><div className="area-map" aria-label="Service area map illustration"><div className="map-grid" /><div className="map-state state-il"><span>IL</span></div><div className="map-state state-ia"><span>IA</span></div><div className="map-state state-mo"><span>MO</span></div><div className="map-state state-in"><span>IN</span></div><div className="map-pin"><MapPin size={20} /><span>Joy, IL</span></div></div></div></section>;
}

function GalleryTile({ item, onClick }: { item: GalleryItem; onClick?: () => void }) {
  return <button className="gallery-tile" onClick={onClick} aria-label={`View ${item.title}`}><img src={item.image} alt={item.alt} loading="lazy" /></button>;
}

function FinalCta({ navigate }: { navigate: (path: string) => void }) {
  return <section className="final-cta" style={{ backgroundImage: `linear-gradient(90deg, rgba(10,10,11,.9), rgba(10,10,11,.45)), url("${stockImages.towerCranes}")` }}><div className="section-wrap final-cta-inner"><div><Eyebrow>Start a conversation</Eyebrow><h2>Have a project that<br /><span>needs groundwork?</span></h2></div><div><p>Let's talk about your property and how Rooth Excavating can help.</p><ButtonLink onClick={() => navigate('/contact')}>Request a free quote</ButtonLink></div></div></section>;
}

function AboutPage({ navigate }: { navigate: (path: string) => void }) {
  return <><PageHero eyebrow="About Rooth Excavating" title="Groundwork you can count on." description="Rooth Excavating is based in Joy, Illinois, providing excavation and land services throughout Illinois, Iowa, Missouri, and Western Indiana." image={stockImages.towerCranes} word="about" /><section className="story-section section-wrap"><div className="story-image image-frame"><img src={localExcavator} alt="Excavator preparing a broad field" /><div className="vertical-label">JOY, ILLINOIS · ESTABLISHED FOR THE WORK AHEAD</div></div><div className="story-copy"><Eyebrow>Our company</Eyebrow><h2>Your partner for excavation & land services.</h2><p>Rooth Excavating provides a variety of land and excavation services to help property owners and customers tackle their outdoor projects. From dozing and excavation to dredging, hydro seeding, and land clearing, the company offers versatile services for different property needs.</p><p>Located in Joy, Illinois, Rooth Excavating serves a regional customer base across Illinois, Iowa, Missouri, and Western Indiana.</p><ButtonLink onClick={() => navigate('/contact')}>Contact our team</ButtonLink></div></section><section className="approach-section"><div className="section-wrap"><SectionHeading eyebrow="Our approach" title="Every project starts with the right groundwork." align="center"><span>We keep the process clear, practical, and centered on what your property needs.</span></SectionHeading><div className="approach-grid"><ApproachStep number="01" title="Understand the project" text="Learn about your property, goals, access, and requirements." /><ApproachStep number="02" title="Plan the work" text="Identify the appropriate services and project needs." /><ApproachStep number="03" title="Get to work" text="Provide the requested excavation and land services." /></div></div></section><section className="about-services section-wrap"><SectionHeading eyebrow="What we do" title="Capabilities for changing terrain." /><div className="capability-list">{services.map((service, index) => <div className="capability" key={service.id}><span>0{index + 1}</span><h3>{service.title}</h3><p>{service.description}</p><ArrowRight size={19} /></div>)}</div></section><ServiceArea navigate={navigate} /><FaqSection /></>;
}

function ApproachStep({ number, title, text }: { number: string; title: string; text: string }) {
  return <div className="approach-step"><span>{number}</span><div className="step-line" /><h3>{title}</h3><p>{text}</p></div>;
}

function ServicesPage({ navigate }: { navigate: (path: string) => void }) {
  return <><PageHero eyebrow="Our services" title="Complete land & excavation services." description="From moving earth to preparing properties and improving landscapes, explore the services offered by Rooth Excavating." image={stockImages.nightExcavator} word="services" /><section className="services-detail section-wrap">{services.map((service, index) => <ServiceDetail key={service.id} service={service} index={index} navigate={navigate} />)}</section><section className="question-cta section-wrap"><div><Eyebrow>Need a starting point?</Eyebrow><h2>Not sure which service<br /><span>your project needs?</span></h2></div><div><p>Tell us about your property and project. We'll help you discuss the right service for your requirements.</p><ButtonLink onClick={() => navigate('/contact')}>Contact Rooth Excavating</ButtonLink></div></section><FaqSection /></>;
}

function ServiceDetail({ service, index, navigate }: { service: Service; index: number; navigate: (path: string) => void }) {
  const Icon = service.icon;
  return <article className={`service-detail ${index % 2 === 1 ? 'reverse' : ''}`}><div className="detail-image image-frame"><img src={service.image} alt={`${service.title} at work`} loading="lazy" /><span className="detail-number">0{index + 1}</span></div><div className="detail-copy"><div className="detail-icon"><Icon size={22} /></div><Eyebrow>{service.navTitle}</Eyebrow><h2>{service.title}</h2><p>{service.description}</p><ul>{service.bullets.map((bullet) => <li key={bullet}><Check size={15} /> {bullet}</li>)}</ul><ButtonLink onClick={() => navigate('/contact')}>Request {service.navTitle.toLowerCase()} quote</ButtonLink></div></article>;
}

function ProjectsPage({ navigate }: { navigate: (path: string) => void }) {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const filtered = useMemo(() => filter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === filter), [filter]);
  const filters: GalleryFilter[] = ['All', 'Dozing', 'Excavating', 'Dredging', 'Hydro Seeding', 'Land Clearing'];
  return <><PageHero eyebrow="Project gallery" title="Work that moves the earth." description="Explore heavy equipment, land preparation, excavation, and property improvement photography." image={stockImages.sunsetCranes} word="projects" /><section className="projects-section section-wrap"><div className="filter-row" role="tablist" aria-label="Project categories">{filters.map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} role="tab" aria-selected={filter === item}>{item}</button>)}</div><div className="project-grid">{filtered.map((item) => <GalleryTile key={`${item.title}-${item.category}`} item={item} onClick={() => setSelected(item)} />)}</div><div className="project-note"><Sparkles size={17} /><p>Photography includes Rooth Excavating project photos and relevant construction imagery. Stock images are presented as industry visuals, not claimed completed projects.</p></div></section><section className="project-cta section-wrap"><div><Eyebrow>Have a similar project in mind?</Eyebrow><h2>Let's move your next<br /><span>project forward.</span></h2></div><ButtonLink onClick={() => navigate('/contact')}>Request a quote</ButtonLink></section><FaqSection />{selected && <Lightbox item={selected} onClose={() => setSelected(null)} />}</>;
}

function Lightbox({ item, onClose }: { item: GalleryItem; onClose: () => void }) {
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}><div className="lightbox-content" onClick={(event) => event.stopPropagation()}><button className="lightbox-close" onClick={onClose} aria-label="Close image"><X size={21} /></button><img src={item.image} alt={item.alt} /><div><small>{item.category}</small><h2>{item.title}</h2></div></div></div>;
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const fullName = String(form.get('fullName') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const service = String(form.get('service') ?? '').trim();
    if (!fullName || !email || !service) { setFormError('Please complete your name, email, and service before continuing.'); return; }
    const body = [`Name: ${fullName}`, `Phone: ${form.get('phone') ?? ''}`, `Project location: ${form.get('location') ?? ''}`, `Service: ${service}`, `Preferred start date: ${form.get('startDate') ?? ''}`, `Project size: ${form.get('size') ?? ''}`, '', `Project description: ${form.get('description') ?? ''}`, '', `Additional information: ${form.get('additional') ?? ''}`].join('\\n');
    window.location.href = `mailto:roothexcavating@yahoo.com?subject=${encodeURIComponent(`Quote request from ${fullName}`)}&body=${encodeURIComponent(body)}`;
    setFormError('');
    setSubmitted(true);
  };
  return <><PageHero eyebrow="Contact Rooth Excavating" title="Let's get your project moving." description="Looking for excavation, dozing, dredging, hydro seeding, or land clearing services? Let's talk about your property." image={stockImages.towerCranes} word="contact" /><section className="contact-section section-wrap"><div className="contact-info"><Eyebrow>Start here</Eyebrow><h2>Tell us what<br /><span>you're working on.</span></h2><p>Use the form to share the essentials, or reach out directly. We serve Illinois, Iowa, Missouri, and Western Indiana from our base in Joy, Illinois.</p><div className="contact-cards"><a href="tel:+13095073674"><Phone size={20} /><span><small>Phone</small><strong>(309) 507-3674</strong></span><ArrowRight size={17} /></a><a href="mailto:roothexcavating@yahoo.com"><Mail size={20} /><span><small>Email</small><strong>roothexcavating@yahoo.com</strong></span><ArrowRight size={17} /></a><div><MapPin size={20} /><span><small>Location</small><strong>Joy, Illinois 61260</strong></span></div><a href="https://www.facebook.com/profile.php?id=61593635653983" target="_blank" rel="noopener noreferrer"><Facebook size={20} /><span><small>Social</small><strong>Follow us on Facebook</strong></span><ArrowRight size={17} /></a></div></div><QuoteForm onSubmit={onSubmit} submitted={submitted} error={formError} /></section><section className="map-section section-wrap"><div className="map-heading"><Eyebrow>Service area</Eyebrow><h2>Serving the heartland.</h2><p>Based in Joy, Illinois · Serving Illinois, Iowa, Missouri & Western Indiana.</p></div><div className="map-embed"><iframe title="Map showing Joy, Illinois" src="https://www.google.com/maps?q=Joy%2C%20Illinois&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></section><FaqSection /></>;
}

function QuoteForm({ onSubmit, submitted, error }: { onSubmit: (event: FormEvent<HTMLFormElement>) => void; submitted: boolean; error: string }) {
  return <form className="quote-form" onSubmit={onSubmit}><div className="form-heading"><Eyebrow>Request a quote</Eyebrow><h2>Project details</h2><p>Share what you know. We can discuss the rest.</p></div>{submitted ? <div className="form-success"><div><Check size={22} /></div><h3>Your email draft is ready.</h3><p>Your email app should open with the project details addressed to Rooth Excavating. If it doesn't, call us directly at (309) 507-3674.</p><button type="button" className="text-link" onClick={() => window.location.reload()}>Start another request <ArrowRight size={16} /></button></div> : <><div className="form-grid"><label>Full name *<input name="fullName" type="text" required placeholder="Your name" /></label><label>Phone number<input name="phone" type="tel" placeholder="(309) 000-0000" /></label><label>Email address *<input name="email" type="email" required placeholder="you@example.com" /></label><label>Project location<input name="location" type="text" placeholder="City, state" /></label><label>Service needed *<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.id} value={service.title}>{service.title}</option>)}<option value="Multiple Services">Multiple Services</option><option value="Other">Other</option></select></label><label>Preferred start date<input name="startDate" type="text" placeholder="As soon as possible" /></label><label>Approximate project size<input name="size" type="text" placeholder="Optional" /></label><label>Additional information<input name="additional" type="text" placeholder="Anything else to share?" /></label></div><label className="full-field">Project description<textarea name="description" rows={5} placeholder="Tell us about your property and project..."></textarea></label>{error && <p className="form-error">{error}</p>}<button className="button form-submit" type="submit">Submit my quote request <Send size={16} /></button><p className="form-note">Submitting opens an email addressed to Rooth Excavating with your details.</p></>}</form>;
}

function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  return <section className="faq-section section-wrap"><SectionHeading eyebrow="Questions" title="Good to know." align="center"><span>A few answers before we get to work.</span></SectionHeading><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${open === index ? 'open' : ''}`} key={faq.question}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{faq.question}</span>{open === index ? <Minus size={18} /> : <Plus size={18} />}</button>{open === index && <p>{faq.answer}</p>}</div>)}</div></section>;
}

function PrivacyPage() {
  return <><PageHero eyebrow="Your privacy" title="Privacy policy." description="A straightforward overview of how this website handles information you choose to share." image={stockImages.sunsetCranes} word="privacy" /><section className="legal-section section-wrap"><Eyebrow>Effective December 2026</Eyebrow><h2>Information you choose to share</h2><p>Rooth Excavating respects your privacy. This website does not require an account and does not sell personal information.</p><h3>Quote requests</h3><p>When you use the quote form, your browser prepares an email containing the details you provide. That message is sent through your own email application to the Rooth Excavating email address.</p><h3>Website analytics and links</h3><p>External links, including the Google Maps embed and Facebook page, are governed by the privacy policies of those services. This website may use basic browser storage or technical information needed for normal operation.</p><h3>Questions</h3><p>For questions about privacy or your information, contact roothexcavating@yahoo.com.</p></section></>;
}

export default App;
