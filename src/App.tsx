import { useMemo, useState, type CSSProperties } from 'react'

const officialDistrict = 'https://allurisitharamaraju.ap.gov.in'

const services = [
  { title: 'AP MeeSeva', category: 'Certificates & applications', description: 'Apply for available Andhra Pradesh certificates and services, register, and check submitted applications.', source: 'Government of Andhra Pradesh', url: 'https://onlineap.meeseva.gov.in/CitizenPortal/UserInterface/Citizen/Home.aspx', keywords: 'income caste residence birth death family certificate application status' },
  { title: 'District citizen services', category: 'District services', description: 'See the district administration’s citizen service information and current service links.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/citizen-services/`, keywords: 'local district certificate grievance' },
  { title: 'District officers and offices', category: 'District services', description: 'Find district officers, departments and contact information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/district-officers/`, keywords: 'collector office tahsildar mandal officer contact' },
  { title: 'District helplines', category: 'District services', description: 'View published district helpline numbers, including citizen, child and women support.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/helpline/`, keywords: 'phone call emergency women child 1902 1098 181' },
  { title: 'District notices and recruitment', category: 'District services', description: 'Check district recruitment notices, tenders and announcements.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/tenders-recruitments/`, keywords: 'jobs hiring tenders government vacancies' },
  { title: 'Register an Andhra Pradesh grievance', category: 'Complaints & help', description: 'Submit or follow up on a public grievance through the state PGRS portal.', source: 'Government of Andhra Pradesh', url: 'https://meekosam.ap.gov.in/', keywords: 'complaint grievance spandana meekosam status' },
  { title: 'AP citizen call center - 1902', category: 'Complaints & help', description: 'Call the Andhra Pradesh citizen call center. The district helpline page lists 1902.', source: 'Andhra Pradesh helpline', url: 'tel:1902', keywords: 'phone helpline complaint help' },
  { title: 'Land records - MeeBhoomi', category: 'Land & revenue', description: 'Open Andhra Pradesh’s land records portal for citizen land record services.', source: 'Government of Andhra Pradesh, Revenue Department', url: 'https://meebhoomi.ap.gov.in/', keywords: 'adangal ror 1b survey land record revenue' },
  { title: 'Ration card services - EPDS', category: 'Food & ration', description: 'Open the Andhra Pradesh ration card management system.', source: 'Government of Andhra Pradesh, Civil Supplies', url: 'https://epds2.ap.gov.in/', keywords: 'rice card ration food public distribution' },
  { title: 'Fair price shop services - AePDS', category: 'Food & ration', description: 'View Andhra Pradesh Aadhaar-enabled Public Distribution System services and fair price shop information.', source: 'Government of Andhra Pradesh, Civil Supplies', url: 'https://epos.ap.gov.in/', keywords: 'ration rice shop food distribution AePDS' },
  { title: 'District Civil Supplies Department', category: 'Food & ration', description: 'Find district Civil Supplies information and department contacts.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/civil-supplies/`, keywords: 'ration food fair price shop' },
  { title: 'NTR Bharosa pensions', category: 'Welfare & pensions', description: 'View Andhra Pradesh social security pension information.', source: 'Government of Andhra Pradesh', url: 'https://sspensions.ap.gov.in/SSP/', keywords: 'old age widow disability pension welfare' },
  { title: 'Find government schemes - myScheme', category: 'Welfare & pensions', description: 'Search central and state schemes and review eligibility and application guidance.', source: 'Government of India', url: 'https://www.myscheme.gov.in/', keywords: 'benefit subsidy eligibility welfare support' },
  { title: 'Tribal Welfare Department', category: 'Welfare & pensions', description: 'View district Tribal Welfare Department information and notices.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/tribal-welfare-department/`, keywords: 'tribal adivasi welfare ashram' },
  { title: 'Find jobs - National Career Service', category: 'Jobs & education', description: 'Search jobs, register as a job seeker, and find career guidance through the national employment service.', source: 'Government of India, Ministry of Labour & Employment', url: 'https://www.ncs.gov.in/', keywords: 'employment vacancy career job fair' },
  { title: 'District Employment Exchange', category: 'Jobs & education', description: 'View Alluri district employment exchange information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/district-employment-exchange/`, keywords: 'employment registration work jobs' },
  { title: 'District recruitment notices', category: 'Jobs & education', description: 'See recruitment notifications published by the district administration.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/tenders-recruitments/`, keywords: 'government jobs recruitment notification' },
  { title: 'National Scholarship Portal', category: 'Jobs & education', description: 'Find and apply for scholarships listed on the Government of India portal.', source: 'Government of India', url: 'https://scholarships.gov.in/', keywords: 'student education scholarship' },
  { title: 'Andhra Pradesh JnanaBhumi scholarships', category: 'Jobs & education', description: 'Open the Andhra Pradesh student scholarship and education support portal.', source: 'Government of Andhra Pradesh', url: 'https://jnanabhumi.ap.gov.in/', keywords: 'student education scholarship fee reimbursement' },
  { title: 'District School Education Department', category: 'Jobs & education', description: 'View district education information and student support notices.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/department-of-school-education/`, keywords: 'school student education examination' },
  { title: 'District Agriculture Department', category: 'Farming', description: 'Find district agriculture extension information, farmer support and scheme notices.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/agriculture/`, keywords: 'farmer crops seeds soil fertilizer insurance' },
  { title: 'Farmer services - Farmers Portal', category: 'Farming', description: 'Browse national farmer information and services.', source: 'Government of India', url: 'https://farmer.gov.in/', keywords: 'agriculture farming crops' },
  { title: 'District Horticulture Department', category: 'Farming', description: 'View district horticulture department information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/horticulture/`, keywords: 'horticulture crops gardening' },
  { title: 'District Fisheries Department', category: 'Farming', description: 'Find district fisheries department information and notices.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/asr-district-fisheries/`, keywords: 'fisheries fish aquaculture' },
  { title: 'District Health Department', category: 'Health & safety', description: 'View district health department information and public health notices.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/health/`, keywords: 'health hospital medical' },
  { title: 'Dr. NTR Vaidya Seva', category: 'Health & safety', description: 'Read Andhra Pradesh government health coverage information and beneficiary guidance.', source: 'Government of Andhra Pradesh, Health Department', url: 'https://hmfw.ap.gov.in/ntr-aarogyaseva-org.aspx', keywords: 'health insurance hospital treatment aarogyasri' },
  { title: 'Telemedicine - eSanjeevani', category: 'Health & safety', description: 'Open the Government of India telemedicine service.', source: 'Government of India, Ministry of Health', url: 'https://esanjeevani.mohfw.gov.in/', keywords: 'doctor online consultation health telemedicine' },
  { title: 'Emergency services - 112', category: 'Health & safety', description: 'Call 112 for emergency assistance.', source: 'Emergency helpline', url: 'tel:112', keywords: 'police fire ambulance emergency' },
  { title: 'Child helpline - 1098', category: 'Health & safety', description: 'Call 1098 for child helpline support.', source: 'District helpline', url: 'tel:1098', keywords: 'children safety emergency' },
  { title: 'Women helpline - 181', category: 'Health & safety', description: 'Call 181 for women’s helpline support.', source: 'District helpline', url: 'tel:181', keywords: 'women safety emergency' },
  { title: 'Aadhaar - UIDAI', category: 'Identity & documents', description: 'Use UIDAI’s official Aadhaar services and information.', source: 'Government of India, UIDAI', url: 'https://uidai.gov.in/', keywords: 'identity aadhaar update' },
  { title: 'Digital documents - DigiLocker', category: 'Identity & documents', description: 'Access and share documents issued through DigiLocker.', source: 'Government of India, MeitY', url: 'https://www.digilocker.gov.in/', keywords: 'certificate records digital document wallet' },
  { title: 'Voter services - Election Commission', category: 'Identity & documents', description: 'Register, update voter details, check applications and find electoral information.', source: 'Election Commission of India', url: 'https://voters.eci.gov.in/', keywords: 'voter id election polling card electoral' },
  { title: 'Driving licence and vehicle services', category: 'Travel & transport', description: 'Open the Ministry of Road Transport and Highways mParivahan services portal.', source: 'Government of India, MoRTH', url: 'https://mparivahan.parivahan.gov.in/', keywords: 'driving licence vehicle registration transport' },
  { title: 'Passport Seva', category: 'Travel & transport', description: 'Apply for or manage passport services through the official portal.', source: 'Government of India, Ministry of External Affairs', url: 'https://www.passportindia.gov.in/', keywords: 'passport travel' },
  { title: 'Government services - UMANG', category: 'More government services', description: 'Search government services available through the UMANG platform.', source: 'Government of India, MeitY', url: 'https://web.umang.gov.in/', keywords: 'one app services state central' },
  { title: 'Government service directory', category: 'More government services', description: 'Browse services and official government websites through the National Portal of India.', source: 'Government of India', url: 'https://services.india.gov.in/', keywords: 'directory portal departments' },
  { title: 'Free legal aid - NALSA', category: 'Complaints & help', description: 'Find legal aid services and information from the National Legal Services Authority.', source: 'Government of India, Department of Justice', url: 'https://nalsa.gov.in/', keywords: 'law legal aid lawyer assistance' },
  { title: 'Consumer complaints', category: 'Complaints & help', description: 'Register or track a consumer grievance through the National Consumer Helpline.', source: 'Government of India, Department of Consumer Affairs', url: 'https://consumerhelpline.gov.in/', keywords: 'consumer complaint product service refund' },
  { title: 'District Mineral Foundation Trust', category: 'District departments', description: 'View district DMFT projects, reports and public information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/district-mineral-foundation-trust/`, keywords: 'mineral foundation trust projects' },
  { title: 'Sainik Welfare Department', category: 'District departments', description: 'Find district information for ex-servicemen and their families.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/sainik-welfare/`, keywords: 'army veteran ex servicemen welfare' },
  { title: 'Agricultural Marketing Department', category: 'Farming', description: 'View the district agricultural marketing department information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/agricultural-marketing-department/`, keywords: 'farmer market prices crops' },
  { title: 'Commercial Taxes Department', category: 'District departments', description: 'View the district Commercial Taxes Department information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/commercial-taxes-department/`, keywords: 'tax business commercial' },
  { title: 'Pollution Control Board', category: 'District departments', description: 'View district pollution control information and department contacts.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/pollution-control-board/`, keywords: 'environment pollution complaint' },
  { title: 'Panchayat Raj Engineering Department', category: 'District departments', description: 'View district rural infrastructure and Panchayat Raj engineering information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/panchayat-raj-piu-engineering-department/`, keywords: 'roads water village engineering panchayat' },
  { title: 'District Rural Development Agency (DRDA)', category: 'Welfare & pensions', description: 'View district rural development programmes and information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/drda/`, keywords: 'rural development livelihood' },
  { title: 'Watershed Development Agency (DWMA)', category: 'Farming', description: 'View district watershed management and rural development information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/dwma/`, keywords: 'watershed water soil rural development' },
  { title: 'Coffee Board', category: 'Farming', description: 'View district coffee growing and Coffee Board information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/coffee-board/`, keywords: 'coffee growers crops' },
  { title: 'District Transport Department', category: 'Travel & transport', description: 'View district transport department information and contacts.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/transport-department/`, keywords: 'vehicle licence transport office' },
  { title: 'Village and Ward Secretariats (SGSW)', category: 'Certificates & applications', description: 'View the district secretariat department information and local service delivery details.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/sgsw-department/`, keywords: 'village ward secretariat local services' },
  { title: 'Rural Water Supply and Sanitation', category: 'District departments', description: 'Find district rural water supply and sanitation department information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/rural-water-supply-and-sanitation-department/`, keywords: 'drinking water sanitation village' },
  { title: 'Registration and Stamps Department', category: 'Certificates & applications', description: 'View district registration and stamps department information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/registration-and-stamps-department/`, keywords: 'property registration stamps document' },
  { title: 'Panchayat Raj Institutions', category: 'District departments', description: 'View information about Panchayat Raj Institutions in the district.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/pri-department/`, keywords: 'gram panchayat local government village' },
  { title: 'Banking Sector directory', category: 'District departments', description: 'View the district banking sector information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/banking-sector/`, keywords: 'bank banking finance' },
  { title: 'Industries Department', category: 'District departments', description: 'View district industries and business development information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/industries-department/`, keywords: 'industry business enterprise' },
  { title: 'Food Safety and Standards', category: 'Health & safety', description: 'View district food safety department information and contacts.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/food-safety-standards-department/`, keywords: 'food safety quality complaint' },
  { title: 'Fire Services Department', category: 'Health & safety', description: 'View district fire services information. Call 112 in an emergency.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/fire-services-department/`, keywords: 'fire rescue emergency' },
  { title: 'Prohibition and Excise Departments', category: 'District departments', description: 'View district prohibition and excise department information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/prohibition-and-excise-departments/`, keywords: 'excise liquor' },
  { title: 'Endowments Department', category: 'District departments', description: 'View district Endowments Department information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/endowments-department/`, keywords: 'temples endowments' },
  { title: 'Mines and Geology Department', category: 'District departments', description: 'View district mines and geology department information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/district-mines-and-geology/`, keywords: 'mines geology minerals' },
  { title: 'District disaster management', category: 'Health & safety', description: 'Find district disaster management information and preparedness resources.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/disaster-management/`, keywords: 'disaster flood weather safety emergency' },
  { title: 'District public representatives', category: 'District services', description: 'Find published district public representative information.', source: 'Alluri Sitarama Raju District', url: `${officialDistrict}/public-representatives/`, keywords: 'MP MLA elected representative contact' },
]

const phases = [
  { id: 'phase-planning', name: 'Planning & Preparation', weeks: '1-2', summary: 'Set the mission scope with residents, local bodies and district teams, then agree how delivery will be measured.', deliverables: ['Stakeholder and service discovery', 'Delivery governance and owners', 'Baseline, risks and success measures'] },
  { id: 'phase-infrastructure', name: 'Core Infrastructure', weeks: '3-4', summary: 'Establish the secure, reliable platform foundation that connects district services and supports future growth.', deliverables: ['Cloud environments and deployment pipeline', 'Core data model and service integrations', 'Security, backup and monitoring controls'] },
  { id: 'phase-users', name: 'User Management', weeks: '5-6', summary: 'Give residents and officials clear, secure accounts with the right access for their role and location.', deliverables: ['Citizen registration and profile', 'Role-based access for officials', 'Consent, verification and account recovery'] },
  { id: 'phase-services', name: 'Citizen Services', weeks: '7-12', summary: 'Bring the most requested public services into one accessible place, with clear guidance and status updates.', deliverables: ['Service and scheme directory', 'Online applications and document upload', 'Grievance submission and tracking'] },
  { id: 'phase-governance', name: 'Governance & Benefits', weeks: '13-16', summary: 'Help residents discover eligible support and let teams follow cases through transparent workflows.', deliverables: ['Benefits and scheme eligibility guidance', 'Case routing and status history', 'District service performance views'] },
  { id: 'phase-administration', name: 'Administration & Officials', weeks: '17-20', summary: 'Equip administrators with the tools and training to keep information current and resolve requests efficiently.', deliverables: ['Official work queues and dashboards', 'Content and service administration', 'Staff onboarding and audit history'] },
  { id: 'phase-jobs', name: 'Jobs & Opportunities', weeks: '21-24', summary: 'Connect local job seekers to verified vacancies, skills support and opportunities across the region.', deliverables: ['Job seeker skills profiles', 'Verified employer and vacancy listings', 'Application and opportunity notifications'] },
  { id: 'phase-support', name: 'Relevance & Support', weeks: '25-28', summary: 'Make the platform easier to use across languages, devices and levels of digital confidence.', deliverables: ['Local language and accessible content', 'Help desk and assisted service channels', 'Resident feedback and service improvements'] },
  { id: 'phase-launch', name: 'AI & Launch', weeks: '29-36', summary: 'Prepare a responsible launch, with helpful guided discovery, operational checks and ongoing measurement.', deliverables: ['Guided service search and knowledge answers', 'Privacy, security and readiness review', 'Pilot rollout, training and launch support'] },
]

const palette = ['#4d78d8', '#29a0bd', '#a5a7ef', '#6e7adf', '#5fc4c9', '#d77d45', '#6d8fd3', '#6fa2c9', '#b28ad9']
const serviceCategories = ['All services', ...new Set(services.map((service) => service.category))]

function ServicesDirectory() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All services')
  const matchingServices = useMemo(() => {
    const search = query.trim().toLocaleLowerCase()
    return services.filter((service) => {
      const matchesCategory = category === 'All services' || service.category === category
      const matchesQuery = !search || `${service.title} ${service.category} ${service.description} ${service.keywords}`.toLocaleLowerCase().includes(search)
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-heading service-heading">
          <div>
            <p className="kicker">District, Andhra Pradesh and India</p>
            <h2>Find a government service</h2>
            <p className="service-intro">Search common citizen services and official department portals. Applications and payments are handled by the linked government website.</p>
          </div>
          <span className="service-count">{services.length} links</span>
        </div>

        <label className="service-search-label" htmlFor="service-search">Search by service, department or keyword</label>
        <input
          id="service-search"
          className="service-search"
          type="search"
          placeholder="Try land records, pension, ration, jobs..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <div className="service-filters" aria-label="Filter services by category">
          {serviceCategories.map((item) => (
            <button className={category === item ? 'service-filter active' : 'service-filter'} type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>

        <p className="service-results" aria-live="polite">Showing {matchingServices.length} of {services.length} services</p>
        {matchingServices.length ? (
          <div className="services-grid">
            {matchingServices.map((service) => (
              <article className="service-card" key={service.title}>
                <p className="service-category">{service.category}</p>
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <p className="service-source">{service.source}</p>
                <a className="service-open" href={service.url} target={service.url.startsWith('https:') ? '_blank' : undefined} rel={service.url.startsWith('https:') ? 'noopener noreferrer' : undefined}>
                  {service.url.startsWith('tel:') ? 'Call now' : 'Open official service'} <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="service-empty"><h3>No matching services</h3><p>Try another word or choose “All services”.</p></div>
        )}

        <p className="directory-disclaimer">Alluri ONE is an independent service directory, not a government portal. We do not collect applications, payments, Aadhaar numbers or documents. Check the destination address before sharing information.</p>
      </div>
    </section>
  )
}

function Roadmap() {
  return (
    <div className="roadmap" id="roadmapList">
      {phases.map((phase, index) => (
        <a className="phase" key={phase.id} href={`#${phase.id}`} style={{ '--phase': palette[index] } as CSSProperties}>
          <div className="phase-index">{index === 8 ? 'AI' : String(index + 1).padStart(2, '0')}</div>
          <h3>{phase.name}</h3>
          <div className="phase-weeks">Weeks {phase.weeks}</div>
          <span className="phase-link-label">View phase</span>
        </a>
      ))}
    </div>
  )
}

function PhaseDetails() {
  return (
    <div className="phase-details" aria-label="Illustrative roadmap phase details">
      {phases.map((phase, index) => (
        <article className="phase-detail" id={phase.id} key={phase.id} style={{ '--phase': palette[index] } as CSSProperties}>
          <div className="phase-detail-meta">
            <span className="phase-detail-number">Phase {String(index + 1).padStart(2, '0')}</span>
            <span className="phase-detail-weeks">Weeks {phase.weeks}</span>
          </div>
          <div className="phase-detail-content">
            <h3>{phase.name}</h3>
            <p>{phase.summary}</p>
            <h4>Example deliverables</h4>
            <ul>{phase.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="phase-back-link" href="#roadmapList">Back to all phases <span aria-hidden="true">↑</span></a>
          </div>
        </article>
      ))}
    </div>
  )
}

export default function App() {
  return (
    <>
      <header className="mission-header">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Alluri ONE home">
            <span className="brand-mark">A1</span>
            <span><b>ALLURI ONE</b><small>Citizen service directory</small></span>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#roadmap">Project roadmap</a>
            <a href="#help">Emergency help</a>
          </div>
          <a className="nav-cta" href="#services">Find a service</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero home-hero">
          <div className="hero-content container">
            <div className="hero-copy">
              <p className="eyebrow">A simpler path to public services</p>
              <h1>ALLURI ONE</h1>
              <p className="hero-tagline">District services, in one place.</p>
              <p className="hero-subtitle">Find official services for Alluri Sitarama Raju District, Andhra Pradesh and India.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#services">Browse services <span>→</span></a>
                <a className="button button-glass" href="#help">Emergency help</a>
              </div>
            </div>
            <aside className="district-card">
              <div className="district-card__top"><span className="live-dot"></span><span>Official destinations</span></div>
              <h2>Use trusted government portals</h2>
              <p>Applications and payments happen on the linked official websites.</p>
              <a className="district-link" href="https://allurisitharamaraju.ap.gov.in/" target="_blank" rel="noopener noreferrer">Visit district government website ↗</a>
            </aside>
          </div>
        </section>

        <ServicesDirectory />

        <section className="roadmap-section" id="roadmap">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="kicker">Illustrative proposal - needs district review</p>
                <h2>Building the future, one phase at a time</h2>
                <p className="roadmap-disclaimer">This 36-week outline is a planning example, not an approved government schedule.</p>
              </div>
              <div className="phase-count"><strong>9</strong><span>example<br />phases</span></div>
            </div>
            <Roadmap />
            <PhaseDetails />
          </div>
        </section>

        <section className="help-section" id="help">
          <div className="container help-inner">
            <div><p className="kicker">Need urgent help?</p><h2>Emergency and support numbers</h2><p>Numbers are listed by the district administration. For immediate danger, call 112.</p></div>
            <div className="helpline-links">
              <a href="tel:112"><strong>112</strong><span>Emergency assistance</span></a>
              <a href="tel:1098"><strong>1098</strong><span>Child helpline</span></a>
              <a href="tel:181"><strong>181</strong><span>Women helpline</span></a>
              <a href="tel:1902"><strong>1902</strong><span>AP citizen call center</span></a>
              <a className="all-helplines" href="https://allurisitharamaraju.ap.gov.in/helpline/" target="_blank" rel="noopener noreferrer">View district helplines ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <div className="footer-brand"><strong>ALLURI ONE</strong><span>Independent directory for official services</span></div>
          <div className="footer-values"><a href="https://allurisitharamaraju.ap.gov.in/" target="_blank" rel="noopener noreferrer">District portal</a><i>·</i><a href="#services">Service directory</a></div>
        </div>
      </footer>
    </>
  )
}
