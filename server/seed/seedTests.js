require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Quiz = require('../models/Quiz');
const Subject = require('../models/Subject');
const User = require('../models/User');

// helpers
const q = (text, options, correctIndex, explanation) => ({ text, options, correctIndex, explanation });
const S = ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'];
const st = (s1, s2, idx, exp) =>
  q(`Consider the following statements:\n1. ${s1}\n2. ${s2}\nWhich of the statements given above is/are correct?`, S, idx, exp);

const TESTS = [
  /* ================= QUIZZES (8 questions, 10 min) ================= */
  {
    title: 'Polity Quiz 1: Fundamental Rights', type: 'quiz', subject: 'Polity', minutes: 10,
    questions: [
      q('Which Article abolishes untouchability?', ['Article 14', 'Article 15', 'Article 17', 'Article 21'], 2, 'Article 17 abolishes untouchability and forbids its practice in any form.'),
      q('The Right to Education (Article 21A) was inserted by which Constitutional Amendment?', ['42nd', '44th', '86th', '97th'], 2, 'The 86th Amendment Act, 2002 inserted Article 21A.'),
      q('Which writ is issued to produce a detained person before the court?', ['Mandamus', 'Habeas Corpus', 'Certiorari', 'Quo Warranto'], 1, 'Habeas corpus literally means "to have the body".'),
      q('At present, the Right to Property is:', ['A fundamental right under Article 19', 'A legal right under Article 300A', 'A fundamental right under Article 31', 'A Directive Principle'], 1, 'The 44th Amendment (1978) removed it from Fundamental Rights and made it a legal right under Article 300A.'),
      q('Who described Article 32 as the "heart and soul" of the Constitution?', ['Jawaharlal Nehru', 'B. R. Ambedkar', 'Sardar Patel', 'Rajendra Prasad'], 1, 'Dr. Ambedkar said so because Article 32 lets citizens approach the Supreme Court directly.'),
      q('Which Article guarantees equality of opportunity in public employment?', ['Article 14', 'Article 15', 'Article 16', 'Article 19'], 2, 'Article 16 deals with equality of opportunity in matters of public employment.'),
      q('Fundamental Duties were added on the recommendation of which committee?', ['Swaran Singh Committee', 'Sarkaria Commission', 'Balwant Rai Mehta Committee', 'Ashok Mehta Committee'], 0, 'Added by the 42nd Amendment (1976) on the Swaran Singh Committee recommendations.'),
      q('Which of the following is NOT a freedom currently listed in Article 19(1)?', ['Freedom of speech and expression', 'Freedom to form associations or unions', 'Freedom to acquire, hold and dispose of property', 'Freedom to practise any profession'], 2, 'The right to property was removed from Article 19 by the 44th Amendment.'),
    ],
  },
  {
    title: 'Economy Quiz 1: Basics', type: 'quiz', subject: 'Economy', minutes: 10,
    questions: [
      q('The Reserve Bank of India began operations in which year?', ['1935', '1947', '1949', '1969'], 0, 'RBI began operations on 1 April 1935 and was nationalised in 1949.'),
      q('GST was implemented in India from:', ['1 April 2016', '1 July 2017', '1 April 2018', '1 January 2019'], 1, 'GST came into effect on 1 July 2017 through the 101st Amendment.'),
      q('The repo rate is:', ['The rate at which RBI lends short-term money to banks', 'The rate at which banks lend to the public', 'The rate at which RBI borrows money from banks', 'The rate on long-term government bonds'], 0, 'Repo rate is the policy rate at which RBI lends to commercial banks against securities.'),
      q('Fiscal deficit is:', ['Total expenditure minus total receipts excluding borrowings', 'Revenue expenditure minus revenue receipts', 'Total receipts minus total expenditure', 'Capital expenditure minus capital receipts'], 0, 'Fiscal deficit shows the total borrowing requirement of the government.'),
      q('GDP estimates in India are released by:', ['Reserve Bank of India', 'NITI Aayog', 'National Statistics Office under MoSPI', 'Finance Commission'], 2, 'The NSO under the Ministry of Statistics and Programme Implementation releases GDP estimates.'),
      q('NITI Aayog replaced the Planning Commission in:', ['2014', '2015', '2016', '2017'], 1, 'NITI Aayog was formed on 1 January 2015.'),
      q('Which body regulates the securities (capital) market in India?', ['SEBI', 'RBI', 'IRDAI', 'PFRDA'], 0, 'SEBI regulates stock exchanges, brokers and mutual funds.'),
      q('Which of the following is a direct tax?', ['GST', 'Customs duty', 'Income tax', 'Excise duty'], 2, 'Income tax is paid directly by the taxpayer to the government and cannot be shifted to others.'),
    ],
  },
  {
    title: 'History Quiz 1: Ancient and Medieval India', type: 'quiz', subject: 'History', minutes: 10,
    questions: [
      q('Who founded the Maurya Empire?', ['Ashoka', 'Chandragupta Maurya', 'Bindusara', 'Samudragupta'], 1, 'Chandragupta Maurya founded the empire around 321 BCE with help from Kautilya.'),
      q('Most of the Ashokan edicts were written in which script?', ['Brahmi', 'Devanagari', 'Grantha', 'Sharada'], 0, 'Most edicts used Brahmi; those in the north-west also used Kharosthi.'),
      q('Which Chinese pilgrim visited India during the reign of Chandragupta II?', ['Hiuen Tsang', 'Fa-Hien', 'I-tsing', 'Marco Polo'], 1, 'Fa-Hien visited during the Gupta period; Hiuen Tsang came in Harsha\'s time.'),
      q('The First Battle of Panipat (1526) was fought between:', ['Babur and Ibrahim Lodi', 'Akbar and Hemu', 'Ahmad Shah Abdali and the Marathas', 'Humayun and Sher Shah'], 0, 'It established Mughal rule in India.'),
      q('Construction of the Qutub Minar was started by:', ['Iltutmish', 'Qutb-ud-din Aibak', 'Alauddin Khalji', 'Balban'], 1, 'Aibak began it and Iltutmish completed it.'),
      q('The Brihadeeswara Temple at Thanjavur was built by:', ['Rajendra I', 'Rajaraja I', 'Kulottunga I', 'Parantaka I'], 1, 'Rajaraja I of the Chola dynasty built it in the early 11th century.'),
      q('Which of Akbar\'s officials is associated with the land revenue system?', ['Birbal', 'Todar Mal', 'Abul Fazl', 'Man Singh'], 1, 'Raja Todar Mal developed the Zabt revenue system.'),
      q('The Vijayanagara Empire was founded in 1336 by:', ['Harihara and Bukka', 'Krishnadevaraya', 'Devaraya II', 'Achyuta Raya'], 0, 'Harihara I and Bukka Raya I founded it.'),
    ],
  },
  {
    title: 'History Quiz 2: Modern India', type: 'quiz', subject: 'History', minutes: 10,
    questions: [
      q('The Revolt of 1857 began at:', ['Delhi', 'Meerut', 'Kanpur', 'Jhansi'], 1, 'It began on 10 May 1857 at Meerut.'),
      q('The Indian National Congress was founded in 1885 with the help of:', ['A. O. Hume', 'Dadabhai Naoroji', 'Bal Gangadhar Tilak', 'G. K. Gokhale'], 0, 'Allan Octavian Hume was the key organiser; W. C. Bonnerjee presided over the first session.'),
      q('The Jallianwala Bagh massacre took place in:', ['1915', '1919', '1920', '1922'], 1, 'It took place on 13 April 1919 in Amritsar.'),
      q('The Dandi March (Salt Satyagraha) took place in:', ['1919', '1928', '1930', '1942'], 2, 'Gandhi began it on 12 March 1930.'),
      q('The Cabinet Mission came to India in:', ['1942', '1944', '1946', '1947'], 2, 'It arrived in March 1946 to discuss transfer of power.'),
      q('Who was the first Governor-General of independent India (the Dominion of India)?', ['C. Rajagopalachari', 'Lord Mountbatten', 'Lord Wavell', 'Lord Linlithgow'], 1, 'Mountbatten held the office from 1947; Rajagopalachari was the first Indian holder.'),
      q('The Permanent Settlement in Bengal was introduced by:', ['Warren Hastings', 'Lord Cornwallis', 'Lord Wellesley', 'Lord Dalhousie'], 1, 'Cornwallis introduced it in 1793.'),
      q('The Poona Pact (1932) was signed between:', ['Gandhi and Ambedkar', 'Nehru and Jinnah', 'Gandhi and Irwin', 'Tilak and Jinnah'], 0, 'It settled the question of reserved seats for the Depressed Classes.'),
    ],
  },
  {
    title: 'Geography Quiz 1: India and the World', type: 'quiz', subject: 'Geography', minutes: 10,
    questions: [
      q('Which is the longest river flowing entirely within India?', ['Godavari', 'Ganga', 'Krishna', 'Narmada'], 1, 'The Ganga is the longest river within India; the Godavari is the longest in peninsular India.'),
      q('The Tropic of Cancer passes through how many Indian states?', ['6', '7', '8', '9'], 2, 'Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram.'),
      q('Which is the highest peak lying entirely within India?', ['K2', 'Kangchenjunga', 'Nanda Devi', 'Mount Everest'], 2, 'Nanda Devi (7,816 m). Kangchenjunga lies on the India-Nepal border.'),
      q('Western Disturbances mainly bring winter rainfall to:', ['South India', 'North-western India', 'North-east India', 'Coastal Kerala'], 1, 'They originate in the Mediterranean region and benefit rabi crops like wheat.'),
      q('Which soil is best suited for cotton cultivation?', ['Alluvial soil', 'Black soil', 'Red soil', 'Laterite soil'], 1, 'Black (regur) soil retains moisture and suits cotton.'),
      q('The strait between India and Sri Lanka is:', ['Malacca Strait', 'Palk Strait', 'Strait of Hormuz', 'Bering Strait'], 1, 'The Palk Strait separates Tamil Nadu from Sri Lanka.'),
      q('Which is the largest hot desert in the world?', ['Gobi', 'Thar', 'Sahara', 'Kalahari'], 2, 'The Sahara in Africa is the largest hot desert.'),
      q('Chilika Lake, a large brackish water lagoon, is located in:', ['Andhra Pradesh', 'Odisha', 'Tamil Nadu', 'West Bengal'], 1, 'Chilika is in Odisha and is a Ramsar site.'),
    ],
  },

  /* ================= MOCK TESTS (10 mixed questions, 15 min) ================= */
  {
    title: 'GS Mock Test 1', type: 'mock', minutes: 15,
    questions: [
      q('Which Schedule of the Constitution deals with Panchayati Raj?', ['Ninth', 'Tenth', 'Eleventh', 'Twelfth'], 2, 'The Eleventh Schedule (73rd Amendment) lists the powers of Panchayats; the Twelfth is for municipalities.'),
      q('Which Harappan site is known for its dockyard?', ['Mohenjodaro', 'Harappa', 'Lothal', 'Kalibangan'], 2, 'Lothal in Gujarat had a dockyard.'),
      q('Gandhi\'s first satyagraha in India was in:', ['Kheda', 'Champaran', 'Ahmedabad', 'Bardoli'], 1, 'Champaran (1917), against the indigo planters.'),
      q('Which gas is most abundant in the Earth\'s atmosphere?', ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Argon'], 1, 'Nitrogen makes up about 78 percent.'),
      q('Which of the following is a Kharif crop?', ['Wheat', 'Mustard', 'Rice', 'Gram'], 2, 'Kharif crops are sown with the monsoon; rice is a major one.'),
      q('The International Court of Justice is headquartered at:', ['Geneva', 'New York', 'The Hague', 'Paris'], 2, 'The ICJ sits at the Peace Palace in The Hague.'),
      q('Which is the largest delta in the world?', ['Nile Delta', 'Mississippi Delta', 'Sundarbans (Ganga-Brahmaputra) Delta', 'Amazon Delta'], 2, 'The Ganga-Brahmaputra delta is the largest.'),
      q('Which Article empowers Parliament to amend the Constitution?', ['Article 356', 'Article 360', 'Article 368', 'Article 370'], 2, 'Article 368 lays down the amendment procedure.'),
      q('Deficiency of which vitamin causes scurvy?', ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'], 2, 'Vitamin C deficiency causes scurvy.'),
      q('The Human Development Report is published by:', ['UNDP', 'World Bank', 'IMF', 'WHO'], 0, 'The United Nations Development Programme publishes it.'),
    ],
  },
  {
    title: 'GS Mock Test 2', type: 'mock', minutes: 15,
    questions: [
      q('Who was the first Chief Justice of India?', ['H. J. Kania', 'M. Patanjali Sastri', 'B. K. Mukherjea', 'S. R. Das'], 0, 'Harilal J. Kania served from 1950 to 1951.'),
      q('The ancient text Arthashastra was written by:', ['Kalidasa', 'Kautilya', 'Banabhatta', 'Vishakhadatta'], 1, 'Kautilya (Chanakya) wrote it on statecraft and economics.'),
      q('Which river is known as the "Sorrow of Bihar"?', ['Gandak', 'Kosi', 'Son', 'Damodar'], 1, 'The Kosi floods and changes course often. The Damodar was the "Sorrow of Bengal".'),
      q('The Mahalanobis model was the basis of which Five Year Plan?', ['First', 'Second', 'Third', 'Fourth'], 1, 'The Second Plan (1956-61) stressed heavy industry.'),
      q('The national aquatic animal of India is:', ['Gharial', 'Ganges river dolphin', 'Olive ridley turtle', 'Indian skimmer'], 1, 'It was declared the national aquatic animal in 2009.'),
      q('The Ramsar Convention is related to the conservation of:', ['Ozone layer', 'Wetlands', 'Deserts', 'Endangered species trade'], 1, 'It is an international treaty on wetlands.'),
      q('Which of the following is a statutory (not constitutional) body?', ['UPSC', 'Election Commission', 'National Human Rights Commission', 'Finance Commission'], 2, 'The NHRC was created by the Protection of Human Rights Act, 1993.'),
      q('The highest peak of the Western Ghats is:', ['Doddabetta', 'Anamudi', 'Mahendragiri', 'Mahabaleshwar'], 1, 'Anamudi in Kerala is the highest peak in peninsular India.'),
      q('Which Act first proposed an All India Federation?', ['Government of India Act 1909', 'Government of India Act 1919', 'Government of India Act 1935', 'Indian Independence Act 1947'], 2, 'The 1935 Act proposed a federation of provinces and princely states.'),
      q('The SI unit of frequency is:', ['Hertz', 'Watt', 'Pascal', 'Joule'], 0, 'One hertz equals one cycle per second.'),
    ],
  },
  {
    title: 'GS Mock Test 3', type: 'mock', minutes: 15,
    questions: [
      q('Who was the first woman President of the Indian National Congress?', ['Sarojini Naidu', 'Annie Besant', 'Sucheta Kripalani', 'Vijaya Lakshmi Pandit'], 1, 'Annie Besant presided in 1917; Sarojini Naidu was the first Indian woman president (1925).'),
      q('President\'s Rule in a state is imposed under:', ['Article 352', 'Article 356', 'Article 360', 'Article 365'], 1, 'Article 356 deals with failure of constitutional machinery in states.'),
      q('Who is called the father of the Green Revolution in India?', ['Verghese Kurien', 'M. S. Swaminathan', 'Norman Borlaug', 'B. P. Pal'], 1, 'M. S. Swaminathan led the effort in India; Verghese Kurien led the White Revolution.'),
      q('The Golden Quadrilateral highway network connects which four metros?', ['Delhi, Mumbai, Chennai, Kolkata', 'Delhi, Bengaluru, Hyderabad, Pune', 'Mumbai, Ahmedabad, Jaipur, Lucknow', 'Chennai, Kochi, Bengaluru, Hyderabad'], 0, 'It links the four largest metropolitan cities.'),
      q('The ozone layer is found in the:', ['Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'], 1, 'Most ozone lies in the lower stratosphere.'),
      q('The first biosphere reserve of India (1986) was:', ['Sundarbans', 'Nilgiri', 'Nanda Devi', 'Gulf of Mannar'], 1, 'The Nilgiri Biosphere Reserve was the first.'),
      q('The Red Fort in Delhi was built by:', ['Akbar', 'Jahangir', 'Shah Jahan', 'Aurangzeb'], 2, 'Shah Jahan built it when he moved the capital to Shahjahanabad.'),
      q('Which sector contributes the largest share to India\'s GDP?', ['Agriculture', 'Industry', 'Services', 'Mining'], 2, 'The services sector has the largest share.'),
      q('Which of the following is a cold ocean current?', ['Gulf Stream', 'Kuroshio', 'Humboldt (Peru) Current', 'Brazil Current'], 2, 'The Humboldt Current flows along the west coast of South America.'),
      q('Who chaired the Drafting Committee of the Indian Constitution?', ['Rajendra Prasad', 'B. R. Ambedkar', 'Jawaharlal Nehru', 'B. N. Rau'], 1, 'Dr. Ambedkar was the Chairman of the Drafting Committee.'),
    ],
  },
  {
    title: 'GS Mock Test 4', type: 'mock', minutes: 15,
    questions: [
      q('Which state is the largest producer of coffee in India?', ['Kerala', 'Karnataka', 'Tamil Nadu', 'Assam'], 1, 'Karnataka produces the majority of India\'s coffee.'),
      q('Sati was abolished in 1829 by:', ['Lord Cornwallis', 'Lord Wellesley', 'Lord William Bentinck', 'Lord Dalhousie'], 2, 'Bentinck passed the regulation with support from Raja Ram Mohan Roy.'),
      q('The slogan "Do or Die" was given by:', ['Mahatma Gandhi', 'Subhas Chandra Bose', 'Jawaharlal Nehru', 'Bal Gangadhar Tilak'], 0, 'Gandhi gave it during the Quit India Movement in 1942.'),
      q('Directive Principles of State Policy are contained in:', ['Part III', 'Part IV', 'Part V', 'Part VI'], 1, 'Part IV (Articles 36 to 51).'),
      q('The deepest known point in the oceans is in the:', ['Puerto Rico Trench', 'Java Trench', 'Mariana Trench', 'Tonga Trench'], 2, 'The Challenger Deep in the Mariana Trench.'),
      q('Photosynthesis takes place in the:', ['Mitochondria', 'Chloroplast', 'Ribosome', 'Nucleus'], 1, 'Chloroplasts contain chlorophyll.'),
      q('India conducted its first nuclear test at Pokhran in:', ['1964', '1974', '1984', '1998'], 1, 'The 1974 test was code-named "Smiling Buddha".'),
      q('Which Constitutional Amendment introduced GST?', ['99th', '101st', '103rd', '106th'], 1, 'The 101st Amendment Act, 2016.'),
      q('The Konark Sun Temple is located in:', ['Tamil Nadu', 'Odisha', 'Karnataka', 'Gujarat'], 1, 'It is a UNESCO World Heritage Site in Odisha.'),
      q('Project Tiger was launched in:', ['1963', '1973', '1983', '1993'], 1, 'It was launched in 1973 to protect tigers and their habitats.'),
    ],
  },
  {
    title: 'GS Mock Test 5', type: 'mock', minutes: 15,
    questions: [
      q('The Doctrine of Lapse was introduced by:', ['Lord Wellesley', 'Lord Dalhousie', 'Lord Canning', 'Lord Ripon'], 1, 'Dalhousie used it to annex states such as Satara, Jhansi and Nagpur.'),
      q('The script of the Indus Valley Civilisation is:', ['Deciphered and similar to Brahmi', 'Yet to be deciphered', 'Same as Kharosthi', 'Same as Devanagari'], 1, 'Scholars have not been able to decipher it so far.'),
      q('Which Article abolishes titles (except military and academic)?', ['Article 16', 'Article 17', 'Article 18', 'Article 19'], 2, 'Article 18 is part of the Right to Equality.'),
      q('Which planet has the shortest year?', ['Venus', 'Mercury', 'Mars', 'Earth'], 1, 'Mercury orbits the Sun in about 88 Earth days.'),
      q('Which state had the highest literacy rate in Census 2011?', ['Kerala', 'Goa', 'Mizoram', 'Tamil Nadu'], 0, 'Kerala recorded about 94 percent.'),
      q('The World Trade Organization is headquartered in:', ['Geneva', 'New York', 'Paris', 'Washington D.C.'], 0, 'The WTO is based in Geneva.'),
      q('Who is known as the "Iron Man of India"?', ['Jawaharlal Nehru', 'Sardar Vallabhbhai Patel', 'Subhas Chandra Bose', 'Lal Bahadur Shastri'], 1, 'Patel integrated the princely states into India.'),
      q('Which state has the longest coastline on the Indian mainland?', ['Gujarat', 'Andhra Pradesh', 'Tamil Nadu', 'Maharashtra'], 0, 'Gujarat has the longest mainland coastline.'),
      q('The outermost range of the Himalayas is:', ['Himadri', 'Himachal', 'Shiwaliks', 'Karakoram'], 2, 'The Shiwaliks are also called the Outer Himalayas.'),
      q('MGNREGA guarantees how many days of wage employment per rural household per year?', ['50', '100', '150', '200'], 1, 'It guarantees 100 days of unskilled manual work.'),
    ],
  },

  /* ===== PREVIOUS-PAPER PATTERN SETS (statement based, 10 questions, 12 min) ===== */
  {
    title: 'Prelims Pattern Practice Paper 1: Polity and Governance', type: 'previous-paper', subject: 'Polity', minutes: 12,
    questions: [
      st('The Preamble is a part of the Constitution.', 'The Preamble can be amended under Article 368.', 2, 'Kesavananda Bharati (1973) held the Preamble is part of the Constitution; it was amended once by the 42nd Amendment, without altering the basic structure.'),
      st('The Vice-President is elected by an electoral college of members of both Houses of Parliament.', 'The election is held by the system of proportional representation using the single transferable vote.', 2, 'Both are correct under Article 66.'),
      st('The Lok Sabha is not a permanent House and can be dissolved.', 'The Rajya Sabha is subject to dissolution.', 0, 'Rajya Sabha is a permanent House; one-third of its members retire every two years.'),
      st('The Finance Commission is constituted under Article 280 of the Constitution.', 'Its recommendations are binding on the Union Government.', 0, 'Recommendations are advisory, not binding.'),
      st('A Governor is elected by the State Legislature.', 'The Governor\'s term of five years cannot be ended earlier.', 3, 'The Governor is appointed by the President and holds office during the pleasure of the President.'),
      st('The Attorney General of India is appointed by the President.', 'He must be a person qualified to be appointed a Judge of the Supreme Court.', 2, 'Both are correct under Article 76.'),
      st('The Comptroller and Auditor General is appointed by the President.', 'He can be removed by the President on his own at any time.', 0, 'The CAG can be removed only in the manner and on the grounds of a Supreme Court judge.'),
      st('The 73rd Amendment added Part IX to the Constitution, dealing with Panchayats.', 'It reserves not less than one-third of the seats for women in Panchayats.', 2, 'Both are correct.'),
      st('The advisory opinion of the Supreme Court under Article 143 is binding on the President.', 'The President may seek the Supreme Court\'s opinion on a question of law or fact of public importance.', 1, 'The advisory opinion is not binding.'),
      st('The Rajya Sabha can reject a Money Bill.', 'The Rajya Sabha must return a Money Bill within 14 days with or without recommendations.', 1, 'The Rajya Sabha can only recommend changes, which the Lok Sabha may accept or reject.'),
    ],
  },
  {
    title: 'Prelims Pattern Practice Paper 2: History and Culture', type: 'previous-paper', subject: 'History', minutes: 12,
    questions: [
      st('The Harappan civilisation is also known as the Indus Valley Civilisation.', 'Iron was widely used by the Harappans.', 0, 'The Harappans belonged to the Bronze Age and did not use iron widely.'),
      st('The Great Stupa at Sanchi is located in Madhya Pradesh.', 'It was originally commissioned by Ashoka.', 2, 'Both are correct.'),
      st('Samudragupta is called the "Napoleon of India" by V. A. Smith.', 'The Prayag Prashasti was composed by Harisena.', 2, 'Both are correct.'),
      st('Alauddin Khalji introduced market control measures.', 'Balban founded the Khalji dynasty.', 0, 'The Khalji dynasty was founded by Jalaluddin Khalji.'),
      st('Kabir and Guru Nanak were associated with the Bhakti movement.', 'Ramanuja propounded the philosophy of Advaita.', 0, 'Ramanuja propounded Vishishtadvaita; Advaita is Shankaracharya\'s philosophy.'),
      st('Sher Shah Suri defeated Humayun at Chausa and Kannauj.', 'Sher Shah introduced a silver coin called the rupee.', 2, 'Both are correct.'),
      st('The Lucknow Pact (1916) was between the Congress and the Muslim League.', 'It was signed when Mahatma Gandhi was the President of the Congress.', 0, 'Gandhi was never the Congress president at that time; the 1916 session was presided by A. C. Majumdar.'),
      st('The Gandhi-Irwin Pact was signed in 1931.', 'As a result, the Congress agreed to attend the Second Round Table Conference.', 2, 'Both are correct.'),
      st('The Cabinet Mission (1946) proposed the partition of India into two sovereign states.', 'It proposed the formation of a Constituent Assembly.', 1, 'It rejected the demand for a separate Pakistan and proposed a federal union with a Constituent Assembly.'),
      st('The Government of India Act 1858 transferred power from the East India Company to the Crown.', 'It created the post of Secretary of State for India.', 2, 'Both are correct.'),
    ],
  },
  {
    title: 'Prelims Pattern Practice Paper 3: Geography and Environment', type: 'previous-paper', subject: 'Geography', minutes: 12,
    questions: [
      st('The Western Ghats are older than the Himalayas.', 'The Western Ghats are a UNESCO World Heritage Site.', 2, 'Both are correct (inscribed in 2012).'),
      st('The retreating monsoon brings rainfall to the Tamil Nadu coast in October to December.', 'Western Disturbances bring summer rainfall to north India.', 0, 'Western Disturbances bring winter rainfall.'),
      st('The Narmada flows westward into the Arabian Sea.', 'The Tapi is also a west-flowing river.', 2, 'Both flow westward through rift valleys.'),
      st('The Krishna river rises in the Western Ghats near Mahabaleshwar.', 'The Cauvery flows into the Arabian Sea.', 0, 'The Cauvery flows into the Bay of Bengal.'),
      st('Ozone depletion is mainly caused by chlorofluorocarbons (CFCs).', 'The Montreal Protocol aims to phase out ozone-depleting substances.', 2, 'Both are correct.'),
      st('Sundarbans National Park is located in Gujarat.', 'The Sundarbans is a mangrove forest in the Ganga-Brahmaputra delta.', 1, 'The Sundarbans National Park is in West Bengal.'),
      st('Water vapour is the most abundant greenhouse gas in the atmosphere.', 'Carbon dioxide is the most abundant greenhouse gas in the atmosphere.', 0, 'Water vapour is the most abundant, although CO2 is the main human-driven gas.'),
      st('Coral reefs are generally found in warm, shallow waters.', 'Coral bleaching is caused by rising sea temperatures.', 2, 'Both are correct.'),
      st('The Tropic of Capricorn passes through India.', 'The Standard Meridian of India (82.5 degrees E) passes through Uttar Pradesh.', 1, 'The Tropic of Cancer passes through India, not the Tropic of Capricorn.'),
      st('Nanda Devi is the highest peak lying entirely in India.', 'Kangchenjunga lies on the India-Nepal border.', 2, 'Both are correct.'),
    ],
  },
  {
    title: 'Prelims Pattern Practice Paper 4: Indian Economy', type: 'previous-paper', subject: 'Economy', minutes: 12,
    questions: [
      st('The RBI is the banker to the Government of India.', 'The RBI regulates the stock markets.', 0, 'Stock markets are regulated by SEBI.'),
      st('An increase in the Cash Reserve Ratio reduces the money banks have for lending.', 'An increase in the Statutory Liquidity Ratio reduces the lending capacity of banks.', 2, 'Both are correct.'),
      st('GDP at market prices equals GDP at factor cost plus indirect taxes minus subsidies.', 'GNP equals GDP plus net factor income from abroad.', 2, 'Both are correct.'),
      st('Inflation is a sustained rise in the general price level.', 'Disinflation means a fall in the general price level.', 0, 'Disinflation is a fall in the rate of inflation; a fall in prices is deflation.'),
      st('GST is a destination-based consumption tax.', 'The GST Council is established under Article 279A of the Constitution.', 2, 'Both are correct.'),
      st('IRDAI regulates the insurance sector.', 'PFRDA regulates the banking sector.', 0, 'PFRDA regulates pensions; banking is regulated by RBI.'),
      st('Minimum Support Prices are announced by the Government of India for certain crops.', 'The Commission for Agricultural Costs and Prices recommends MSP.', 2, 'Both are correct.'),
      st('The balance of payments consists of the current account and the capital account.', 'A trade deficit means imports of goods exceed exports of goods.', 2, 'Both are correct.'),
      st('NITI Aayog is a constitutional body.', 'The Prime Minister is the Chairperson of NITI Aayog.', 1, 'NITI Aayog is an executive body, not a constitutional or statutory one.'),
      st('The Indian rupee is fully convertible on the capital account.', 'The Indian rupee is convertible on the current account.', 1, 'The rupee is convertible on the current account and only partially on the capital account.'),
    ],
  },
  {
    title: 'Prelims Pattern Practice Paper 5: Science, Technology and Environment', type: 'previous-paper', minutes: 12,
    questions: [
      st('Sound cannot travel through a vacuum.', 'Light can travel through a vacuum.', 2, 'Sound needs a medium; light does not.'),
      st('Vitamin D is synthesised by the skin in the presence of sunlight.', 'Deficiency of Vitamin D causes night blindness.', 0, 'Vitamin D deficiency causes rickets; night blindness is due to Vitamin A deficiency.'),
      st('Hepatitis B is caused by a virus.', 'Malaria is caused by a bacterium.', 0, 'Malaria is caused by the Plasmodium protozoan.'),
      st('Insulin is produced by the pancreas.', 'Insulin helps regulate blood sugar levels.', 2, 'Both are correct.'),
      st('Chandrayaan-3 was launched by ISRO in 2023.', 'Its lander touched down near the lunar south polar region.', 2, 'It soft-landed on 23 August 2023.'),
      st('Aditya-L1 is a mission to study the Sun.', 'It is placed in orbit around the Moon.', 0, 'Aditya-L1 is placed near the Sun-Earth L1 point, not around the Moon.'),
      st('Nuclear fusion involves the splitting of heavy nuclei.', 'Nuclear fission releases a large amount of energy.', 1, 'Fission splits heavy nuclei; fusion joins light nuclei.'),
      st('Solar energy is a renewable source of energy.', 'Natural gas is a renewable source of energy.', 0, 'Natural gas is a fossil fuel.'),
      st('The National Solar Mission was launched in 2010 under the NAPCC.', 'The National Action Plan on Climate Change was released in 2008.', 2, 'Both are correct.'),
      st('India has four biodiversity hotspots.', 'The Western Ghats and Sri Lanka together form one hotspot.', 2, 'Himalaya, Indo-Burma, Western Ghats and Sri Lanka, and Sundaland (Nicobar Islands).'),
    ],
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  const admin = await User.findOne({ role: 'admin' });
  if (!admin) throw new Error('No admin user found. Make one in Atlas first (role: "admin").');

  let added = 0, skipped = 0;
  for (const t of TESTS) {
    let subjectId;
    if (t.subject) {
      const s = await Subject.findOne({ name: new RegExp(`^${t.subject}$`, 'i') });
      if (s) subjectId = s._id;
    }

    const existing = await Quiz.findOne({ title: t.title });
    if (existing) {
      if (subjectId && !existing.subject) { existing.subject = subjectId; await existing.save(); }
      skipped++;
      continue;
    }

    const data = {
      title: t.title,
      type: t.type,
      durationMinutes: t.minutes,
      negativeMarking: 0.33,
      questions: t.questions,
      createdBy: admin._id,
    };
    if (subjectId && t.type !== 'previous-paper') data.subject = subjectId;
    data.scope = data.subject ? 'subject' : 'all';
    if (t.year) data.year = t.year;
    await Quiz.create(data);
    added++;
  }
  console.log(`Done. Added ${added}, skipped ${skipped} (already existed).`);
  await mongoose.disconnect();
}

run().catch((err) => { console.error('Seed failed:', err.message); process.exit(1); });