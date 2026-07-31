// Courses dataset covering Class 1 through 10 for English, Semi-English, and Hindi Mediums

const generateClassesForMedium = (medium, mediumBadgeColor) => {
  const isHindi = medium === 'Hindi';
  const isSemi = medium === 'Semi-English';

  const classList = [];

  for (let std = 1; std <= 10; std++) {
    let title = `${std}${getOrdinalSuffix(std)} Standard Batch (${medium} Medium)`;
    if (std === 10) {
      title = isHindi
        ? `10वीं कक्षा (SSC बोर्ड) बैच (${medium} माध्यम)`
        : `10th SSC Board Batch (${medium} Medium)`;
    }

    let subjects = [];
    if (std <= 4) {
      subjects = isHindi
        ? ['हिंदी भाषा व सुलेख', 'गणित (बुनियादी अंकगणित)', 'पर्यावरण अध्ययन (EVS)', 'अंग्रेजी अक्षरज्ञान']
        : ['Basic Mathematics', 'English Reading & Grammar', 'Environmental Studies (EVS)', 'General Knowledge'];
    } else if (std <= 7) {
      subjects = isHindi
        ? ['गणित', 'विज्ञान', 'हिंदी', 'सामाजिक शास्त्र', 'अंग्रेजी']
        : isSemi
        ? ['Mathematics (English)', 'Science (English)', 'Social Studies (Marathi)', 'English & Hindi']
        : ['Mathematics', 'General Science', 'English Higher', 'Social Sciences', 'Hindi / Marathi'];
    } else {
      subjects = isHindi
        ? ['गणित (बीजगणित व भूमिती)', 'विज्ञान आणि तंत्रज्ञान', 'हिंदी (लोकभारती)', 'सामाजिक शास्त्रे', 'इंग्रजी']
        : isSemi
        ? ['Mathematics (In English)', 'Science & Tech (In English)', 'Social Sciences', 'English', 'Marathi']
        : ['Mathematics (Algebra & Geometry)', 'Science & Tech (Part I & II)', 'English Higher Level', 'Social Sciences', 'Hindi / Marathi'];
    }

    let quizKey = `quiz-${medium.toLowerCase().replace(' ', '-')}-${std}`;

    classList.push({
      id: `class-${std}-${medium.toLowerCase().replace(/\s+/g, '-')}`,
      stdNumber: std,
      grade: `Class ${std}`,
      title: title,
      medium: medium,
      mediumBadgeColor: mediumBadgeColor,
      quizId: quizKey,
      subjects: subjects,
      schedule: std <= 4 ? 'Mon to Fri (Evening: 4:00 PM - 5:30 PM)' : std <= 7 ? 'Mon to Sat (Evening: 4:30 PM - 6:30 PM)' : 'Mon to Sat (Morning: 7:00 AM - 9:30 AM | Evening: 5:00 PM - 7:30 PM)',
      batchSize: 'Max 25 Students',
      highlights: [
        std === 10 ? '5 Complete Board Pattern Prelim Exams' : 'Weekly Chapter Tests & Concept Assessments',
        isSemi ? 'Special Scientific & Math Terminology Bridge (Marathi to English)' : 'Point-wise Printed & Digital Easy Notes',
        'Small Batch Size with Individual Care & Monthly PTM'
      ],
      isPopular: std === 10 || std === 8 || std === 5
    });
  }

  return classList;
};

function getOrdinalSuffix(i) {
  var j = i % 10, k = i % 100;
  if (j === 1 && k !== 11) return "st";
  if (j === 2 && k !== 12) return "nd";
  if (j === 3 && k !== 13) return "rd";
  return "th";
}

export const coursesData = [
  ...generateClassesForMedium('English', 'bg-blue-100 text-blue-800 border-blue-200'),
  ...generateClassesForMedium('Semi-English', 'bg-amber-100 text-amber-900 border-amber-300'),
  ...generateClassesForMedium('Hindi', 'bg-emerald-100 text-emerald-900 border-emerald-300')
];
