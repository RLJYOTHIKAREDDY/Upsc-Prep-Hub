require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Subject = require('../models/Subject');
const Note = require('../models/Note');
const Resource = require('../models/Resource');
const User = require('../models/User');

const SUBJECTS = [
  { name: 'Polity', icon: '⚖️', description: 'Indian Constitution and governance' },
  { name: 'Economy', icon: '💰', description: 'Indian economy and economic concepts' },
  { name: 'History', icon: '🏛️', description: 'Ancient, medieval and modern India' },
  { name: 'Geography', icon: '🌏', description: 'Physical and human geography' },
  { name: 'Environment', icon: '🌿', description: 'Ecology, biodiversity and climate change' },
  { name: 'Science and Technology', icon: '🔬', description: 'Space, biology, health and technology' },
  { name: 'Art and Culture', icon: '🎨', description: 'Architecture, dance, music and painting' },
  { name: 'Society', icon: '👥', description: 'Indian society, population and social justice' },
  { name: 'Current Affairs', icon: '📰', description: 'How to follow the news and make notes' },
];

const NOTES = [
  {
    subject: 'Polity', title: 'Preamble and Fundamental Rights',
    content: `The Preamble
- Describes India as a Sovereign, Socialist, Secular, Democratic Republic and lists the aims: Justice, Liberty, Equality and Fraternity.
- The words Socialist, Secular and Integrity were added by the 42nd Amendment (1976).
- In Kesavananda Bharati (1973) the Supreme Court held that the Preamble is part of the Constitution and that Parliament cannot destroy the basic structure.

Fundamental Rights (Articles 12 to 35)
- Equality: Articles 14 to 18 (Article 17 abolishes untouchability).
- Freedom: Articles 19 to 22 (speech, assembly, movement; Article 21 protects life and personal liberty).
- Against exploitation: Articles 23 and 24.
- Freedom of religion: Articles 25 to 28.
- Cultural and educational rights: Articles 29 and 30.
- Constitutional remedies: Article 32, which lets a person go straight to the Supreme Court. High Courts have a similar power under Article 226.

Five writs: habeas corpus, mandamus, prohibition, certiorari and quo warranto.

Remember
- The Right to Property is no longer a fundamental right. Since the 44th Amendment (1978) it is a legal right under Article 300A.
- The Right to Education (Article 21A) was added by the 86th Amendment (2002).`,
  },
  {
    subject: 'Polity', title: 'Parliament and how a Bill becomes law',
    content: `Structure
- Parliament = President + Lok Sabha + Rajya Sabha.
- Lok Sabha: directly elected, term of five years unless dissolved earlier. The Constitution allows a maximum of 550 members; 543 seats are elected at present.
- Rajya Sabha: maximum 250 members (238 elected, 12 nominated). It is a permanent House: one third of its members retire every two years.

Key points
- Money Bill (Article 110): introduced only in the Lok Sabha. The Rajya Sabha can only recommend changes and must return the Bill within 14 days.
- Ordinary Bill: needs both Houses. In a deadlock the President can summon a joint sitting (Article 108), presided over by the Lok Sabha Speaker. Joint sittings do not apply to Money Bills or constitutional amendment Bills.
- Budget (Annual Financial Statement): Article 112.
- Constitutional amendment: Article 368.
- Question Hour, Zero Hour and motions such as the no-confidence motion are the main ways Parliament holds the government accountable.`,
  },
  {
    subject: 'History', title: 'Ancient India: a quick timeline',
    content: `- Indus Valley (Harappan) civilisation: mature phase about 2600 to 1900 BCE. Known for planned towns and drainage. Sites: Mohenjodaro, Harappa, Lothal, Dholavira. The script is still undeciphered.
- Vedic period: Early (Rig Vedic) and Later Vedic. Around the 6th century BCE the Janapadas grew into the sixteen Mahajanapadas, such as Magadha.
- Buddhism and Jainism: rose in the 6th century BCE under Gautama Buddha and Mahavira.
- Mauryan Empire: founded by Chandragupta Maurya (about 321 BCE) with Kautilya's help. Ashoka fought the Kalinga war (about 261 BCE) and then followed dhamma. Capital: Pataliputra. Kautilya's Arthashastra is a text on statecraft.
- Gupta period (about 4th to 6th century CE): often called a classical age for art, science and literature.
- South India: the Sangam age, then the Cholas. Rajaraja I built the Brihadeeswara Temple at Thanjavur.

Study tip: for every dynasty remember the founder, the capital, one famous ruler and one monument.`,
  },
  {
    subject: 'History', title: 'Freedom struggle: milestones',
    content: `1757: Battle of Plassey. 1764: Battle of Buxar.
1857: The Revolt began at Meerut (10 May).
1885: Indian National Congress founded.
1905: Partition of Bengal and the Swadeshi movement.
1906: Muslim League formed.
1916: Lucknow Pact.
1919: Rowlatt Act and the Jallianwala Bagh massacre (13 April).
1920 to 1922: Non-Cooperation Movement, withdrawn after Chauri Chaura.
1930: Civil Disobedience Movement began with the Dandi March (12 March).
1932: Poona Pact.
1935: Government of India Act.
1942: Quit India Movement (8 August).
1946: Cabinet Mission.
1947: Independence and Partition (15 August).

Study tip: for each event note the cause, the main leaders and the result.`,
  },
  {
    subject: 'Geography', title: 'Physical features of India',
    content: `Six physiographic divisions: the Northern Mountains (Himalayas), the Northern Plains, the Peninsular Plateau, the Indian Desert, the Coastal Plains and the Islands.

- Himalayas: three parallel ranges from north to south: Himadri (Greater), Himachal (Lesser) and Shiwaliks (Outer).
- Northern Plains: built by deposits of the Indus, Ganga and Brahmaputra; very fertile alluvial soil.
- Peninsular Plateau: one of the oldest landmasses. Includes the Deccan Plateau, Western Ghats and Eastern Ghats. Anamudi (Kerala) is the highest peak of peninsular India.
- Rivers: Himalayan rivers (Ganga, Indus, Brahmaputra) are perennial because of snow and rain. Peninsular rivers (Godavari, Krishna, Cauvery, Mahanadi) are rain-fed and seasonal. The Narmada and Tapi flow west into the Arabian Sea through rift valleys.
- Islands: Andaman and Nicobar (Bay of Bengal) and Lakshadweep (Arabian Sea).`,
  },
  {
    subject: 'Geography', title: 'Monsoon, climate and soils',
    content: `Climate
- India has a tropical monsoon climate with four seasons: winter (Dec to Feb), summer (Mar to May), south-west monsoon (Jun to Sep) and retreating monsoon (Oct to Nov).
- South-west monsoon: onset over Kerala around 1 June; it brings most of India's rainfall.
- Retreating (north-east) monsoon: brings rain to Tamil Nadu and the Coromandel coast in October to December.
- Western Disturbances: bring winter rain to north-west India, useful for rabi crops like wheat.
- Factors: location, the Himalayas, distance from the sea, the ITCZ, jet streams, El Nino and the Indian Ocean Dipole.
- Rainfall types: convectional, orographic (for example the windward side of the Western Ghats) and cyclonic.

Soils
- Alluvial (Northern Plains), black or regur (Deccan, good for cotton), red, laterite, desert and mountain soils.`,
  },
  {
    subject: 'Economy', title: 'Money, banking and the RBI',
    content: `- RBI: India's central bank. It began operations in 1935 and was nationalised in 1949. It issues currency notes, is banker to the government, regulates banks and manages foreign exchange.
- Monetary Policy Committee (MPC): six members; it decides the policy repo rate.
- Repo rate: the rate at which the RBI lends short term to banks. Raising it makes loans costlier and usually reduces inflation.
- Reverse repo: the rate at which the RBI borrows from banks.
- CRR: the share of deposits banks must keep with the RBI as cash. SLR: the share kept in liquid assets such as government securities.
- Inflation: a sustained rise in prices, measured mainly by CPI (consumer prices) and WPI (wholesale prices). India follows flexible inflation targeting based on CPI.
- Other regulators: SEBI (securities market), IRDAI (insurance), PFRDA (pensions).`,
  },
  {
    subject: 'Economy', title: 'Budget, taxes and GST',
    content: `- Union Budget = Annual Financial Statement (Article 112).
- Receipts: revenue (taxes and non-tax) and capital (borrowings, disinvestment, loan recovery). Expenditure: revenue and capital.
- Fiscal deficit = total expenditure minus total receipts excluding borrowings. It shows how much the government needs to borrow.
- Direct taxes (income tax, corporate tax) are paid by the person who bears the burden. Indirect taxes (GST, customs duty) can be passed on to consumers.
- GST: started on 1 July 2017 through the 101st Amendment. It is a destination-based tax, and the GST Council (Article 279A) decides the rates.
- Finance Commission (Article 280): set up every five years; recommends how taxes are shared between the Centre and the states.
- NITI Aayog replaced the Planning Commission in 2015.`,
  },
  {
    subject: 'Environment', title: 'Biodiversity and protected areas',
    content: `- Biodiversity hotspot: a region with many endemic species that is under threat. India has four: the Himalaya, Indo-Burma, the Western Ghats and Sri Lanka, and Sundaland (which includes the Nicobar Islands).
- In situ conservation protects species in their natural habitat (national parks, sanctuaries, biosphere reserves). Ex situ conservation is outside the habitat (zoos, botanical gardens, seed banks).
- Protected area types: National Parks, Wildlife Sanctuaries, Biosphere Reserves, Tiger Reserves, Conservation and Community Reserves.
- The Wildlife (Protection) Act, 1972 is the main law. Project Tiger was launched in 1973.
- IUCN Red List: the main threatened categories are Critically Endangered, Endangered and Vulnerable.
- Ramsar Convention: protects wetlands of international importance.`,
  },
  {
    subject: 'Environment', title: 'Climate change and international agreements',
    content: `- Greenhouse gases (carbon dioxide, methane, nitrous oxide) trap heat and cause global warming.
- UNFCCC (1992) is the parent climate treaty. Countries meet every year at the Conference of the Parties (COP).
- Kyoto Protocol (1997): binding emission cuts for developed countries.
- Paris Agreement (2015): aims to keep warming well below 2 degrees Celsius and pursue 1.5 degrees. Each country sets its own Nationally Determined Contribution (NDC).
- India announced a net-zero target for 2070 at COP26 (2021).
- International Solar Alliance: launched in 2015 by India and France.
- Montreal Protocol (1987): phases out ozone-depleting substances such as CFCs. The Kigali Amendment targets HFCs.
- At home: the National Action Plan on Climate Change (2008) has eight missions, including the National Solar Mission.`,
  },
  {
    subject: 'Science and Technology', title: 'Space programme basics',
    content: `- ISRO is India's space agency, headquartered in Bengaluru.
- Chandrayaan-3 (launched July 2023) soft-landed near the Moon's south polar region on 23 August 2023. India became the fourth country to soft-land on the Moon.
- Mangalyaan (Mars Orbiter Mission): launched in November 2013 and entered Mars orbit in September 2014.
- Aditya-L1: launched in September 2023 to study the Sun from the Sun-Earth L1 point.
- Launch vehicles: PSLV (the workhorse for satellites), GSLV and LVM3.
- Satellite types: remote sensing (IRS), communication (INSAT and GSAT), navigation (NavIC, India's regional navigation system).
- Gaganyaan is the human spaceflight programme. Check its latest status in current affairs.`,
  },
  {
    subject: 'Science and Technology', title: 'Biology and health basics',
    content: `Vitamins and deficiency diseases
- Vitamin A: night blindness. B1: beriberi. C: scurvy. D: rickets. K: delayed blood clotting.
- Iron deficiency: anaemia. Iodine deficiency: goitre.

Disease causes
- Bacteria: tuberculosis, cholera, typhoid.
- Viruses: hepatitis, dengue, measles, COVID-19.
- Protozoa: malaria. Fungi: ringworm.

Biotechnology
- DNA carries genetic information; RNA helps make proteins. mRNA vaccines teach the body to recognise a viral protein.
- Bt cotton is the genetically modified crop approved for commercial cultivation in India.
- CRISPR is a gene-editing technique.

Basics
- Photosynthesis happens in chloroplasts; mitochondria release energy.
- Blood groups: A, B, AB and O. O negative is the universal donor for red cells.`,
  },
  {
    subject: 'Art and Culture', title: 'Architecture and temples',
    content: `- Indus Valley: planned cities; the Great Bath at Mohenjodaro.
- Mauryan: Ashokan pillars (the Lion Capital of Sarnath is the base of the national emblem), stupas and rock-cut caves such as the Barabar caves.
- Buddhist: the Sanchi Stupa (Madhya Pradesh), the Ajanta caves (famous for paintings) and Ellora (Buddhist, Hindu and Jain caves).
- Temple styles: Nagara (north India, for example Khajuraho and the Konark Sun Temple), Dravida (south India, for example the Brihadeeswara Temple at Thanjavur and the Meenakshi Temple) and Vesara (mixed style of the Deccan, for example Hoysala temples).
- Indo-Islamic: Qutub Minar and Alai Darwaza. Mughal: Humayun's Tomb, Taj Mahal, Red Fort, Fatehpur Sikri.
- Colonial: the Indo-Saracenic style, for example the Victoria Memorial in Kolkata.
- Many of these are UNESCO World Heritage Sites. Check the latest list in current affairs.`,
  },
  {
    subject: 'Art and Culture', title: 'Classical dance, music and painting',
    content: `Eight classical dance forms (recognised by the Sangeet Natak Akademi)
- Bharatanatyam (Tamil Nadu), Kathak (north India), Kathakali (Kerala), Kuchipudi (Andhra Pradesh), Odissi (Odisha), Manipuri (Manipur), Mohiniyattam (Kerala), Sattriya (Assam).

Music
- Two classical traditions: Hindustani (north) and Carnatic (south).
- Key terms: raga (melodic framework) and tala (rhythm). Dhrupad and Khayal are Hindustani forms.
- Tansen is linked with Akbar's court. Tyagaraja, Muthuswami Dikshitar and Shyama Shastri are called the Carnatic trinity.

Painting
- Folk: Madhubani (Bihar), Warli (Maharashtra), Kalamkari (Andhra Pradesh), Pattachitra (Odisha).
- Miniature schools: Mughal, Rajput and Pahari.

Institutions: Sangeet Natak Akademi, Sahitya Akademi and Lalit Kala Akademi work under the Ministry of Culture.`,
  },
  {
    subject: 'Society', title: 'Population and social indicators (Census 2011)',
    content: `- Census 2011 recorded a population of about 121 crore. It is the last completed census, so check current affairs for news on the next one.
- Literacy rate: 74.04 percent. Kerala is highest and Bihar lowest among states.
- Sex ratio: 943 females per 1000 males; Kerala is highest. The child sex ratio (0 to 6 years) was 919.
- Urban population: about 31 percent.
- Uttar Pradesh is the most populous state; Sikkim has the smallest population among states.
- Useful terms: fertility rate, infant mortality rate, life expectancy, demographic dividend.
- Common social issues: poverty, unemployment, migration, casteism, communalism and regionalism.`,
  },
  {
    subject: 'Society', title: 'Women and social justice: key facts',
    content: `Constitution
- Article 15(3) allows special provisions for women and children.
- Article 39 (Directive Principles) asks for equal pay for equal work.
- 73rd and 74th Amendments (1992) reserve one third of seats for women in Panchayats and municipalities.

Laws
- Dowry Prohibition Act (1961), Protection of Women from Domestic Violence Act (2005), Sexual Harassment of Women at Workplace Act (2013).
- Women's Reservation Act 2023 (106th Amendment) reserves one third of seats in the Lok Sabha and State Assemblies. It comes into effect after delimitation, so check the latest status.

Schemes: Beti Bachao Beti Padhao (2015), PM Matru Vandana Yojana, Self Help Groups.

Weaker sections
- SC/ST: Articles 15, 16, 46, 330 and 332. The SC/ST (Prevention of Atrocities) Act, 1989 protects them from atrocities.
- OBC: the Mandal Commission recommended reservation.`,
  },
  {
    subject: 'Current Affairs', title: 'How to read the newspaper for UPSC',
    content: `1. Read one national daily properly (for example The Hindu or The Indian Express) instead of many papers.
2. Spend about 60 to 90 minutes. Start with the front page, then the national, international and economy pages, then the editorial and opinion pages.
3. Skip crime, sports and entertainment unless they link to the syllabus.
4. For every article ask: What is the issue? Why is it in the news? Which syllabus topic does it belong to? What are the pros and cons?
5. Note only what you cannot easily remember: data, names, committees, schemes.
6. Follow up with PIB for official government decisions.
7. Every week revise the week's notes. Every month revise the month and take a quiz.`,
  },
  {
    subject: 'Current Affairs', title: 'How to make and revise current affairs notes',
    content: `- Keep one notebook or file with the same headings as the syllabus. Link each news item to a static topic. For example, a new Supreme Court judgment goes under Polity near Fundamental Rights.
- Use a simple template: Background, What happened, Why it matters, Way forward.
- Keep each item to 5 or 6 lines plus a small keyword box (names, dates, figures).
- Use the Schedule revision button on a note in this site so it comes back after 1, 3, 7 and 30 days.
- Revise from your bookmarks and take a test every week.
- Coverage: for Prelims, roughly the last 12 to 18 months; for Mains, focus on issues and analysis.`,
  },
];

// ---------- resources ----------
const S = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q).replace(/%20/g, '+');
const R = (category, title, url, description, subject) => ({ category, title, url, description, subject });

const RESOURCES = [
  // YouTube: general channels
  R('youtube', 'Drishti IAS English', 'https://www.youtube.com/@drishtiiasenglish', 'English-medium GS classes, daily current affairs, newspaper analysis and strategy. Their free Aarambh batch covers Geography, Polity, Economy, History and Science and Technology.'),
  R('youtube', 'Drishti IAS (Hindi)', 'https://www.youtube.com/@DrishtiIASvideos', 'Hindi-medium classes and current affairs from Drishti IAS.'),
  R('youtube', 'StudyIQ IAS', 'https://www.youtube.com/channel/UCrC8mOqJQpoB7NuIMKIS6rQ', 'A very large channel covering the full syllabus: GS, CSAT, current affairs, essay and optionals.'),
  R('youtube', 'Vision IAS', 'https://www.youtube.com/channel/UCw4wosjC-DKq95xI5klz92w', 'Strategy talks, topper talks, GS classes, ethics case studies and the News Today bulletin.'),
  R('youtube', 'UPSC Unstoppables by Unacademy', 'https://www.youtube.com/@upscunstoppables', 'Unacademy educators including Mrunal Patel for economy; GS classes and current affairs.'),
  R('youtube', 'Tathastu ICS', 'https://www.youtube.com/@Tathastuics', 'Strategy and GS classes by the Tathastu ICS team.'),
  R('youtube', 'Tathastu ICS: free NCERT classes (playlist)', 'https://www.youtube.com/playlist?list=PLh6fFbnaiY5MLi6kI6CZ-GY-Bf_GP7o_S', 'A playlist of free classes from the NCERT module. Useful when you start the NCERT books.'),

  // YouTube: by subject
  R('youtube', 'Mrunal Patel: Economy for UPSC', 'https://www.youtube.com/c/TheMrunalPatel', 'Economy, Union Budget and Economic Survey explained for UPSC by Dr Mrunal Patel.', 'Economy'),
  R('youtube', 'StudyIQ: Indian Economy for UPSC lectures (YouTube search)', S('indian economy for upsc studyiq'), 'Opens YouTube search results for the StudyIQ lecture series on Indian Economy.', 'Economy'),
  R('youtube', 'Drishti IAS English: Economy and Budget explainers (YouTube search)', S('drishti ias english economy budget upsc'), 'Opens YouTube search results for Drishti economy primers and budget explainers.', 'Economy'),
  R('youtube', 'Indian Polity for UPSC (YouTube search)', S('indian polity for upsc'), 'Opens YouTube search results for Indian Polity lecture series.', 'Polity'),
  R('youtube', 'Drishti IAS English: Polity classes (YouTube search)', S('drishti ias english polity upsc'), 'Opens YouTube search results for Drishti polity classes.', 'Polity'),
  R('youtube', 'History for UPSC (YouTube search)', S('history for upsc ancient medieval modern'), 'Opens YouTube search results for ancient, medieval and modern India lectures.', 'History'),
  R('youtube', 'Drishti IAS English: History Today (YouTube search)', S('drishti ias english history today'), 'Short videos on important historical events from Drishti IAS English.', 'History'),
  R('youtube', 'Geography for UPSC (YouTube search)', S('geography for upsc'), 'Opens YouTube search results for physical, Indian and world geography.', 'Geography'),
  R('youtube', 'Environment and Ecology for UPSC (YouTube search)', S('environment and ecology for upsc'), 'Opens YouTube search results for environment lectures.', 'Environment'),
  R('youtube', 'Science and Technology for UPSC (YouTube search)', S('science and technology for upsc'), 'Opens YouTube search results for science and technology lectures.', 'Science and Technology'),
  R('youtube', 'Indian Art and Culture for UPSC (YouTube search)', S('indian art and culture for upsc'), 'Opens YouTube search results for art and culture lectures.', 'Art and Culture'),
  R('youtube', 'Indian Society and Social Justice for UPSC (YouTube search)', S('indian society and social justice for upsc'), 'Opens YouTube search results for society and social justice lectures.', 'Society'),
  R('youtube', 'Drishti IAS English: InNews and newspaper analysis (YouTube search)', S('drishti ias english newspaper analysis innews'), 'Daily news explainers and live newspaper analysis.', 'Current Affairs'),
  R('youtube', 'Vision IAS: News Today (YouTube search)', S('vision ias news today'), 'A daily news bulletin from Vision IAS.', 'Current Affairs'),
  R('youtube', 'StudyIQ IAS: Daily current affairs (YouTube search)', S('studyiq ias daily current affairs'), 'Daily current affairs and news analysis videos.', 'Current Affairs'),
  R('youtube', 'The Hindu editorial analysis (YouTube search)', S('the hindu editorial analysis upsc'), 'Videos that explain the day\'s editorials.', 'Current Affairs'),

  // News and current affairs
  R('news', 'The Hindu', 'https://www.thehindu.com', 'The most used newspaper for UPSC. Some articles need a free sign in or a subscription.'),
  R('news', 'The Indian Express', 'https://indianexpress.com', 'Good editorials and the Explained section. Some articles are limited without a subscription.'),
  R('news', 'PIB - Press Information Bureau', 'https://pib.gov.in', 'Official government press releases, essential for current affairs.'),
  R('news', 'All India Radio News', 'https://newsonair.gov.in', 'Official news bulletins and daily summaries.'),
  R('news', 'DD News', 'https://ddnews.gov.in', 'The public broadcaster\'s news site.'),
  R('news', 'Sansad TV', 'https://sansadtv.nic.in', 'The Parliament channel: debates and the Perspective discussion programme.'),
  R('news', 'Yojana and Kurukshetra (Publications Division)', 'https://publicationsdivision.nic.in', 'Government magazines on development and rural issues, often useful for Mains.'),
  R('news', 'Down To Earth', 'https://www.downtoearth.org.in', 'Environment and development news.'),
  R('news', 'Drishti IAS: daily current affairs', 'https://www.drishtiias.com', 'Daily news analysis and editorial summaries (website).'),
  R('news', 'Vision IAS: current affairs', 'https://visionias.in', 'Current affairs material and resources (website).'),
  R('news', 'StudyIQ: current affairs articles', 'https://studyiq.com', 'Daily current affairs and exam articles (website).'),

  // Reference
  R('reference', 'NCERT Textbooks (all classes)', 'https://ncert.nic.in/textbook.php', 'The official site with free NCERT books. Start with Classes 6 to 12 for History, Geography, Polity, Economy and Society.'),
  R('reference', 'UPSC Official Website', 'https://upsc.gov.in', 'Notifications, syllabus, exam calendar and results.'),
  R('reference', 'UPSC Previous Question Papers', 'https://upsc.gov.in/examinations/previous-question-papers', 'Official question papers of past examinations.'),
  R('reference', 'India.gov.in (National Portal)', 'https://www.india.gov.in', 'Gateway to government services, schemes and departments.'),
  R('reference', 'Constitution of India (Legislative Department)', 'https://legislative.gov.in/constitution-of-india/', 'The official text of the Constitution.', 'Polity'),
  R('reference', 'PRS Legislative Research', 'https://prsindia.org', 'Bill summaries, parliament session reports and policy explainers.', 'Polity'),
  R('reference', 'NCERT Political Science books', 'https://ncert.nic.in/textbook.php', 'Indian Constitution at Work and Politics in India since Independence.', 'Polity'),
  R('reference', 'NCERT History books', 'https://ncert.nic.in/textbook.php', 'Our Pasts (Classes 6 to 8) and Themes in Indian History (Class 12).', 'History'),
  R('reference', 'NCERT Geography books', 'https://ncert.nic.in/textbook.php', 'Fundamentals of Physical Geography, India: Physical Environment, Fundamentals of Human Geography, India: People and Economy.', 'Geography'),
  R('reference', 'Union Budget and Economic Survey', 'https://www.indiabudget.gov.in', 'Budget documents and the Economic Survey.', 'Economy'),
  R('reference', 'Reserve Bank of India', 'https://www.rbi.org.in', 'Monetary policy statements, reports and data.', 'Economy'),
  R('reference', 'NCERT Economics books', 'https://ncert.nic.in/textbook.php', 'Indian Economic Development and the Macroeconomics books.', 'Economy'),
  R('reference', 'Ministry of Environment, Forest and Climate Change', 'https://moef.gov.in', 'Policies, rules and protected area information.', 'Environment'),
  R('reference', 'ISRO', 'https://www.isro.gov.in', 'Official information on missions, satellites and launch vehicles.', 'Science and Technology'),
  R('reference', 'CCRT: Centre for Cultural Resources and Training', 'https://ccrtindia.gov.in', 'Resources on Indian art, dance, music and heritage.', 'Art and Culture'),
  R('reference', 'Ministry of Culture', 'https://indiaculture.gov.in', 'Heritage, museums and cultural institutions.', 'Art and Culture'),
  R('reference', 'NCERT: An Introduction to Indian Art', 'https://ncert.nic.in/textbook.php', 'The Class 11 Fine Arts book, a standard starting point for Art and Culture.', 'Art and Culture'),
  R('reference', 'Census of India', 'https://censusindia.gov.in', 'Population and social data.', 'Society'),
  R('reference', 'NCERT Sociology books', 'https://ncert.nic.in/textbook.php', 'Indian Society and Social Change and Development in India.', 'Society'),
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  const admin = await User.findOne({ role: 'admin' });
  if (!admin) throw new Error('No admin user found. Set role to "admin" in Atlas first.');

  // subjects
  const ids = {};
  let newSubjects = 0;
  for (const s of SUBJECTS) {
    let doc = await Subject.findOne({ name: new RegExp(`^${s.name}$`, 'i') });
    if (!doc) { doc = await Subject.create(s); newSubjects++; }
    ids[s.name] = doc._id;
  }

  // notes
  let newNotes = 0;
  for (const n of NOTES) {
    if (await Note.findOne({ title: n.title })) continue;
    await Note.create({ title: n.title, content: n.content, subject: ids[n.subject], type: 'note', createdBy: admin._id });
    newNotes++;
  }

  // old categories become reference
  const moved = await Resource.updateMany(
    { category: { $in: ['practice', 'guidance'] } },
    { $set: { category: 'reference' } }
  );

  // resources
  let newRes = 0;
  for (const r of RESOURCES) {
    if (await Resource.findOne({ title: r.title })) continue;
    const data = { category: r.category, title: r.title, url: r.url, description: r.description };
    if (r.subject) data.subject = ids[r.subject];
    await Resource.create(data);
    newRes++;
  }

  console.log(`Subjects added: ${newSubjects}`);
  console.log(`Notes added: ${newNotes}`);
  console.log(`Old practice/guidance resources moved to reference: ${moved.modifiedCount}`);
  console.log(`Resources added: ${newRes}`);
  await mongoose.disconnect();
}

run().catch((e) => { console.error('Seed failed:', e.message); process.exit(1); });