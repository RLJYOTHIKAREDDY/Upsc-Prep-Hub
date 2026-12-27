require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Quiz = require('../models/Quiz');
const Subject = require('../models/Subject');
const User = require('../models/User');

const q = (text, options, correctIndex, explanation) => ({ text, options, correctIndex, explanation });

const SUBJECTS = {
  Polity: { icon: '⚖️', description: 'Indian Constitution and governance' },
  Economy: { icon: '💰', description: 'Indian economy and economic concepts' },
  History: { icon: '🏛️', description: 'Ancient, medieval and modern India' },
  Geography: { icon: '🌏', description: 'Physical and human geography' },
};

const TESTS = [
  /* ===== ALL SUBJECT QUIZZES ===== */
  {
    title: 'General Studies Quiz 1: Mixed Basics', type: 'quiz', scope: 'all', minutes: 8,
    questions: [
      q('Who wrote "The Discovery of India"?', ['Mahatma Gandhi', 'Jawaharlal Nehru', 'Rabindranath Tagore', 'S. Radhakrishnan'], 1, 'Jawaharlal Nehru wrote it during his imprisonment in 1944.'),
      q('Which is the smallest Indian state by area?', ['Goa', 'Sikkim', 'Tripura', 'Manipur'], 0, 'Goa is the smallest state by area.'),
      q('Weather phenomena such as clouds and rain occur in which layer of the atmosphere?', ['Stratosphere', 'Troposphere', 'Mesosphere', 'Exosphere'], 1, 'The troposphere is the lowest layer and contains most of the water vapour.'),
      q('Article 21 of the Constitution guarantees:', ['Right to equality', 'Protection of life and personal liberty', 'Freedom of religion', 'Right to constitutional remedies'], 1, 'Article 21 protects life and personal liberty.'),
      q('Which city is known as the "Pink City"?', ['Jodhpur', 'Udaipur', 'Jaipur', 'Bikaner'], 2, 'Jaipur is known for its pink-coloured old city.'),
      q('Which vitamin is essential for blood clotting?', ['Vitamin A', 'Vitamin C', 'Vitamin K', 'Vitamin E'], 2, 'Vitamin K helps the blood clot.'),
    ],
  },
  {
    title: 'General Studies Quiz 2: Static Knowledge', type: 'quiz', scope: 'all', minutes: 8,
    questions: [
      q('Who was the first President of India?', ['Sarvepalli Radhakrishnan', 'Rajendra Prasad', 'Zakir Husain', 'V. V. Giri'], 1, 'Dr. Rajendra Prasad served from 1950 to 1962.'),
      q('Which is the national river of India?', ['Yamuna', 'Ganga', 'Godavari', 'Brahmaputra'], 1, 'The Ganga was declared the national river in 2008.'),
      q('Which gas is released by plants during photosynthesis?', ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'], 2, 'Plants release oxygen as a by-product.'),
      q('India became a Republic in which year?', ['1947', '1949', '1950', '1952'], 2, 'The Constitution came into force on 26 January 1950.'),
      q('ISRO\'s headquarters is in:', ['Hyderabad', 'Thiruvananthapuram', 'Bengaluru', 'Sriharikota'], 2, 'ISRO is headquartered in Bengaluru.'),
      q('The national animal of India is:', ['Asiatic lion', 'Tiger', 'Elephant', 'Leopard'], 1, 'The tiger is the national animal.'),
    ],
  },
  {
    title: 'General Studies Quiz 3: Environment and Science', type: 'quiz', scope: 'all', minutes: 8,
    questions: [
      q('The Kyoto Protocol is related to:', ['Reducing greenhouse gas emissions', 'Protecting wetlands', 'Banning nuclear tests', 'Trade in endangered species'], 0, 'It committed developed countries to cut greenhouse gas emissions.'),
      q('Which of the following is a biodiversity hotspot in India?', ['Deccan Plateau', 'Western Ghats', 'Thar Desert', 'Gangetic Plain'], 1, 'The Western Ghats and Sri Lanka form a hotspot.'),
      q('The SI unit of force is:', ['Joule', 'Newton', 'Pascal', 'Watt'], 1, 'One newton is the force needed to accelerate 1 kg by 1 m/s squared.'),
      q('Which blood group is called the universal donor?', ['A positive', 'B negative', 'AB positive', 'O negative'], 3, 'O negative red cells can be given to almost any patient.'),
      q('The pH of pure water at 25 degrees Celsius is about:', ['5', '6', '7', '8'], 2, 'Pure water is neutral, with a pH of 7.'),
      q('The hardest natural substance is:', ['Quartz', 'Diamond', 'Topaz', 'Steel'], 1, 'Diamond is the hardest natural material.'),
    ],
  },

  /* ===== SUBJECT-WISE MOCK TESTS ===== */
  {
    title: 'Polity Mock Test 1', type: 'mock', scope: 'subject', subject: 'Polity', minutes: 12,
    questions: [
      q('Who appoints the Chief Election Commissioner of India?', ['Prime Minister', 'President', 'Chief Justice of India', 'Speaker of Lok Sabha'], 1, 'The President appoints the CEC.'),
      q('The minimum age to become a member of the Lok Sabha is:', ['18 years', '21 years', '25 years', '30 years'], 2, 'A candidate must be at least 25 years old.'),
      q('Which Article provides for the Election Commission?', ['Article 280', 'Article 315', 'Article 324', 'Article 343'], 2, 'Article 324 vests the control of elections in the Election Commission.'),
      q('A Money Bill is defined in which Article?', ['Article 108', 'Article 110', 'Article 112', 'Article 123'], 1, 'Article 110 defines a Money Bill.'),
      q('Who presides over a joint sitting of the two Houses of Parliament?', ['Vice-President', 'Prime Minister', 'Speaker of the Lok Sabha', 'Chairman of the Rajya Sabha'], 2, 'The Speaker presides over a joint sitting.'),
      q('How many Fundamental Rights are currently guaranteed by the Constitution?', ['Five', 'Six', 'Seven', 'Eight'], 1, 'Six, after the Right to Property was removed.'),
      q('Which Schedule of the Constitution contains the list of recognised languages?', ['Sixth', 'Seventh', 'Eighth', 'Tenth'], 2, 'The Eighth Schedule lists the official languages.'),
      q('Which Article deals with the Union Budget (Annual Financial Statement)?', ['Article 112', 'Article 148', 'Article 265', 'Article 280'], 0, 'Article 112 requires the Annual Financial Statement to be laid before Parliament.'),
    ],
  },
  {
    title: 'Economy Mock Test 1', type: 'mock', scope: 'subject', subject: 'Economy', minutes: 12,
    questions: [
      q('The Planning Commission of India was set up in:', ['1947', '1950', '1956', '1964'], 1, 'It was set up in March 1950.'),
      q('Which index does the RBI use as the main measure for its inflation target?', ['WPI', 'CPI', 'GDP deflator', 'IIP'], 1, 'India follows flexible inflation targeting based on CPI.'),
      q('How many members does the Monetary Policy Committee have?', ['4', '5', '6', '9'], 2, 'Six members: three from RBI and three external.'),
      q('Which of the following is a capital receipt of the government?', ['Income tax', 'Interest receipts', 'Borrowings', 'Dividends'], 2, 'Borrowings create a liability, so they are capital receipts.'),
      q('Which is the central bank of India?', ['State Bank of India', 'NABARD', 'Reserve Bank of India', 'SEBI'], 2, 'The RBI is the central bank.'),
      q('Agriculture is classified under which sector?', ['Primary', 'Secondary', 'Tertiary', 'Quaternary'], 0, 'Primary activities use natural resources directly.'),
      q('GST is a:', ['Direct tax on income', 'Tax on goods and services consumed', 'Tax on property', 'Tax on wealth'], 1, 'GST is an indirect, destination-based tax.'),
      q('An increase in the repo rate generally makes borrowing from banks:', ['Cheaper', 'More expensive', 'Unchanged', 'Free of interest'], 1, 'Banks pass on the higher cost of funds to borrowers.'),
    ],
  },
  {
    title: 'History Mock Test 1', type: 'mock', scope: 'subject', subject: 'History', minutes: 12,
    questions: [
      q('The Battle of Plassey was fought in:', ['1757', '1764', '1857', '1761'], 0, 'It was fought on 23 June 1757.'),
      q('Who founded the Arya Samaj?', ['Raja Ram Mohan Roy', 'Dayananda Saraswati', 'Swami Vivekananda', 'Ishwar Chandra Vidyasagar'], 1, 'Dayananda Saraswati founded it in 1875.'),
      q('Who built the Taj Mahal?', ['Akbar', 'Jahangir', 'Shah Jahan', 'Aurangzeb'], 2, 'Shah Jahan built it in memory of Mumtaz Mahal.'),
      q('Who gave the slogan "Swaraj is my birthright"?', ['Gopal Krishna Gokhale', 'Bal Gangadhar Tilak', 'Lala Lajpat Rai', 'Bipin Chandra Pal'], 1, 'Tilak popularised it.'),
      q('The Quit India Movement was launched in:', ['1930', '1940', '1942', '1946'], 2, 'It began on 8 August 1942.'),
      q('The Kalinga War was fought in about:', ['321 BCE', '261 BCE', '185 BCE', '78 CE'], 1, 'Ashoka fought it around 261 BCE.'),
      q('The Khalsa was founded in 1699 by:', ['Guru Nanak', 'Guru Arjan', 'Guru Tegh Bahadur', 'Guru Gobind Singh'], 3, 'Guru Gobind Singh founded the Khalsa Panth.'),
      q('By the Treaty of Allahabad (1765), the East India Company received the Diwani of:', ['Bengal, Bihar and Orissa', 'Awadh', 'Carnatic', 'Punjab'], 0, 'This followed the Battle of Buxar.'),
    ],
  },
  {
    title: 'Geography Mock Test 1', type: 'mock', scope: 'subject', subject: 'Geography', minutes: 12,
    questions: [
      q('Which is the largest Indian state by area?', ['Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Uttar Pradesh'], 2, 'Rajasthan is the largest by area.'),
      q('Which river is called the "Dakshin Ganga"?', ['Krishna', 'Godavari', 'Cauvery', 'Mahanadi'], 1, 'The Godavari is the longest peninsular river.'),
      q('The Deccan Plateau is mainly made of:', ['Sedimentary limestone', 'Igneous basalt', 'Metamorphic marble', 'Alluvium'], 1, 'The Deccan Traps are basalt lava flows.'),
      q('The Prime Meridian (0 degrees longitude) passes through:', ['Paris', 'Greenwich', 'Cairo', 'Lisbon'], 1, 'It passes through Greenwich, London.'),
      q('Which mountain range is the traditional boundary between Europe and Asia?', ['Alps', 'Caucasus', 'Ural Mountains', 'Carpathians'], 2, 'The Ural Mountains.'),
      q('Which state has the largest forest cover by area in India?', ['Madhya Pradesh', 'Kerala', 'Punjab', 'Haryana'], 0, 'Madhya Pradesh has the largest forest area.'),
      q('Through which of these countries does the Equator pass?', ['Egypt', 'Kenya', 'India', 'Nepal'], 1, 'The Equator crosses Kenya.'),
      q('Rainfall caused by moist air rising over a mountain is called:', ['Convectional', 'Cyclonic', 'Orographic', 'Frontal'], 2, 'It is orographic or relief rainfall, common on the Western Ghats.'),
    ],
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  const admin = await User.findOne({ role: 'admin' });
  if (!admin) throw new Error('No admin user found. Set role to "admin" in Atlas first.');

  const subjectIds = {};
  for (const [name, info] of Object.entries(SUBJECTS)) {
    let s = await Subject.findOne({ name: new RegExp(`^${name}$`, 'i') });
    if (!s) s = await Subject.create({ name, ...info });
    subjectIds[name] = s._id;
  }

  let added = 0, skipped = 0;
  for (const t of TESTS) {
    if (await Quiz.findOne({ title: t.title })) { skipped++; continue; }
    const data = {
      title: t.title, type: t.type, scope: t.scope,
      durationMinutes: t.minutes, negativeMarking: 0.33,
      questions: t.questions, createdBy: admin._id,
    };
    if (t.scope === 'subject') data.subject = subjectIds[t.subject];
    await Quiz.create(data);
    added++;
  }
  console.log(`Done. Added ${added}, skipped ${skipped} (already existed).`);
  await mongoose.disconnect();
}

run().catch((e) => { console.error('Seed failed:', e.message); process.exit(1); });