import { useEffect, useRef, useState } from 'react';
import authorsData from '../data/authors.json';
import committeeData from '../data/committee.json';
import datesData from '../data/dates.json';
import prmitr from '../assets/prmitr.webp';
import ambadevi from '../assets/ambadevi.jpg';
import chikhaldara from '../assets/chikhaldara.png';
import melghat from '../assets/melghat.png';
import upperwardha from '../assets/upperwardha.png';
import shegao from '../assets/shegao.jpg';
// import dharkhora from '../assets/dharkhora.webp';
import semadoh from '../assets/semadoh.jpg';
import connectivity from '../assets/connectivity.png';
const landmarkHotel = new URL('../assets/landmark.avif', import.meta.url).href;
const primeParkHotel = new URL('../assets/prime-park.avif', import.meta.url).href;
import logo from '../assets/logo.jpeg';

const icons = {
  loc: (
    <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  cal: (
    <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  arr: (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  ),
  mail: (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  info: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
  user: (
    <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
};

const pageRoutes = new Set(['committee', 'author-guidelines', 'venue', 'program', 'contact']);

function getHashRoute() {
  return window.location.hash.replace(/^#\/?/, '');
}

function buildGoogleMapUrl(query) {
  const params = new URLSearchParams({
    api: '1',
    query,
  });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

const programTracks = [
  {
    title: 'Computing and Processing',
    topics: [
      'Computer Architecture and Organization',
      'Parallel, Distributed, and High-Performance Computing',
      'Cloud, Edge, and Fog Computing',
      'Operating Systems and Middleware',
      'Embedded and Real-Time Systems',
      'Green and Energy-Efficient Computing',
      'Quantum Computing and Simulators',
      'Compiler Design and Optimization',
      'System and Software Security',
      'Digital Signal Processing (DSP)',
      'Image and Video Processing',
      'Computer Vision and Pattern Recognition',
    ],
  },
  {
    title: 'Artificial Intelligence and Machine Learning',
    topics: [
      'Machine Learning Algorithms and Theory',
      'Deep Learning and Neural Networks',
      'Natural Language Processing',
      'Computer Vision and Pattern Recognition',
      'Reinforcement and Multi-Agent Learning',
      'Generative AI and Foundation Models',
      'Explainable and Trustworthy AI',
      'AI for Cyber Security',
      'Adversarial Machine Learning and AI Security',
    ],
  },
  {
    title: 'Data Science and Analytics',
    topics: [
      'Big Data Analytics and Platforms',
      'Data Mining and Knowledge Discovery',
      'Statistical Modeling and Predictive Analytics',
      'Time-Series and Streaming Analytics',
      'Data Visualization and Visual Analytics',
      'Business Intelligence and Decision Support',
      'Graph Analytics and Network Science',
      'Data Engineering and Data Pipelines',
      'Data Privacy and Secure Analytics',
      'Privacy-Preserving Data Mining',
    ],
  },
  {
    title: 'Communication and Networking',
    topics: [
      'Wireless and Mobile Communication (5G/6G)',
      'Internet of Things (IoT) and Sensor Networks',
      'Computer Networks and Protocol Development',
      'Software-Defined Networking (SDN) and NFV',
      'Network Performance, QoS, and Traffic Engineering',
      'Vehicular, Ad Hoc, and Mesh Networks',
      'Network and Communication Security',
    ],
  },
  {
    title: 'Robotics and Automation',
    topics: [
      'Robotics Systems and Architectures',
      'Control Systems and Automation',
      'Autonomous Robots and Vehicles',
      'Industrial Robotics and Smart Manufacturing',
      'Swarm and Multi-Robot Systems',
      'Robot Perception, Localization, and SLAM',
      'Cyber-Physical Systems Security',
      'Secure and Safe Autonomous Systems',
    ],
  },
];

function App() {
  const [route, setRoute] = useState(() => getHashRoute());
  const [selectedSectionId, setSelectedSectionId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const navbarRef = useRef(null);

  const currentPage = pageRoutes.has(route) ? route : 'home';

  useEffect(() => {
    const onHashChange = () => setRoute(getHashRoute());
    const onScroll = () => {
      setNavScrolled(window.scrollY > 10);
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('scroll', onScroll);
    onScroll();

    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);

    if (currentPage !== 'home') {
      setSelectedSectionId('');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const targetSection = route && route !== 'home' ? route : selectedSectionId;
    if (!targetSection) {
      return;
    }

    const timer = window.setTimeout(() => {
      scrollToSection(targetSection, navbarRef.current);
    }, 80);

    return () => window.clearTimeout(timer);
  }, [currentPage, route, selectedSectionId]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('vis');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.07 }
    );

    const elements = document.querySelectorAll('.reveal, .g-item');
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [currentPage]);

  useEffect(() => {
    if (currentPage !== 'home' || !selectedSectionId) {
      return undefined;
    }

    const section = document.getElementById(selectedSectionId);
    if (!section) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRoute(selectedSectionId);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [currentPage, selectedSectionId]);

  const activeNav = currentPage === 'home' ? (selectedSectionId || (route && route !== 'home' ? route : '')) : currentPage;

  function goPage(page) {
    setSelectedSectionId('');
    window.location.hash = page ? `#/${page}` : '#/';
  }

  function goSection(id) {
    setSelectedSectionId(id);

    if (currentPage !== 'home') {
      window.location.hash = '#/';
      return;
    }

    setRoute(id);
    scrollToSection(id, navbarRef.current);
  }

  return (
    <>
      <Navbar
        activeNav={activeNav}
        mobileOpen={mobileOpen}
        navScrolled={navScrolled}
        logo={logo}
        navbarRef={navbarRef}
        onGoPage={goPage}
        onGoSection={goSection}
        onToggleMobile={() => setMobileOpen((open) => !open)}
      />
      <main id="app">
        {currentPage === 'home' && <HomePage onGoPage={goPage} onImageClick={(img) => setSelectedImage(img)} />}
        {currentPage === 'committee' && <CommitteePage />}
        {currentPage === 'author-guidelines' && <AuthorsPage />}
        {currentPage === 'program' && <ProgramPage />}
        {currentPage === 'venue' && <VenuePage />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      {selectedImage && (
        <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedImage(null)} aria-label="Close modal">×</button>
            <img src={selectedImage.src} alt={selectedImage.alt} />
            <div className="modal-caption">{selectedImage.alt}</div>
          </div>
        </div>
      )}

      <SiteFooter onGoPage={goPage} onGoSection={goSection} />
      <button
        id="scroll-top-btn"
        aria-label="Scroll to top"
        className={showScrollTop ? 'show' : ''}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V7"></path>
          <path d="M6.5 12.5 12 7l5.5 5.5"></path>
        </svg>
      </button>
    </>
  );
}

function Navbar({ activeNav, logo, mobileOpen, navScrolled, navbarRef, onGoPage, onGoSection, onToggleMobile }) {
  return (
    <>
      <nav id="navbar" className={navScrolled ? 'scrolled' : ''} ref={navbarRef}>
        <div className="nav-inner">
          <div className="nav-brand" onClick={() => onGoSection('home')} role="button" tabIndex={0}>
            <div className="nav-logo-wrap"><img src={logo} alt="PRMITR" /></div>
            <div>
              <span className="nav-brand-name">ICARIES 2026</span>
              <span className="nav-brand-sub">PRMITR Badnera</span>
            </div>
          </div>
          <ul className="nav-links">
            <li><NavLink activeNav={activeNav} navKey="home" onClick={() => onGoSection('home')}>Home</NavLink></li>
            <li className="nav-dropdown">
              <NavLink activeNav={activeNav} navKey="about-conference" onClick={() => onGoSection('about-conference')}>About</NavLink>
              <ul className="dropdown-menu">
                <li><NavLink activeNav={activeNav} navKey="about-conference" onClick={() => onGoSection('about-conference')}>About Conference</NavLink></li>
                <li><NavLink activeNav={activeNav} navKey="about-institute" onClick={() => onGoSection('about-institute')}>About Institute</NavLink></li>
                <li><NavLink activeNav={activeNav} navKey="about-city" onClick={() => onGoSection('about-city')}>About City</NavLink></li>
              </ul>
            </li>
            <li><NavLink activeNav={activeNav} navKey="committee" onClick={() => onGoPage('committee')}>Committee</NavLink></li>
            <li><NavLink activeNav={activeNav} navKey="author-guidelines" onClick={() => onGoPage('author-guidelines')}>For Authors</NavLink></li>
            <li><NavLink activeNav={activeNav} navKey="program" onClick={() => onGoPage('program')}>Program</NavLink></li>
            <li ><NavLink activeNav={activeNav} navKey="venue" onClick={() => onGoPage('venue')}>Venue</NavLink></li>
            <li><NavLink activeNav={activeNav} navKey="contact" onClick={() => onGoPage('contact')}>Contact</NavLink></li>
          </ul>
          <button className={`hamburger ${mobileOpen ? 'open' : ''}`} onClick={onToggleMobile} aria-controls="mobile-nav" aria-expanded={mobileOpen} aria-label="Toggle navigation">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
      <div id="mobile-nav" className={mobileOpen ? 'open' : ''}>
        <ul>
          <li><NavLink activeNav={activeNav} navKey="home" onClick={() => onGoSection('home')}>Home</NavLink></li>
          <li className="mobile-nav-group">
            <span className="mobile-nav-label">About</span>
            <ul className="mobile-submenu">
              <li><NavLink activeNav={activeNav} navKey="about-conference" onClick={() => onGoSection('about-conference')}>About Conference</NavLink></li>
              <li><NavLink activeNav={activeNav} navKey="about-institute" onClick={() => onGoSection('about-institute')}>About Institute</NavLink></li>
              <li><NavLink activeNav={activeNav} navKey="about-city" onClick={() => onGoSection('about-city')}>About City</NavLink></li>
            </ul>
          </li>
          <li><NavLink activeNav={activeNav} navKey="committee" onClick={() => onGoPage('committee')}>Committee</NavLink></li>
          <li><NavLink activeNav={activeNav} navKey="author-guidelines" onClick={() => onGoPage('author-guidelines')}>For Authors</NavLink></li>
          <li><NavLink activeNav={activeNav} navKey="program" onClick={() => onGoPage('program')}>Program</NavLink></li>
          <li><NavLink activeNav={activeNav} navKey="venue" onClick={() => onGoPage('venue')}>Venue</NavLink></li>
          <li><NavLink activeNav={activeNav} navKey="contact" onClick={() => onGoPage('contact')}>Contact</NavLink></li>
        </ul>
      </div>
    </>
  );
}

function NavLink({ activeNav, children, navKey, onClick }) {
  return (
    <a
      href="/"
      data-nav={navKey}
      className={activeNav === navKey ? 'active' : ''}
      onClick={(event) => {
        event.preventDefault();
        onClick();
      }}
    >
      {children}
    </a>
  );
}

function HomePage({ onGoPage, onImageClick }) {
  const cityPlaces = [
    { src: ambadevi, alt: "Ambadevi Temple", desc: "A historic Hindu temple dedicated to Goddess Amba.", mapQuery: 'Ambadevi Temple, Amravati, Maharashtra' },
    { src: chikhaldara, alt: "Chikhaldara Hill Station", desc: "Scenic hill station renowned as the only hill station in the Vidarbha region.", mapQuery: 'Chikhaldara Hill Station, Chikhaldara, Maharashtra' },
    { src: melghat, alt: "Melghat Tiger Reserve", desc: "Among the first nine tiger reserves of India to be notified in 1973 under Project Tiger.", mapQuery: 'Melghat Tiger Reserve, Amravati, Maharashtra' },
    { src: upperwardha, alt: "Upper Wardha Dam", desc: "known as Nal Damayanti Sagar, is a major earthfill gravity dam on the Wardha River ", mapQuery: 'Upper Wardha Dam, Amravati, Maharashtra' },
    { src: shegao, alt: "Shri Gajanan Maharaj Mandir", desc: "A highly revered pilgrimage site and the Samadhi shrine of the 19th-century saint Shri Gajanan Maharaj.", mapQuery: 'Shri Gajanan Maharaj Mandir, Shegaon, Maharashtra' },
    // { src: dharkhora, alt: "Dharkhora Waterfall", desc: "Dharkhora Waterfall is a scenic, monsoon-fed waterfall", mapQuery: 'Dharkhora Waterfall, Amravati, Maharashtra' },
    { src: semadoh, alt: "Semadoh Elephant Ride", desc: "It offers elephant safari rides, allowing tourists to explore the dense Satpura forest and observe wildlife", mapQuery: 'Semadoh, Melghat, Maharashtra' },
  ];

  function handleOpenMap(event, place) {
    event.stopPropagation();
    window.open(buildGoogleMapUrl(place.mapQuery), '_blank', 'noopener,noreferrer');
  }

  return (
    <>
      <section id="home" className="section home-hero" style={{ paddingTop: '3.5rem', paddingBottom: '3.5rem', textAlign: 'center' }}>
        <div className="hero-inner section-inner">
          <h1 className="hero-title">
            International Conference on Automation<br />and Resilient Innovative Expert System
            <span className="blue">ICARIES 2026</span>
          </h1>
          <p className="hero-sponsored">Hosted by Prof. Ram Meghe Institute of Technology &amp; Research, Badnera</p>
          <div className="hero-meta">
            <div className="hero-meta-item">{icons.cal} Date - coming soon</div>
            <div className="hero-meta-item">{icons.loc} PRMITR&amp;R, Amravati - INDIA</div>
          </div>
          <div className="hero-btns">
            <button className="btn btn-blue" onClick={() => onGoPage('author-guidelines')}>{icons.arr} Call for Papers</button>
            <button className="btn btn-outline-blue">Submit Paper {icons.arr}</button>
          </div>
        </div>
      </section>

      <section id="about-conference" className="section alt">
        <div className="section-inner">
          <div className="welcome-grid">
            <div>
              <span className="sec-eyebrow">About the Conference</span>
              <h2 className="sec-title">Welcome To ICARIES 2026</h2>
              <div className="sec-bar"></div>
              <div className="welcome-text">
                <p>The conference theme “Innovative Technologies for Resilient Systems” focuses on the development of advanced engineering and computing solutions that enhance the reliability, robustness, and adaptability of modern technological infrastructures. As technological systems become increasingly interconnected and complex, ensuring their ability to withstand disruptions, maintain performance, and recover from failures has become a critical research priority. The conference aims to explore innovative approaches in computing and processing, including intelligent algorithms, artificial intelligence, machine learning, and scalable cloud and edge computing architectures. It also addresses advancements in communication, networking, and broadcasting, emphasizing secure, fault-tolerant, and resilient communication frameworks. Additionally, the theme highlights progress in robotics and control systems, particularly in autonomous systems and adaptive control. By bringing together researchers, academicians, and industry professionals, the conference provides a platform to share emerging technologies and interdisciplinary research that contribute to the design of reliable and resilient technological systems for future applications.  </p>
                <p>ICARIES provides a dynamic platform for researchers, academics, industry professionals, and policymakers to exchange ideas, present their latest research findings, and explore innovative solutions in the realms of intelligent computing and sustainable technology. This interdisciplinary conference aims to foster collaboration and knowledge sharing across a range of specialized tracks.</p>
                <p>ICARIES 2026 is organized in hybrid mode, bolstering the global presence of the event. Delegates will be able to decide whether to attend physically or virtually. We look forward to meeting you at Silicon University, Odisha or virtually.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="dates" className="section">
        <div className="section-inner">
          <div style={{ textAlign: 'center' }}>
            <span className="sec-eyebrow">Mark Your Calendar</span>
            <h2 className="sec-title">Important <span className="blue">Dates</span></h2>
            <div className="sec-bar center"></div>
          </div>
          <div className="dates-grid" style={{ marginTop: '2.5rem' }}>
            {datesData.dates.map((date) => (
              <div className="date-card reveal" key={date.label}>
                <div className="date-label">{date.label}</div>
                <div className="date-val">{date.date}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="speakers" className="section alt">
        <div className="section-inner">
          <div style={{ textAlign: 'center' }}>
            <span className="sec-eyebrow">Keynote Speakers</span>
            <h2 className="sec-title">Distinguished <span className="blue">Speakers</span></h2>
            <div className="sec-bar center"></div>
            <p className="sec-sub" style={{ margin: '0 auto' }}>Leading minds in Automation &amp; Intelligent Expert Systems</p>
          </div>
          <div className="speakers-grid">
            {[1, 2, 3].map((speaker) => (
              <div className="spk-card reveal" key={speaker}>
                <div className="spk-photo">{icons.user}</div>
                <div className="spk-info">
                  <span className="spk-badge">Keynote Speaker</span>
                  <div className="spk-name">Coming Soon</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about-institute" className="section alt">
        <div className="section-inner">
          <div className="about-grid">
            <div className="reveal">
              <span className="sec-eyebrow">About the Institute</span>
              <h2 className="sec-title">Prof. Ram Meghe Institute of Technology and Research (PRMITR)</h2>
              <div className="sec-bar"></div>
              <div className="about-text">
                <p>The Vidarbha Youth Welfare Society's Prof. Ram Meghe Institute of Technology &amp; Research, Badnera-Amravati (an Autonomous Institute and formerly well known as College of Engineering Badnera), is a leading technological institute from Vidarbha. Established in the year 1983, the institute has a prestigious standing amongst the topmost Technical Institutes of Maharashtra.</p>
                <p>PRMITR has a legacy of 43 years in terms of research collaboration and student engagement in multiple UG courses like Computer Science and Engineering, Civil Engineering, Information Technology, Electronics and Telecommunication Engineering, Artificial Intelligence and Data Science, Computer Science and Engineering-IOT and Mechanical Engineering.</p>
                <p>The institute is approved by AICTE, New Delhi, accredited by National Assessment and Accreditation Council (NAAC), Bangalore with Grade 'A+' and some of its UG programmes are accredited thrice (03) by the National Board of Accreditation (NBA), New Delhi. The institute is recognized by Directorate of Technical Education (DTE Mumbai), Govt. of Maharashtra and affiliated to Sant Gadge Baba Amravati University, Amravati.</p>
              </div>
            </div>
            <div className="about-img reveal">
              <img src={prmitr} alt="PRMITR Campus" />
            </div>
          </div>
        </div>
      </section>

      <section id="venue" className="section">
        <div className="section-inner">
          <div className="venue-copy">
            <div id="about-city">
              <span className="sec-eyebrow">The Host City</span>
              <h2 className="sec-title">About Amravati City</h2>
              <div className="sec-bar"></div>
              <div className="about-text">
                <p>Amravati, often called the cultural capital of Vidarbha, is a significant city in Maharashtra. It is renowned for its historical temples, particularly the Ambadevi Temple, and serves as an educational hub with several universities and colleges.</p>
                <p>The city holds a rich heritage and is a gateway to Melghat Tiger Reserve, offering both urban amenities and proximity to natural beauty. Amravati is strategically located and well-connected, making it an ideal venue for international intellectual gatherings.</p>
              </div>

              <div className="city-highlights">
                {[
                  { title: "Historical Legacy", text: "Rich in history, known as the 'Indrapuri' with monuments dating back centuries.", img: shegao },
                  { title: "Connectivity", text: "Excellent rail (Badnera Junction) and road links, with Nagpur airport nearby.", img: connectivity },
                  { title: "Pleasant Climate", text: "June - Jully offers a wonderful monsoon chill and lush green landscapes.", img: chikhaldara }
                ].map((h, i) => (
                  <div className="city-highlight-card reveal" key={i}>
                    {h.img ? <img src={h.img} alt={h.title} className="highlight-img" /> : <div className="highlight-icon">{h.icon}</div>}
                    <div className="highlight-info">
                      <h4>{h.title}</h4>
                      <p>{h.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="city-gallery-title">Explore Beautiful <span className="blue">Amravati</span></div>
              <div className="city-gallery">
                {cityPlaces.map((place, idx) => (
                  <div className="city-card reveal" key={idx} onClick={() => onImageClick(place)}>
                    <div className="city-thumb">
                      <img src={place.src} alt={place.alt} />
                      <div className="city-overlay">
                        <span className="expand-icon">+</span>
                      </div>
                    </div>
                    <div className="city-info">
                      <h3>{place.alt}</h3>
                      <p>{place.desc}</p>
                      <div className="city-actions">
                        <button
                          type="button"
                          className="map-btn map-btn-primary"
                          onClick={(event) => handleOpenMap(event, place)}
                        >
                          Map
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const operationalRoleGroups = [
  'Registration Chair',
  'Hall Arrangement',
  'Food Arrangement and Transportation Chair',
  'Session Management',
  'Hospitality Committee',
  'Publicity Chair',
  'Website and CMT Handling Chair',
  'Design and Printing Committee',
  'Inauguration & Stage Arrangement Chair',
  'Press Notes Preparation & Photography Chair',
  'Minutes of Meetings and Documentation',
  'Electrical Backup'
];

function renderOperationalGroup(role, members, showDivider = false) {
  if (!members.length) return null;

  return (
    <>
      <div className="group-label">{role}</div>
      <div className="members-grid">{renderMemberCards(members, true)}</div>
      {showDivider ? <div className="divider"></div> : null}
    </>
  );
}

function CommitteePage() {
  return (
    <>
      <section className="section section-tight">
        <div className="section-inner">
          <div className="section-heading">
            <span className="sec-eyebrow">ICARIES 2026</span>
            <h2 className="sec-title">Organizing Committee</h2>
            <div className="sec-bar"></div>
          </div>
          <div className="members-grid">{renderMemberCards(committeeData.organizing, true)}</div>
        </div>
      </section>

      <section className="section alt section-tight">
        <div className="section-inner">
          <div className="section-heading">
            <span className="sec-eyebrow">ICARIES 2026</span>
            <h2 className="sec-title">Technical and Academics Committee</h2>
            <div className="sec-bar"></div>
          </div>

          <div className="group-label">Technical Committee</div>
          <div className="members-grid">{renderMemberCards(committeeData.technical, true)}</div>

          <div className="divider"></div>

          <div className="group-label">Publication Committee</div>
          <div className="members-grid">{renderMemberCards(committeeData.publication, true)}</div>

          <div className="divider"></div>

          <div className="group-label">Advisory Committee</div>
          <div className="members-grid">{renderMemberCards(committeeData.advisory, true)}</div>

          <div className="divider"></div>

          <div className="group-label">Plagiarism &amp; AI Checking Committee</div>
          <div className="members-grid">{renderMemberCards(committeeData.plagiarism, true)}</div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="section-inner">
          <div className="section-heading">
            <span className="sec-eyebrow">ICARIES 2026</span>
            <h2 className="sec-title">Operations and Logistics Committee</h2>
            <div className="sec-bar"></div>
          </div>
          {operationalRoleGroups.map((role, index) => {
            const members = committeeData.operational.filter((member) => member.role === role);
            return renderOperationalGroup(role, members, index < operationalRoleGroups.length - 1);
          })}
        </div>
      </section>
    </>
  );
}

function renderMemberCards(list, showRole = false) {
  return list.map((member) => (
    <div className="member-card reveal" key={`${member.name}-${member.role || 'member'}`}>
      {showRole ? <span className="member-role">{member.role}</span> : null}
      <div className="member-name">{member.name}</div>
      {member.org ? <div className="member-org">{member.org}</div> : null}
    </div>
  ));
}

function AuthorsPage() {
  return (
    <>
      <div className="subpage-hero">
        <div className="subpage-hero-inner subpage-hero-inner-centered">
          <span className="sec-eyebrow">For Researchers</span>
          <h1 className="sec-title" style={{ fontSize: 'clamp(1.6rem,4vw,2.8rem)' }}>Author Guidelines</h1>
          <div className="sec-bar"></div>
          <p style={{ color: 'rgba(255,255,255,.5)', fontSize: '.9rem', marginTop: '.3rem' }}>Please follow these instructions carefully to ensure your submission is processed correctly.</p>
        </div>
      </div>

      <div className="section">
        <div className="authors-wrap">
          <ul className="g-list">
            {authorsData.guidelines.map((guideline, index) => (
              <li className="g-item" key={guideline}>
                <div className="g-num">{index + 1}</div>
                <div className="g-text">{guideline}</div>
              </li>
            ))}
          </ul>

          <div className="notes-box">
            <div className="notes-title">{icons.info} Important Notes</div>
            <ul className="notes-list">
              {authorsData.notes.map((note) => (
                <li className={note.highlight ? 'hl' : ''} key={note.text}>{note.text}</li>
              ))}
            </ul>
          </div>

          <div style={{ margin: '2.5rem 0' }}>
            <div className="dtable-title">Important Dates</div>
            <table className="dtable">
              <tbody>
                {datesData.dates.map((date) => (
                  <tr key={date.label}>
                    <td>{date.label}</td>
                    <td>{date.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="submit-box">
            <div className="submit-title">Submit Research Paper</div>
            <p className="submit-desc">Authors are invited to submit their original and unpublished research papers in the prescribed format. All submissions will undergo a peer-review process.</p>
            <ul className="submit-list">
              {authorsData.submitPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="submit-btns">
              <button className="btn btn-blue">Submit Paper {icons.arr}</button>
              <button
                type="button"
                className="btn btn-outline-blue"
                onClick={() => window.open('https://www.ieee.org/conferences/publishing/templates', '_blank', 'noopener,noreferrer')}
              >
                Download Template
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ProgramPage() {
  return (
    <>
      <div className="subpage-hero">
        <div className="subpage-hero-inner subpage-hero-inner-centered">
          <span className="sec-eyebrow">Program Tracks</span>
          <h1 className="sec-title" style={{ fontSize: 'clamp(1.6rem,4vw,2.8rem)' }}>Technical Themes & Topics</h1>
          <div className="sec-bar"></div>
          <p className="program-intro" style={{ color: 'rgba(255,255,255,.5)', fontSize: '.95rem' }}>
            The ICARIES 2026 program is organized into specialized technical themes, each guided by industry and academic chairs, with a curated set of topic clusters for submissions and sessions.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="section-inner">
          <div className="program-tracks-grid">
            {programTracks.map((track) => (
              <article key={track.title} className="program-track-card reveal">
                <h3 className="track-title">{track.title}</h3>
                {track.chairs ? <p className="track-chairs">{track.chairs}</p> : null}
                <ul className="track-topics">
                  {track.topics.map((topic) => (
                    <li className="track-topic" key={topic}>{topic}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

function ContactPage() {
  const contactPeople = [
    {
      name: 'Gr bamnote sir',
      email: 'principal@mitra.ac.in',
      mobile: '0721-2681246',
    },
    {
      name: 'Dr. C N Deshmukh',
      email: 'hod_iiot@mitra.ac.in',
      mobile: '0721-2681246',
    },
    {
      name: 'Dr. M a pund',
      email: 'hod_comp@mitra.ac.in',
      mobile: '0721-2681246',
    },
    {
      name: 'Prof. Arpit Chaudhari',
      email: 'auchaudhari@mitra.ac.in',
      mobile: '9021117416',
    },
  ];

  return (
    <>
      <div className="subpage-hero">
        <div className="subpage-hero-inner subpage-hero-inner-centered">
          <span className="sec-eyebrow">Contact Information</span>
          <h1 className="sec-title" style={{ fontSize: 'clamp(1.6rem,4vw,2.8rem)' }}>Conference Contacts</h1>
          <div className="sec-bar"></div>
          <p style={{ color: 'rgba(255,255,255,.5)', fontSize: '.95rem', marginTop: '.4rem' }}>
            Reach out to our organizing team for conference and author support.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="section-inner">
          <div className="contact-grid">
            {contactPeople.map((person) => (
              <article className="contact-card reveal" key={person.name}>
                <div className="contact-card-icon">{icons.user}</div>
                <h3 className="contact-card-title">{person.name}</h3>
                <div className="contact-card-detail"><strong>Email:</strong> {person.email}</div>
                <div className="contact-card-detail"><strong>Mobile:</strong> {person.mobile}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function VenuePage() {
  const locations = [
    {
      id: 'prmitr',
      name: 'Prof. Ram Meghe Institute of Technology and Research',
      address: 'Badnera, Amravati, Maharashtra, India',
      description: 'State-of-the-art campus hosting the ICARIES 2026 conference.',
      lat: 20.8782,
      lng: 77.75355,
      mapQuery: 'Prof. Ram Meghe Institute of Technology and Research, Badnera'
    }
  ];

  return (
    <>
      <div className="subpage-hero">
        <div className="subpage-hero-inner subpage-hero-inner-centered">
          <span className="sec-eyebrow">Visit PRMITR</span>
          <h1 className="sec-title" style={{ fontSize: 'clamp(1.6rem,4vw,2.8rem)' }}>
            Venue Information
          </h1>
          <div className="sec-bar"></div>
          <p style={{ color: 'rgba(255,255,255,.5)', fontSize: '.95rem', marginTop: '.4rem' }}>
            Join us at PRMITR, Badnera, and experience a vibrant venue that inspires learning, collaboration, and innovation.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="section-inner">
          <div className="page-section-header page-section-header-centered">
            <span className="sec-eyebrow">Conference Venue</span>
            <h2 className="sec-title">Location</h2>
            <div className="sec-bar center"></div>
            <p className="venue-section-copy">The conference venue is centered around the PRMITR campus in Badnera, giving visitors direct access to the event location with a cleaner and more focused venue experience.</p>
          </div>
          <div className="locations-grid locations-grid-single">
            {locations.map((location) => (
              <article key={location.id} className="location-card location-card-featured">
                <div className="location-map-mini">
                  <iframe
                    width="100%"
                    height="240"
                    style={{ border: 'none', borderRadius: '12px' }}
                    loading="lazy"
                    allowFullScreen=""
                    src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3741.8${Math.random()}!2d${location.lng}!3d${location.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s${encodeURIComponent(location.mapQuery)}!5e0!3m2!1sen!2sin!4v${Math.random()}`}
                  ></iframe>
                </div>
                <div className="location-card-body">
                  <h3 className="location-card-title">{location.name}</h3>
                  <p className="location-card-address">{location.address}</p>
                  <p className="location-card-desc">{location.description}</p>
                  <a
                    href={buildGoogleMapUrl(location.mapQuery)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-outline-blue"
                    style={{ marginTop: '1rem', display: 'inline-block' }}
                  >
                    {icons.arr} View Full Map
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="section-inner">
          <div className="page-section-header page-section-header-centered">
            <span className="sec-eyebrow">Stay Nearby</span>
            <h2 className="sec-title">Accommodation</h2>
            <div className="sec-bar center"></div>
            <p className="venue-section-copy">Choose from recommended hotels near the conference venue, with convenient booking access.</p>
          </div>
          <div className="hotel-grid">
            <article className="hotel-card">
              <div className="hotel-card-img">
                <img src={primeParkHotel} alt="Prime Park Hotel, Amravati" />
              </div>
              <div className="hotel-card-body">
                <h3 className="hotel-card-title">Prime Park</h3>
                <p className="hotel-card-desc">A premium stay option with spacious rooms, hearty breakfasts, and trusted hotel comforts.</p>
                <a href="https://www.makemytrip.com/hotels/hotel-details/?hotelId=202002181549124515&_uCurrency=INR&cc=IN&checkin=06062026&checkout=06072026&city=CTAMR&country=IN&guid=4b853e5c-f1f7-491a-a391-7dd0e74b5d66&lat=20.8782&lng=77.75355&locusId=CTAMR&locusType=city&mmAreaTag=Badnera%7CARBADN&modifyDates=true&parentHostName=www.makemytrip.com&rank=1&roomStayQualifier=2e0e&rsc=1e2e0e&searchText=Badnera%2C%20Amravati&seoDS=true&seoReq=1777724055024&urlRequired=true&mtkeys=undefined" target="_blank" rel="noreferrer noopener" className="btn btn-outline-blue hotel-btn">Visit</a>
              </div>
            </article>
            <article className="hotel-card">
              <div className="hotel-card-img">
                <img src={landmarkHotel} alt="Landmark Continental Hotel, Amravati" />
              </div>
              <div className="hotel-card-body">
                <h3 className="hotel-card-title">Landmark Continental</h3>
                <p className="hotel-card-desc">Modern rooms and easy access to local dining with comfortable amenities and friendly service.</p>
                <a href="https://www.makemytrip.com/hotels/landmark_continental-details-amravati.html" target="_blank" rel="noreferrer noopener" className="btn btn-outline-blue hotel-btn">Visit</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="page-section-header page-section-header-centered">
            <span className="sec-eyebrow">Travel Planning</span>
            <h2 className="sec-title">Transportation Modes</h2>
            <div className="sec-bar center"></div>
          </div>
          
          <div className="transport-journey">
            <div className="journey-stage">
              <h3 className="stage-title">Stage 1: Reach Nagpur</h3>
              <p className="stage-subtitle">Choose your preferred mode of transport to reach Nagpur</p>
              <div className="transport-grid">
                <article className="transport-card">
                  <div className="transport-icon"><i className="fa-solid fa-plane"></i></div>
                  <h4 className="transport-name">Aeroplane</h4>
                  <p className="transport-detail"><strong>Dr. Ambedkar International Airport</strong></p>
                  <p className="transport-desc">International airport with flights from major Indian and international cities. Located ~80 km from city center. </p>
                </article>
                <article className="transport-card">
                  <div className="transport-icon"><i className="fa-solid fa-train-subway"></i></div>
                  <h4 className="transport-name">Train</h4>
                  <p className="transport-detail"><strong>Nagpur Central Station</strong></p>
                  <p className="transport-desc">Well-connected railway hub. Regular trains from Delhi, Mumbai, Kolkata, and other major cities.</p>
                </article>
              </div>
            </div>

            <div className="journey-divider">
              <div className="divider-line"></div>
              <div className="divider-text">↓ From Nagpur to Amravati ↓</div>
              <div className="divider-line"></div>
            </div>

            <div className="journey-stage">
              <h3 className="stage-title">Stage 2: Nagpur to Amravati</h3>
              <p className="stage-subtitle">Distance: ~150 km | Estimated travel time: ~ 3 hours</p>
              <div className="transport-grid">
                <article className="transport-card">
                  <div className="transport-icon"><i className="fa-solid fa-car"></i></div>
                  <h4 className="transport-name">Cab</h4>
                  <p className="transport-detail"><strong>Most Convenient</strong></p>
                  <p className="transport-desc">Private cab or taxi services available. Door-to-door convenience. Recommended for comfort and flexible timing.</p>
                </article>
                <article className="transport-card">
                  <div className="transport-icon"><i className="fa-solid fa-bus"></i></div>
                  <h4 className="transport-name">Bus</h4>
                  <p className="transport-detail"><strong>Budget Friendly</strong></p>
                  <p className="transport-desc">Regular bus services from Nagpur to Amravati. AC and non-AC options available. Frequent departures throughout the day.</p>
                </article>
                <article className="transport-card">
                  <div className="transport-icon"><i className="fa-solid fa-train-subway"></i></div>
                  <h4 className="transport-name">Train</h4>
                  <p className="transport-detail"><strong>Reliable & Comfortable</strong></p>
                  <p className="transport-desc">Regional trains available from Nagpur Junction to Badnera Junction (10 km from Amravati). Check schedules in advance.</p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


function SiteFooter({ onGoPage, onGoSection }) {
  return (
    <footer id="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-logo-wrap">
              <img src={logo} alt="ICARIES 2026" className="footer-logo-img" />
              <div>
                <span className="footer-brand-name">ICARIES 2026</span>
                <span className="footer-brand-tag">PRMITR, Badnera</span>
              </div>
            </div>
            <p className="footer-desc">
              ICARIES 2026 focuses on innovative and resilient technologies in intelligent computing, communication, and automation.
              The conference brings together researchers, academicians, and industry experts to share ideas and advancements in sustainable and reliable technological systems.
              It will be conducted in hybrid mode at Silicon University and virtually.
            </p>
          </div>

          <div className="footer-col">
            <h4>Conference</h4>
            <ul>
              <li><a href="/" onClick={(e) => { e.preventDefault(); onGoSection('about-conference'); }}>About Conference</a></li>
              <li><a href="/" onClick={(e) => { e.preventDefault(); onGoSection('speakers'); }}>Keynote Speakers</a></li>
              <li><a href="/" onClick={(e) => { e.preventDefault(); onGoSection('dates'); }}>Important Dates</a></li>
              <li><a href="/" onClick={(e) => { e.preventDefault(); onGoPage('committee'); }}>Committees</a></li>
              <li><a href="/" onClick={(e) => { e.preventDefault(); onGoSection('venue'); }}>Venue & Travel</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>For Authors</h4>
            <ul>
              <li><a href="/" onClick={(e) => { e.preventDefault(); onGoPage('author-guidelines'); }}>Call for Papers</a></li>
              <li><a href="/" onClick={(e) => { e.preventDefault(); onGoPage('author-guidelines'); }}>Submission Guidelines</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <div className="footer-c-item">
              {icons.loc}
              <span>Prof. Ram Meghe Institute of Technology and Research, Badnera-Amravati, MH, India</span>
            </div>
            <div className="footer-c-item">
              {icons.mail}
              <span>principal@mitra.ac.in</span>
            </div>
            <div className="footer-c-item">
              <svg style={{ width: '14px', height: '14px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.81 12.81 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
              <span>0721-2681246</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <div>
              <span>© 2026 ICARIES. Hosted with excellence by PRMITR-Badnera.</span>
              <div style={{ fontSize: '0.75rem', marginTop: '0.3rem', opacity: '0.6' }}>Developed by Amruta Topale</div>
            </div>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function scrollToSection(id, navbar) {
  const element = document.getElementById(id);
  if (!element) {
    return;
  }

  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const navOffset = (navbar?.offsetHeight || 0) + 16;
  const top = element.getBoundingClientRect().top + window.scrollY - navOffset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}

export default App;
