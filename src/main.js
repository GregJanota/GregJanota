const SOURCES = {
  bathCsMath: 'https://www.bath.ac.uk/courses/undergraduate-2027/computer-science/bsc-computer-science-and-mathematics/',
  bathFees: 'https://www.bath.ac.uk/corporate-information/undergraduate-tuition-fees/',
  bathScholarships: 'https://www.bath.ac.uk/campaigns/scholarships-and-bursaries-for-undergraduate-students/',
  warwickMorse: 'https://warwick.ac.uk/study/undergraduate/courses/bsc-morse/',
  warwickFees: 'https://warwick.ac.uk/study/undergraduate/fees/',
  imperialMathStatsFinance: 'https://www.imperial.ac.uk/study/courses/undergraduate/2027/mathematics-statistics-finance/',
  imperialComputing: 'https://www.imperial.ac.uk/study/courses/undergraduate/2027/mathematics-computer-science-beng/',
  lseFms: 'https://www.lse.ac.uk/study-at-lse/undergraduate/bsc-financial-mathematics-and-statistics',
  lseDataScience: 'https://www.lse.ac.uk/study-at-lse/undergraduate/bsc-mathematics-with-data-science',
  bocconi: 'https://www.unibocconi.it/en/programs/bachelor-science/mathematical-and-computing-sciences-artificial-intelligence',
  tcd: 'https://www.tcd.ie/courses/undergraduate/courses/computer-science-bacs/',
  tuDelft: 'https://www.tudelft.nl/en/education/programmes/bachelors/computer-science-and-engineering/bachelor-of-computer-science-and-engineering',
  polytechnique: 'https://programmes.polytechnique.edu/en/bachelor/bachelor-of-science',
  qs: 'https://www.topuniversities.com/university-subject-rankings',
  discoverUni: 'https://discoveruni.gov.uk/',
  hea: 'https://hea.ie/statistics/data-for-download-and-visualisations/key-facts-figures/',
};

const profile = {
  nationality: 'Polish national and resident',
  ib: 'IB predicted 38; HL Maths AA, Computer Science, Economics with 776; SL Business, Spanish, English',
  finance: 'No financial difficulty declared',
  courseLanguage: 'English-taught undergraduate courses only',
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
    annualCost: 'International fee: verify current intake on Bath fee page; living cost: Bath/South West estimate needed',
    scholarships: 'Bath undergraduate scholarships and bursaries; many are merit, household-income, sport, or donor specific.',
    modules: ['Mathematical foundations', 'Programming and algorithms', 'Probability/statistics options', 'AI/data science options', 'Final-year project'],
    requirements: 'Bath notes this course is highly selective; compare IB-specific offer on the live course page before applying.',
    employment: 'Use Discover Uni for continuation, earnings and graduate outcomes by course code; add exact metric after UCAS code confirmation.',
    rankings: 'Compare Bath in QS subject rankings for Mathematics and Computer Science; add The Guardian/Complete University Guide if UK-only view is desired.',
    acceptanceRate: 'Course-level acceptance rate not routinely published; use offer-rate FOI/UCAS as proxy if needed.',
    fit: 'Strong match for Maths + CS HL 7 profile; campus city may appeal if he wants a compact UK location.',
    sources: ['bathCsMath', 'bathFees', 'bathScholarships', 'discoverUni', 'qs'],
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
    annualCost: 'International fee: verify current Warwick undergraduate fee band; add living-cost assumption.',
    scholarships: 'Warwick undergraduate scholarships; eligibility depends on fee status, nationality, excellence and need.',
    modules: ['Mathematical analysis', 'Probability and statistics', 'Operational research', 'Economics', 'Business/finance options'],
    requirements: 'Warwick course page is the source of truth for IB grades, maths requirements and any admissions tests.',
    employment: 'Discover Uni plus Warwick graduate outcomes should be used for course-level employment evidence.',
    rankings: 'Strong UK reputation in maths/statistics; compare QS subject rankings and UK league tables.',
    acceptanceRate: 'Course-level acceptance not routinely published; record offer rate if Warwick/UCAS data is obtained.',
    fit: 'Excellent combined option for maths, statistics, economics and finance interests without being a pure finance degree.',
    sources: ['warwickMorse', 'warwickFees', 'discoverUni', 'qs'],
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
    annualCost: 'International fee: verify current Imperial course page; London living cost likely highest among UK options.',
    scholarships: 'Imperial scholarships and bursaries; many home bursaries are income-tested, so international merit options should be prioritised.',
    modules: ['Analysis and algebra', 'Probability', 'Statistics', 'Stochastic processes', 'Financial mathematics'],
    requirements: 'Imperial course page lists demanding mathematics requirements; confirm IB HL Maths AA score and any test/interview rules.',
    employment: 'Use Discover Uni and Imperial departmental career data; finance/statistics pathways require internship planning.',
    rankings: 'Very high global reputation; compare QS global, Mathematics, and Computer Science if considering joint alternatives.',
    acceptanceRate: 'Highly selective; course-level admit rate should be sourced from Imperial admissions statistics/FOI if needed.',
    fit: 'Best finance-combined-with-maths fit; London cost and selectivity are the main risks.',
    sources: ['imperialMathStatsFinance', 'imperialComputing', 'discoverUni', 'qs'],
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
    annualCost: 'International fee: verify current LSE undergraduate table; London living cost likely highest.',
    scholarships: 'LSE undergraduate support and scholarships; awards often consider financial circumstances first.',
    modules: ['Mathematics', 'Statistics', 'Probability', 'Economics/finance context', 'Data analysis options'],
    requirements: 'LSE requires very strong mathematics preparation; verify IB offer and subject preferences on course page.',
    employment: 'Use Discover Uni, LSE career destinations and salary data for quantitative finance/statistics outcomes.',
    rankings: 'Excellent social science/economics reputation; compare statistics/math subject rankings separately.',
    acceptanceRate: 'LSE publishes applications/offers in some admissions reports; add programme-specific offer rate when fetched.',
    fit: 'Strong if he wants London, finance-facing maths/statistics and a competitive academic environment.',
    sources: ['lseFms', 'lseDataScience', 'discoverUni', 'qs'],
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
    annualCost: 'Tuition/contribution depends on Bocconi fee rules; add Milan living cost and EU applicant details.',
    scholarships: 'Bocconi merit awards and tuition waivers; need-based aid may be less relevant given profile.',
    modules: ['Mathematics', 'Programming', 'Algorithms', 'Statistics', 'Artificial intelligence'],
    requirements: 'Confirm Bocconi test/SAT/ACT route, IB documentation and selection rounds.',
    employment: 'Use Bocconi placement reports and Almalaurea/official career outcomes for employment evidence.',
    rankings: 'Check QS by subject and Bocconi business/economics strengths; CS reputation is newer than UK technical peers.',
    acceptanceRate: 'Not reliably public by programme; use admissions-round selectivity only from official data.',
    fit: 'Good English-taught EU option blending maths, CS and statistics in a business-school environment.',
    sources: ['bocconi', 'qs'],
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
    annualCost: 'EU/Polish fee status may materially reduce tuition; verify student contribution, tuition and Dublin living cost.',
    scholarships: 'Trinity scholarships for EU/non-EU undergraduates; eligibility varies by programme and nationality.',
    modules: ['Programming', 'Algorithms', 'Systems', 'Mathematics for CS', 'Specialist final-year options'],
    requirements: 'Translate IB score to CAO points and check mathematics/English requirements.',
    employment: 'Use HEA graduate outcomes and Trinity career data for Irish employment statistics.',
    rankings: 'Compare QS global and Computer Science subject ranking; Irish local prestige is strong.',
    acceptanceRate: 'Irish CAO points are more useful than acceptance rate; record points trend instead.',
    fit: 'Attractive English-speaking EU-adjacent option; Dublin housing/cost should be modelled carefully.',
    sources: ['tcd', 'hea', 'qs'],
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
    annualCost: 'EU statutory tuition likely applies to Polish residents if rules unchanged; add housing and living costs.',
    scholarships: 'Bachelor scholarships are limited; check TU Delft and Dutch/EU funding options.',
    modules: ['Programming', 'Algorithms', 'Software engineering', 'Computer systems', 'Mathematics and data'],
    requirements: 'Numerus fixus/selective procedure may apply; verify diploma, maths and English requirements.',
    employment: 'Use Dutch higher-education outcomes and TU Delft career data; tech employment is a key strength.',
    rankings: 'Very strong engineering/technology rankings; compare QS global and CS subject.',
    acceptanceRate: 'For numerus fixus, selection capacity/rank is more actionable than acceptance rate.',
    fit: 'High-value EU technical option if he is comfortable with Dutch housing constraints and selection procedure.',
    sources: ['tuDelft', 'qs'],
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
    annualCost: 'Tuition depends on EU status and income bands; add Paris-area living costs.',
    scholarships: 'Excellence and need-sensitive support may exist; confirm EU applicant options.',
    modules: ['Intensive mathematics', 'Computer science', 'Physics/economics tracks', 'Research-oriented projects'],
    requirements: 'Confirm IB maths preparation, interview process, English proof and application calendar.',
    employment: 'Use school career reports; many graduates continue to elite masters, so employment statistics need interpretation.',
    rankings: 'Very high French grande école reputation; compare QS global and subject rankings.',
    acceptanceRate: 'Selective programme; use official class profile/admissions stats if published.',
    fit: 'Excellent academically intense maths/CS option; less conventional undergraduate experience than UK/Ireland.',
    sources: ['polytechnique', 'qs'],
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
