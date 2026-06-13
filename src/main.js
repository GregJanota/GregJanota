const SOURCES = {
  bathCsMath: 'https://www.bath.ac.uk/courses/undergraduate-2027/computer-science/bsc-computer-science-and-mathematics/',
  bathFees: 'https://www.bath.ac.uk/corporate-information/undergraduate-tuition-fees/',
  bathScholarships: 'https://www.bath.ac.uk/campaigns/scholarships-and-bursaries-for-undergraduate-students/',
  warwickMorse: 'https://warwick.ac.uk/study/undergraduate/courses/bsc-morse/',
  warwickFees: 'https://warwick.ac.uk/study/undergraduate/fees/',
  warwickMorseQs: 'https://www.topuniversities.com/universities/university-warwick/undergrad/morse-bsc',
  imperialMathStatsFinance: 'https://www.imperial.ac.uk/study/courses/undergraduate/2027/mathematics-statistics-finance/',
  imperialComputing: 'https://www.imperial.ac.uk/study/courses/undergraduate/2027/mathematics-computer-science-beng/',
  imperialMsfQs: 'https://www.topuniversities.com/universities/imperial-college-london/undergrad/bsc-mathematics-statistics-finance',
  lseFms: 'https://www.lse.ac.uk/study-at-lse/undergraduate/bsc-financial-mathematics-and-statistics',
  lseDataScience: 'https://www.lse.ac.uk/study-at-lse/undergraduate/bsc-mathematics-with-data-science',
  lseFmsUcas: 'https://www.ucas.com/explore/courses/14285e5d-918a-e595-d61a-ed1834cea038/financial-mathematics-and-statistics?studyYear=2027',
  bocconi: 'https://www.unibocconi.it/en/programs/bachelor-science/mathematical-and-computing-sciences-artificial-intelligence',
  tcd: 'https://www.tcd.ie/courses/undergraduate/courses/computer-science-bacs/',
  tuDelft: 'https://www.tudelft.nl/en/education/programmes/bachelors/computer-science-and-engineering/bachelor-of-computer-science-and-engineering',
  delftFees: 'https://www.tudelft.nl/en/education/study-programme-orientation/practical-matters/tuition-fee-finances',
  polytechnique: 'https://programmes.polytechnique.edu/en/bachelor/bachelor-of-science',
  polytechniqueFees: 'https://programmes.polytechnique.edu/en/bachelor/costs-and-funding/tuition-fees',
  qs: 'https://www.topuniversities.com/world-university-rankings',
  bathQs: 'https://www.topuniversities.com/universities/university-bath',
  warwickQs: 'https://www.topuniversities.com/universities/university-warwick',
  imperialQs: 'https://www.imperial.ac.uk/about/introducing-imperial/league-tables/',
  lseQs: 'https://www.topuniversities.com/universities/london-school-economics-political-science-lse',
  bocconiQs: 'https://www.topuniversities.com/universities/bocconi-university',
  bocconiProgramGuide: 'https://beyondthestates.com/programs/mathematical-and-computing-sciences-for-artificial-intelligence-s50bo/',
  tcdQs: 'https://www.tcd.ie/research/about/rankings/',
  delftQs: 'https://www.topuniversities.com/universities/delft-university-technology',
  polytechniqueQs: 'https://www.polytechnique.edu/en/news/ip-paris-rises-5-places-qs-2026-ranking-41st-worldwide',
  discoverUni: 'https://discoveruni.gov.uk/',
  hea: 'https://hea.ie/statistics/data-for-download-and-visualisations/key-facts-figures/',
};

const profile = {
  nationality: 'Polish national and resident',
  ib: 'IB predicted 38; HL Maths AA, Computer Science, Economics with 776; SL Business, Spanish, English',
  finance: 'No financial difficulty declared',
  courseLanguage: 'English-taught undergraduate courses only',
  intake: '2027 entry / 2027-28 academic year',
  ukFeeStatus: 'Classified as international/overseas for UK universities',
};

const courses = [
  {
    id: 'bath-cs-maths',
    university: 'University of Bath',
    course: 'Computer Science and Mathematics BSc',
    subjects: ['Computer Science', 'Mathematics'],
    country: 'United Kingdom',
    city: 'Bath',
    language: 'English',
    duration: '3 years, with optional placement/study abroad variants',
    annualCost: '2027/28 overseas fee not yet published on the Bath fee page; use local currency GBP and treat 2026/27 overseas science/computing fee as the planning baseline until Bath updates 2027 entry.',
    scholarships: 'Bath undergraduate scholarships and bursaries; many are merit, household-income, sport, or donor specific.',
    modules: ['Mathematical foundations', 'Programming and algorithms', 'Probability/statistics options', 'AI/data science options', 'Final-year project'],
    requirements: 'Bath notes this course is highly selective; compare IB-specific offer on the live course page before applying.',
    employment: 'Use Discover Uni for continuation, earnings and graduate outcomes by course code; add exact metric after UCAS code confirmation.',
    rankings: 'QS global: #132 in QS World University Rankings 2026; use QS subject pages separately for Mathematics and Computer Science.',
    acceptanceRate: 'Course-level acceptance rate not routinely published; use offer-rate FOI/UCAS as proxy if needed.',
    fit: 'Strong match for Maths + CS HL 7 profile; campus city may appeal if he wants a compact UK location.',
    sources: ['bathCsMath', 'bathFees', 'bathScholarships', 'discoverUni', 'bathQs'],
  },
  {
    id: 'warwick-morse',
    university: 'University of Warwick',
    course: 'MORSE BSc',
    subjects: ['Mathematics', 'Statistics', 'Economics', 'Finance-adjacent'],
    country: 'United Kingdom',
    city: 'Coventry',
    language: 'English',
    duration: '3 years',
    annualCost: '2027/28 overseas fee not set on Warwick course page; local currency GBP. QS course listing shows international tuition starts from £27,870, but Warwick says to check for 2027/28 updates before applying.',
    scholarships: 'Warwick undergraduate scholarships; eligibility depends on fee status, nationality, excellence and need.',
    modules: ['Mathematical analysis', 'Probability and statistics', 'Operational research', 'Economics', 'Business/finance options'],
    requirements: 'IB typical offer: 39 with HL Maths AA 7, or 38 with HL Maths AA 6 plus STEP/TMUA/AEA route; predicted 38 is plausible only if the test route is planned.',
    employment: 'Discover Uni plus Warwick graduate outcomes should be used for course-level employment evidence.',
    rankings: 'QS global: #74 in QS World University Rankings 2026; use QS subject pages for Mathematics/Statistics context.',
    acceptanceRate: 'Course-level acceptance not routinely published; record offer rate if Warwick/UCAS data is obtained.',
    fit: 'Excellent combined option for maths, statistics, economics and finance interests without being a pure finance degree.',
    sources: ['warwickMorse', 'warwickFees', 'warwickMorseQs', 'discoverUni', 'warwickQs'],
  },
  {
    id: 'imperial-msf',
    university: 'Imperial College London',
    course: 'Mathematics with Statistics for Finance BSc',
    subjects: ['Mathematics', 'Statistics', 'Finance'],
    country: 'United Kingdom',
    city: 'London',
    language: 'English',
    duration: '3 years',
    annualCost: 'Local currency GBP. 2027 overseas fee is still to be confirmed; QS course listing gives an international guide from £40,700 for this programme.',
    scholarships: 'Imperial scholarships and bursaries; many home bursaries are income-tested, so international merit options should be prioritised.',
    modules: ['Analysis and algebra', 'Probability', 'Statistics', 'Stochastic processes', 'Financial mathematics'],
    requirements: 'IB requirement is around 39+ on course aggregators/QS; predicted 38 is below the headline level, so this is an aspirational choice unless admissions context/testing is strong.',
    employment: 'Use Discover Uni and Imperial departmental career data; finance/statistics pathways require internship planning.',
    rankings: 'QS global: #2 in QS World University Rankings 2026; use QS subject pages for Mathematics/Computer Science.',
    acceptanceRate: 'Highly selective; course-level admit rate should be sourced from Imperial admissions statistics/FOI if needed.',
    fit: 'Best finance-combined-with-maths fit; London cost and selectivity are the main risks.',
    sources: ['imperialMathStatsFinance', 'imperialComputing', 'imperialMsfQs', 'discoverUni', 'imperialQs'],
  },
  {
    id: 'lse-fms',
    university: 'LSE',
    course: 'Financial Mathematics and Statistics BSc',
    subjects: ['Mathematics', 'Statistics', 'Finance'],
    country: 'United Kingdom',
    city: 'London',
    language: 'English',
    duration: '3 years',
    annualCost: 'Local currency GBP. 2027/28 overseas fee is under review; LSE gives £35,700 per year as the 2026/27 guide and UCAS lists £35,700 provisional for 2027.',
    scholarships: 'LSE undergraduate support and scholarships; awards often consider financial circumstances first.',
    modules: ['Mathematics', 'Statistics', 'Probability', 'Economics/finance context', 'Data analysis options'],
    requirements: 'IB requirement commonly appears as 38 overall with strong HL grades and Maths AA; profile aligns academically, but competition is high.',
    employment: 'Use Discover Uni, LSE career destinations and salary data for quantitative finance/statistics outcomes.',
    rankings: 'QS global: #56 in QS World University Rankings 2026; QS also lists LSE very highly by subject.',
    acceptanceRate: 'LSE publishes applications/offers in some admissions reports; add programme-specific offer rate when fetched.',
    fit: 'Strong if he wants London, finance-facing maths/statistics and a competitive academic environment.',
    sources: ['lseFms', 'lseDataScience', 'lseFmsUcas', 'discoverUni', 'lseQs'],
  },
  {
    id: 'bocconi-ai',
    university: 'Bocconi University',
    course: 'Mathematical and Computing Sciences for Artificial Intelligence BSc',
    subjects: ['Mathematics', 'Computer Science', 'Statistics'],
    country: 'Italy',
    city: 'Milan',
    language: 'English',
    duration: '3 years',
    annualCost: 'Local currency EUR. Use Bocconi 2027 tuition table when published; planning baseline from public programme listings is about €16,500/year for this BSc.',
    scholarships: 'Bocconi merit awards and tuition waivers; need-based aid may be less relevant given profile.',
    modules: ['Mathematics', 'Programming', 'Algorithms', 'Statistics', 'Artificial intelligence'],
    requirements: 'Confirm Bocconi test/SAT/ACT route, IB documentation and selection rounds.',
    employment: 'Use Bocconi placement reports and Almalaurea/official career outcomes for employment evidence.',
    rankings: 'QS guide: Bocconi is not primarily surfaced by global rank in the app; use QS subject strength instead—#12 Social Sciences & Management 2026 and #18 Economics & Econometrics 2026.',
    acceptanceRate: 'Not reliably public by programme; use admissions-round selectivity only from official data.',
    fit: 'Good English-taught EU option blending maths, CS and statistics in a business-school environment.',
    sources: ['bocconi', 'bocconiProgramGuide', 'bocconiQs'],
  },
  {
    id: 'tcd-cs',
    university: 'Trinity College Dublin',
    course: 'Computer Science BA/BSc pathways',
    subjects: ['Computer Science', 'Mathematics'],
    country: 'Ireland',
    city: 'Dublin',
    language: 'English',
    duration: '4 years typical',
    annualCost: 'Local currency EUR. Polish/EU status should normally be assessed under EU fee rules; use Trinity 2027 undergraduate fee table when the Computer Science row is confirmed.',
    scholarships: 'Trinity scholarships for EU/non-EU undergraduates; eligibility varies by programme and nationality.',
    modules: ['Programming', 'Algorithms', 'Systems', 'Mathematics for CS', 'Specialist final-year options'],
    requirements: 'Translate IB score to CAO points and check mathematics/English requirements.',
    employment: 'Use HEA graduate outcomes and Trinity career data for Irish employment statistics.',
    rankings: 'QS global: #75 in QS World University Rankings 2026; Trinity also states it is Ireland’s No.1 university in QS 2026.',
    acceptanceRate: 'Irish CAO points are more useful than acceptance rate; record points trend instead.',
    fit: 'Attractive English-speaking EU-adjacent option; Dublin housing/cost should be modelled carefully.',
    sources: ['tcd', 'hea', 'tcdQs'],
  },
  {
    id: 'delft-cse',
    university: 'TU Delft',
    course: 'Computer Science and Engineering BSc',
    subjects: ['Computer Science', 'Mathematics', 'Statistics'],
    country: 'Netherlands',
    city: 'Delft',
    language: 'English',
    duration: '3 years',
    annualCost: 'Local currency EUR. EU/EFTA BSc statutory tuition listed by TU Delft as €2,694; housing/living costs must be added separately.',
    scholarships: 'Bachelor scholarships are limited; check TU Delft and Dutch/EU funding options.',
    modules: ['Programming', 'Algorithms', 'Software engineering', 'Computer systems', 'Mathematics and data'],
    requirements: 'Numerus fixus/selective procedure may apply; verify diploma, maths and English requirements.',
    employment: 'Use Dutch higher-education outcomes and TU Delft career data; tech employment is a key strength.',
    rankings: 'QS global: #=47 in QS World University Rankings 2026; QS subject/engineering reputation is especially strong.',
    acceptanceRate: 'For numerus fixus, selection capacity/rank is more actionable than acceptance rate.',
    fit: 'High-value EU technical option if he is comfortable with Dutch housing constraints and selection procedure.',
    sources: ['tuDelft', 'delftFees', 'delftQs'],
  },
  {
    id: 'polytechnique-bsc',
    university: 'École Polytechnique',
    course: 'Bachelor of Science',
    subjects: ['Mathematics', 'Computer Science', 'Economics/Finance-adjacent'],
    country: 'France',
    city: 'Palaiseau / Paris area',
    language: 'English',
    duration: '3 years',
    annualCost: 'Local currency EUR. École Polytechnique Bachelor page lists EU fees at €15,900/year and non-EU fees at €19,200/year; Polish profile should be checked for EU rate.',
    scholarships: 'Excellence and need-sensitive support may exist; confirm EU applicant options.',
    modules: ['Intensive mathematics', 'Computer science', 'Physics/economics tracks', 'Research-oriented projects'],
    requirements: 'Confirm IB maths preparation, interview process, English proof and application calendar.',
    employment: 'Use school career reports; many graduates continue to elite masters, so employment statistics need interpretation.',
    rankings: 'QS global: Institut Polytechnique de Paris, of which École Polytechnique is a founding member, is #41 in QS World University Rankings 2026.',
    acceptanceRate: 'Selective programme; use official class profile/admissions stats if published.',
    fit: 'Excellent academically intense maths/CS option; less conventional undergraduate experience than UK/Ireland.',
    sources: ['polytechnique', 'polytechniqueFees', 'polytechniqueQs'],
  },
];


const profileNode = document.querySelector('#profile');
const grid = document.querySelector('#courses');
const search = document.querySelector('#search');
const subjectSelect = document.querySelector('#subject');

profileNode.innerHTML = `<h2>Applicant profile</h2>${Object.entries(profile).map(([key, value]) => `<p><strong>${key}:</strong> ${value}</p>`).join('')}`;

const subjects = ['All', ...Array.from(new Set(courses.flatMap((course) => course.subjects))).sort()];
subjectSelect.innerHTML = subjects.map((subject) => `<option>${subject}</option>`).join('');

function sourceLinks(keys) {
  return keys.map((key) => `<a href="${SOURCES[key]}" target="_blank" rel="noreferrer">${key}</a>`).join(' ');
}

function render() {
  const query = search.value.toLowerCase();
  const selected = subjectSelect.value;
  const filtered = courses.filter((course) =>
    (selected === 'All' || course.subjects.includes(selected)) &&
    `${course.university} ${course.course} ${course.city} ${course.country}`.toLowerCase().includes(query)
  );

  grid.innerHTML = filtered.map((course) => `<article class="card">
    <div class="card-top"><span>${course.country}</span><span>${course.language}</span></div>
    <h2>${course.university}</h2>
    <h3>${course.course}</h3>
    <p class="location">${course.city} · ${course.duration}</p>
    <div class="tags">${course.subjects.map((subject) => `<span>${subject}</span>`).join('')}</div>
    <dl>
      <dt>Modules</dt><dd>${course.modules.join(' · ')}</dd>
      <dt>Annual cost</dt><dd>${course.annualCost}</dd>
      <dt>Scholarships</dt><dd>${course.scholarships}</dd>
      <dt>Requirements</dt><dd>${course.requirements}</dd>
      <dt>Employment statistics</dt><dd>${course.employment}</dd>
      <dt>Rankings</dt><dd>${course.rankings}</dd>
      <dt>Acceptance rate</dt><dd>${course.acceptanceRate}</dd>
      <dt>Initial fit</dt><dd>${course.fit}</dd>
    </dl>
    <div class="sources"><strong>Sources:</strong> ${sourceLinks(course.sources)}</div>
  </article>`).join('');
}

search.addEventListener('input', render);
subjectSelect.addEventListener('change', render);
render();
