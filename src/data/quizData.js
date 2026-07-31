// Quiz dataset for Class 1 to 10 across English, Semi-English, and Hindi Mediums
// Note: Correct answers are varied across options (A, B, C, D) randomly!

const sampleQuestionPools = {
  // Primary (Class 1 - 4) English & Semi-English
  primaryEng: [
    { question: 'How many days are there in a standard leap year?', options: ['365 days', '366 days', '360 days', '350 days'], correctIndex: 1, explanation: 'Leap years have 366 days because February has 29 days.' },
    { question: 'What is 7 × 8?', options: ['54', '48', '56', '64'], correctIndex: 2, explanation: '7 multiplied by 8 equals 56.' },
    { question: 'Which animal is known as the King of the Jungle?', options: ['Lion', 'Tiger', 'Elephant', 'Bear'], correctIndex: 0, explanation: 'The Lion is popularly called the King of the Jungle.' },
    { question: 'Identify the vowel from the following letters:', options: ['B', 'K', 'M', 'E'], correctIndex: 3, explanation: 'Vowels in English alphabet are A, E, I, O, U.' },
    { question: 'What color do you get by mixing Red and Yellow?', options: ['Green', 'Orange', 'Purple', 'Brown'], correctIndex: 1, explanation: 'Mixing red and yellow produces orange.' },
    { question: 'How many sides does a Triangle have?', options: ['4', '5', '3', '2'], correctIndex: 2, explanation: 'A triangle is a shape with 3 straight sides.' },
    { question: 'Which sense organ helps us to hear sounds?', options: ['Ears', 'Eyes', 'Nose', 'Tongue'], correctIndex: 0, explanation: 'Ears are the sense organs used for hearing.' },
    { question: 'What is the opposite of the word "Hot"?', options: ['Warm', 'Dry', 'Cold', 'Big'], correctIndex: 2, explanation: 'The antonym of hot is cold.' },
    { question: 'Which shape has 4 equal sides and 4 right angles?', options: ['Circle', 'Square', 'Triangle', 'Oval'], correctIndex: 1, explanation: 'A square has four equal sides and equal 90° angles.' },
    { question: 'Which insect makes honey?', options: ['Butterfly', 'Ant', 'Mosquito', 'Honeybee'], correctIndex: 3, explanation: 'Honeybees collect nectar to make honey.' }
  ],

  // Primary (Class 1 - 4) Hindi Medium
  primaryHindi: [
    { question: 'सप्ताह में कितने दिन होते हैं?', options: ['5 दिन', '7 दिन', '10 दिन', '30 दिन'], correctIndex: 1, explanation: 'एक सप्ताह में ७ दिन होते हैं।' },
    { question: '९ में ५ जोड़ने पर क्या उत्तर मिलेगा? (9 + 5 = ?)', options: ['12', '15', '14', '13'], correctIndex: 2, explanation: '९ + ५ = १४ होता है।' },
    { question: 'भारत का राष्ट्रीय पशु कौन सा है?', options: ['बाघ (Tiger)', 'शेर (Lion)', 'हाथी (Elephant)', 'हिरण (Deer)'], correctIndex: 0, explanation: 'भारत का राष्ट्रीय पशु बाघ है।' },
    { question: 'हम अपनी आँखों से क्या करते हैं?', options: ['सुनते हैं', 'सूँघते हैं', 'चखते हैं', 'देखते हैं'], correctIndex: 3, explanation: 'आँखें देखने की ज्ञानेंद्रिय हैं।' },
    { question: 'सूर्य किस दिशा से उगता है?', options: ['पश्चिम (West)', 'पूर्व (East)', 'उत्तर (North)', 'दक्षिण (South)'], correctIndex: 1, explanation: 'सूर्य पूर्व दिशा से उदित होता है।' },
    { question: 'एक त्रिभुज (Triangle) में कितनी भुजाएँ होती हैं?', options: ['4', '2', '3', '5'], correctIndex: 2, explanation: 'त्रिभुज में ३ भुजाएँ होती हैं।' },
    { question: 'भारत की राजधानी कौन सी है?', options: ['मुंबई', 'नई दिल्ली', 'कोलकाता', 'चेन्नई'], correctIndex: 1, explanation: 'भारत की राजधानी नई दिल्ली है।' },
    { question: 'अंग्रेजी वर्णमाला में कुल कितने अक्षर (Letters) होते हैं?', options: ['20', '30', '24', '26'], correctIndex: 3, explanation: 'अंग्रेजी वर्णमाला में २६ अक्षर होते हैं।' },
    { question: '"दिन" शब्द का विलोम (उल्टा) शब्द क्या है?', options: ['रात', 'सुबह', 'शाम', 'दोपहर'], correctIndex: 0, explanation: 'दिन का विलोम शब्द रात होता है।' },
    { question: 'दूध का रंग कैसा होता है?', options: ['लाल', 'नीला', 'सफेद', 'पीला'], correctIndex: 2, explanation: 'दूध का रंग सफेद होता है।' }
  ],

  // Middle (Class 5 - 7) English & Semi-English
  middleEng: [
    { question: 'What is the smallest prime number?', options: ['1', '2', '3', '0'], correctIndex: 1, explanation: '2 is the only even prime number and the smallest prime.' },
    { question: 'Which gas do plants absorb during Photosynthesis?', options: ['Carbon Dioxide (CO₂)', 'Oxygen (O₂)', 'Nitrogen (N₂)', 'Hydrogen (H₂)'], correctIndex: 0, explanation: 'Plants absorb Carbon Dioxide from air and release Oxygen.' },
    { question: 'Find the perimeter of a rectangle with length 8 cm and breadth 5 cm:', options: ['40 cm', '13 cm', '26 cm', '30 cm'], correctIndex: 2, explanation: 'Perimeter = 2 × (Length + Breadth) = 2 × (8 + 5) = 26 cm.' },
    { question: 'Who is known as the Father of the Indian Constitution?', options: ['Mahatma Gandhi', 'Jawaharlal Nehru', 'Sardar Patel', 'Dr. B.R. Ambedkar'], correctIndex: 3, explanation: 'Dr. B.R. Ambedkar was the Chairman of the Drafting Committee.' },
    { question: 'What is the plural form of the word "Child"?', options: ['Children', 'Childs', 'Childrens', 'Childies'], correctIndex: 0, explanation: 'Child has an irregular plural form: Children.' },
    { question: 'Which organ pumps blood throughout the human body?', options: ['Lungs', 'Heart', 'Kidneys', 'Liver'], correctIndex: 1, explanation: 'The heart is the muscular pumping organ of the circulatory system.' },
    { question: 'Solve: 125 ÷ 5 + 10 = ?', options: ['25', '15', '35', '45'], correctIndex: 2, explanation: 'BODMAS rule: 125 ÷ 5 = 25; 25 + 10 = 35.' },
    { question: 'How many sides does a Hexagon have?', options: ['5 sides', '8 sides', '7 sides', '6 sides'], correctIndex: 3, explanation: 'A hexagon is a 6-sided polygon.' },
    { question: 'What is the boiling point of pure water at sea level?', options: ['100° C', '0° C', '50° C', '212° C'], correctIndex: 0, explanation: 'Water boils at 100° Celsius.' },
    { question: 'Which state in India has the longest coastline?', options: ['Maharashtra', 'Gujarat', 'Tamil Nadu', 'Kerala'], correctIndex: 1, explanation: 'Gujarat has the longest coastline of ~1600 km in India.' }
  ],

  // Middle (Class 5 - 7) Hindi Medium
  middleHindi: [
    { question: 'सबसे छोटी अभाज्य संख्या (Prime Number) कौन सी है?', options: ['1', '2', '3', '0'], correctIndex: 1, explanation: '२ सबसे छोटी अभाज्य संख्या है।' },
    { question: 'प्रकाश संश्लेषण (Photosynthesis) के दौरान पौधे कौन सी गैस ग्रहण करते हैं?', options: ['कार्बन डाइऑक्साइड (CO₂)', 'ऑक्सीजन (O₂)', 'नाइट्रोजन (N₂)', 'हाइड्रोजन (H₂)'], correctIndex: 0, explanation: 'पौधे कार्बन डाइऑक्साइड ग्रहण करते हैं और ऑक्सीजन छोड़ते हैं।' },
    { question: '८ सेमी लंबाई और ५ सेमी चौड़ाई वाले आयत की परिमिति (Perimeter) क्या होगी?', options: ['40 सेमी', '13 सेमी', '26 सेमी', '30 सेमी'], correctIndex: 2, explanation: 'परिमिति = २ × (लंबाई + चौड़ाई) = २ × (८ + ५) = २६ सेमी।' },
    { question: 'भारतीय संविधान के जनक (Father of Indian Constitution) के रूप में किसे जाना जाता है?', options: ['महात्मा गांधी', 'जवाहरलाल नेहरू', 'सरदार पटेल', 'डॉ. बी.आर. आंबेडकर'], correctIndex: 3, explanation: 'डॉ. बाबासाहेब आंबेडकर प्रारूप समिति के अध्यक्ष थे।' },
    { question: 'सौरमंडल (Solar System) का सबसे बड़ा ग्रह कौन सा है?', options: ['बृहस्पति (Jupiter)', 'पृथ्वी (Earth)', 'मंगल (Mars)', 'शनिवार (Saturn)'], correctIndex: 0, explanation: 'बृहस्पति सौरमंडल का सबसे बड़ा ग्रह है।' },
    { question: 'मानव शरीर में रक्त को पंप करने वाला अंग कौन सा है?', options: ['फेफड़े', 'हृदय (Heart)', 'गुर्दे', 'यकृत'], correctIndex: 1, explanation: 'हृदय शरीर में रक्त संचार का मुख्य पंपिंग अंग है।' },
    { question: 'हल करें: १२५ ÷ ५ + १० = ?', options: ['25', '15', '35', '45'], correctIndex: 2, explanation: '१२५ ÷ ५ = २५; २५ + १० = ३५।' },
    { question: 'षट्भुज (Hexagon) में कितनी भुजाएँ होती हैं?', options: ['5', '8', '7', '6'], correctIndex: 3, explanation: 'षट्भुज में ६ भुजाएँ होती हैं।' },
    { question: 'समुद्र तल पर शुद्ध जल का क्वथनांक (Boiling Point) कितना होता है?', options: ['100° C', '0° C', '50° C', '200° C'], correctIndex: 0, explanation: 'जल का क्वथनांक १००° सेल्सियस होता है।' },
    { question: 'भारत में सबसे लंबी तटरेखा (Coastline) वाला राज्य कौन सा है?', options: ['महाराष्ट्र', 'गुजरात', 'तमिलनाडु', 'केरल'], correctIndex: 1, explanation: 'गुजरात राज्य की तटरेखा सबसे लंबी है।' }
  ],

  // High School (Class 8 - 10) English & Semi-English
  highEng: [
    { question: 'What is the sum of the roots of a quadratic equation ax² + bx + c = 0?', options: ['c/a', '-b/a', 'b/a', '-c/a'], correctIndex: 1, explanation: 'Sum of roots α + β = -b/a.' },
    { question: 'Gravitational acceleration (g) at the center of the Earth is:', options: ['9.8 m/s²', '9.83 m/s²', 'Zero (0 m/s²)', 'Infinite'], correctIndex: 2, explanation: 'At the center of Earth, mass attraction cancels, so g = 0.' },
    { question: 'Which law states that the angle of incidence is equal to the angle of reflection?', options: ['First Law of Reflection', 'Second Law of Optics', 'Snell’s Law', 'Law of Refraction'], correctIndex: 0, explanation: 'First law of reflection states ∠i = ∠r.' },
    { question: 'Chemical formula for Rust (Hydrated Iron Oxide):', options: ['FeSO₄', 'FeCl₃', 'FeO', 'Fe₂O₃·xH₂O'], correctIndex: 3, explanation: 'Rust formula is Fe₂O₃·xH₂O.' },
    { question: 'Who wrote the famous book "Gulamgiri" in 1873?', options: ['Dr. B.R. Ambedkar', 'Mahatma Jyotirao Phule', 'Lokmanya Tilak', 'Chhatrapati Shahu Maharaj'], correctIndex: 1, explanation: 'Mahatma Jyotirao Phule authored "Gulamgiri".' },
    { question: 'SI unit of Electric Power is:', options: ['Joule (J)', 'Volt (V)', 'Watt (W)', 'Ampere (A)'], correctIndex: 2, explanation: 'Electric power P = VI is measured in Watts (W).' },
    { question: 'Find the 10th term of AP: 2, 7, 12, 17...', options: ['47', '52', '42', '50'], correctIndex: 0, explanation: 'a = 2, d = 5. t₁₀ = 2 + 9(5) = 47.' },
    { question: 'Escape velocity on Earth’s surface is approximately:', options: ['9.8 km/s', '11.2 km/s', '7.9 km/s', '15 km/s'], correctIndex: 1, explanation: 'Escape velocity is Vesc ≈ 11.2 km/s.' },
    { question: 'Which metal is extracted from Bauxite ore?', options: ['Iron (Fe)', 'Copper (Cu)', 'Aluminium (Al)', 'Zinc (Zn)'], correctIndex: 2, explanation: 'Bauxite is the principal ore of Aluminium.' },
    { question: 'What is the value of Sin 90° + Cos 0°?', options: ['1', '0', '1.5', '2'], correctIndex: 3, explanation: 'Sin 90° = 1, Cos 0° = 1. 1 + 1 = 2.' }
  ],

  // High School (Class 8 - 10) Hindi Medium
  highHindi: [
    { question: 'द्विघात समीकरण ax² + bx + c = 0 का विविक्तकर (Discriminant Δ) क्या होता है?', options: ['b² + 4ac', 'b² - 4ac', '4ac - b²', 'a² - 4bc'], correctIndex: 1, explanation: 'विविक्तकर Δ = b² - 4ac होता है।' },
    { question: 'पृथ्वी के केंद्र पर गुरुत्वीय त्वरण (g) का मान कितना होता है?', options: ['9.8 m/s²', '9.83 m/s²', 'शून्य (0 m/s²)', 'अनंत'], correctIndex: 2, explanation: 'पृथ्वी के केंद्र पर g = 0 होता है।' },
    { question: 'प्रकाश के परावर्तन का पहला नियम क्या दर्शाता है?', options: ['आपतन कोण = परावर्तन कोण (∠i = ∠r)', 'अपवर्तन कोण = 90°', 'स्नेल का नियम', 'आवृत्ति नियम'], correctIndex: 0, explanation: 'परावर्तन के नियम अनुसार ∠i = ∠r।' },
    { question: 'मानव शरीर में रक्तचाप (Blood Pressure) मापने वाले उपकरण का नाम क्या है?', options: ['स्टेथोस्कोप', 'बैरोमीटर', 'थर्मामीटर', 'स्फ़िग्मोमैनोमीटर'], correctIndex: 3, explanation: 'रक्तचाप स्फ़िग्मोमैनोमीटर से मापा जाता है।' },
    { question: 'महाराष्ट्र बोर्ड इतिहास अनुसार "सत्यशोधक समाज" की स्थापना किसने की थी?', options: ['लोकमान्य तिलक', 'महात्मा ज्योतिराव फुले', 'डॉ. बाबासाहेब आंबेडकर', 'सावरकर'], correctIndex: 1, explanation: 'महात्मा ज्योतिराव फुले ने सत्यशोधक समाज की स्थापना की थी।' },
    { question: 'विद्युत धारा (Electric Current) की SI इकाई क्या है?', options: ['वोल्ट (Volt)', 'ओम (Ohm)', 'एम्पीयर (Ampere)', 'वाट (Watt)'], correctIndex: 2, explanation: 'विद्युत धारा की इकाई एम्पीयर (A) है।' },
    { question: 'वृत्त की सबसे बड़ी जीवा (Longest Chord) को क्या कहा जाता है?', options: ['व्यास (Diameter)', 'त्रिज्या (Radius)', 'चाप (Arc)', 'स्पर्शरेखा'], correctIndex: 0, explanation: 'वृत्त का व्यास सबसे बड़ी जीवा होती है।' },
    { question: 'पृथ्वी की सतह पर पलायन वेग (Escape Velocity) लगभग कितना होता है?', options: ['9.8 किमी/से', '11.2 किमी/से', '7.9 किमी/से', '15 किमी/से'], correctIndex: 1, explanation: 'पलायन वेग लगभग ११.२ किमी/सेकंड होता है।' },
    { question: 'बॉक्साइट (Bauxite) अयस्क से किस धातु का निष्कर्षण किया जाता है?', options: ['लोहा (Fe)', 'तांबा (Cu)', 'एल्युमिनियम (Al)', 'जस्ता (Zn)'], correctIndex: 2, explanation: 'बॉक्साइट एल्युमिनियम का मुख्य अयस्क है।' },
    { question: 'Sin 90° + Cos 0° का मान क्या होगा?', options: ['1', '0', '1.5', '2'], correctIndex: 3, explanation: 'Sin 90° = 1, Cos 0° = 1. 1 + 1 = 2.' }
  ]
};

// Build quiz lookup map for class 1 to 10 across English, Semi-English, and Hindi
export const quizData = {};

['english', 'semi-english', 'hindi'].forEach((med) => {
  const isHindi = med === 'hindi';
  for (let std = 1; std <= 10; std++) {
    const key = `quiz-${med}-${std}`;
    let questionsPool = [];

    if (std <= 4) {
      questionsPool = isHindi ? sampleQuestionPools.primaryHindi : sampleQuestionPools.primaryEng;
    } else if (std <= 7) {
      questionsPool = isHindi ? sampleQuestionPools.middleHindi : sampleQuestionPools.middleEng;
    } else {
      questionsPool = isHindi ? sampleQuestionPools.highHindi : sampleQuestionPools.highEng;
    }

    quizData[key] = questionsPool;
  }
});
