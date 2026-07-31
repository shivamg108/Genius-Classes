import React, { useState, useEffect } from 'react';
import { X, HelpCircle, CheckCircle2, XCircle, Award, RotateCcw, ArrowRight, ArrowLeft, Sparkles, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { quizData } from '../data/quizData';

// Helper function to shuffle options and track updated correctIndex
function prepareShuffledQuestions(rawQuestions) {
  if (!rawQuestions) return [];
  
  return rawQuestions.map((q) => {
    // Create array of option objects with original index and text
    const originalOptions = q.options.map((optText, idx) => ({
      text: optText,
      isCorrect: idx === q.correctIndex,
    }));

    // Shuffle options using Fisher-Yates algorithm
    const shuffled = [...originalOptions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Find new correctIndex
    const newCorrectIndex = shuffled.findIndex((item) => item.isCorrect);
    const newOptionTexts = shuffled.map((item) => item.text);

    return {
      ...q,
      options: newOptionTexts,
      correctIndex: newCorrectIndex,
    };
  });
}

export default function QuizModal({ isOpen, course, onClose, onBookDemoForCourse }) {
  if (!isOpen || !course) return null;

  const rawQuestions = quizData[course.quizId] || quizData['quiz-english-10'] || quizData['quiz-english-1'];
  
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [showExplanations, setShowExplanations] = useState(false);

  // Prepare randomized questions whenever course changes or modal opens
  useEffect(() => {
    if (rawQuestions) {
      setQuestions(prepareShuffledQuestions(rawQuestions));
    }
    setCurrentIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
    setShowExplanations(false);
  }, [course]);

  const totalQuestions = questions.length;
  if (totalQuestions === 0) return null;

  const currentQuestion = questions[currentIndex];
  const selectedOption = selectedAnswers[currentIndex];

  const handleSelectOption = (optionIndex) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleRestart = () => {
    if (rawQuestions) {
      setQuestions(prepareShuffledQuestions(rawQuestions));
    }
    setCurrentIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
    setShowExplanations(false);
  };

  // Calculate final score
  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        score += 1;
      }
    });
    return score;
  };

  const finalScore = calculateScore();
  const percentage = Math.round((finalScore / totalQuestions) * 100);

  const isHindiMedium = course.medium === 'Hindi';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="relative max-w-2xl w-full bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden my-6 text-white max-h-[90vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-[#0F2C59] via-[#0A1E3F] to-slate-900 p-6 border-b border-slate-700 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center font-bold shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-extrabold text-amber-400 font-outfit uppercase">
                  {isHindiMedium ? 'अभ्यास प्रश्नोत्तरी' : 'Practice Concept Test'}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${course.mediumBadgeColor}`}>
                  {course.medium} Medium
                </span>
              </div>
              <h3 className="text-lg font-bold font-outfit text-white">
                {course.grade} - {course.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white bg-slate-800/80 p-2 rounded-full border border-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Body */}
        {!showResults ? (
          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            
            {/* Progress Bar */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
                <span>
                  {isHindiMedium ? `प्रश्न ${currentIndex + 1} कुल ${totalQuestions} में से` : `Question ${currentIndex + 1} of ${totalQuestions}`}
                </span>
                <span className="text-amber-400 font-mono">
                  {Math.round(((currentIndex + 1) / totalQuestions) * 100)}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-400 transition-all duration-300 rounded-full"
                  style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Question Text */}
            <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 shadow-inner">
              <h4 className="text-base sm:text-lg font-bold font-outfit text-white leading-relaxed">
                Q{currentIndex + 1}. {currentQuestion.question}
              </h4>
            </div>

            {/* Options List: 2 OPTIONS PER ROW LAYOUT (grid grid-cols-1 sm:grid-cols-2 gap-3) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestion.options.map((optionText, optIdx) => {
                const isSelected = selectedOption === optIdx;
                const optionLabel = String.fromCharCode(65 + optIdx); // A, B, C, D

                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full text-left p-3.5 rounded-xl font-medium text-xs sm:text-sm transition-all flex items-center justify-between border ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-md ring-1 ring-amber-400'
                        : 'bg-slate-800 hover:bg-slate-700/80 border-slate-700 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-slate-700 text-slate-300 border-slate-600'
                        }`}
                      >
                        {optionLabel}
                      </span>
                      <span className="truncate">{optionText}</span>
                    </div>

                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 ml-1" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Footer Nav Controls */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                  currentIndex === 0
                    ? 'opacity-40 cursor-not-allowed bg-slate-800 text-slate-500 border-slate-700'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{isHindiMedium ? 'पिछला' : 'Previous'}</span>
              </button>

              <button
                onClick={handleNext}
                disabled={selectedOption === undefined}
                className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 shadow-lg ${
                  selectedOption === undefined
                    ? 'opacity-50 cursor-not-allowed bg-slate-800 text-slate-500 border border-slate-700'
                    : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-amber-500/20'
                }`}
              >
                <span>
                  {currentIndex === totalQuestions - 1
                    ? isHindiMedium ? 'परिणाम देखें' : 'Submit & View Score'
                    : isHindiMedium ? 'अगला प्रश्न' : 'Next Question'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        ) : (
          /* Final Results Screen: Shown AFTER Submit */
          <div className="p-6 sm:p-8 text-center space-y-6 overflow-y-auto flex-1 animate-fadeIn">
            
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/20 border-4 border-amber-300">
              <Award className="w-10 h-10" />
            </div>

            <div>
              <span className="bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30 uppercase">
                {isHindiMedium ? 'परीक्षण परिणाम' : 'Quiz Performance Summary'}
              </span>
              <h3 className="text-3xl font-extrabold font-outfit text-white mt-3">
                {percentage >= 80
                  ? isHindiMedium ? 'शानदार प्रदर्शन!' : 'Outstanding Knowledge!'
                  : percentage >= 50
                  ? isHindiMedium ? 'अच्छा प्रयास!' : 'Good Performance!'
                  : isHindiMedium ? 'अभ्यास की आवश्यकता' : 'Needs Concept Building'}
              </h3>
            </div>

            {/* Score Card Banner */}
            <div className="bg-slate-800/90 border border-slate-700 p-6 rounded-2xl max-w-sm mx-auto shadow-inner">
              <div className="text-xs text-slate-400 font-bold uppercase">{isHindiMedium ? 'आपका प्राप्तांक' : 'Your Quiz Score'}</div>
              <div className="text-5xl font-black text-amber-400 font-outfit mt-1">
                {finalScore} <span className="text-2xl text-slate-400 font-normal">/ {totalQuestions}</span>
              </div>
              <div className="mt-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 py-1 rounded border border-emerald-500/30">
                {percentage}% Score Rating
              </div>
            </div>

            <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              {percentage >= 80
                ? isHindiMedium
                  ? 'आपकी बुनियादी अवधारणाएँ बहुत मजबूत हैं! जीनियस क्लासेज में ९५%+ अंक प्राप्त करने के लिए आज ही निःशुल्क डेमो क्लास बुक करें।'
                  : 'Your academic fundamentals are very strong! Book a Free Demo Class to experience Genius Classes 95%+ board mastery techniques.'
                : isHindiMedium
                  ? 'जीनियस क्लासेज के विशेषज्ञ शिक्षकों के साथ भाषा व कठिन विषयों को सरल समझ में बदलें। ३ दिनों की मुफ़्त डेमो क्लास प्राप्त करें।'
                  : 'With Genius Classes small batch mentoring and easy notes, you can easily boost your marks in board exams!'}
            </p>

            {/* Toggle Explanations Button (Shown AFTER Submit) */}
            <div className="pt-2">
              <button
                onClick={() => setShowExplanations(!showExplanations)}
                className="w-full bg-slate-800/90 hover:bg-slate-800 text-amber-300 font-bold text-xs py-3 px-4 rounded-xl border border-amber-500/40 transition-all flex items-center justify-between shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>
                    {isHindiMedium
                      ? showExplanations ? 'संकल्पना स्पष्टीकरण छिपाएँ' : 'सभी प्रश्नों का संकल्पना स्पष्टीकरण देखें'
                      : showExplanations ? 'Hide Concept Explanations' : 'View Concept Explanations & Answer Key 📖'}
                  </span>
                </div>
                {showExplanations ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {/* Explanations List (Visible AFTER Submit when toggled or expanded) */}
              {showExplanations && (
                <div className="mt-4 space-y-4 text-left border-t border-slate-700/80 pt-4">
                  {questions.map((q, qIdx) => {
                    const userChoice = selectedAnswers[qIdx];
                    const isUserCorrect = userChoice === q.correctIndex;

                    return (
                      <div
                        key={qIdx}
                        className={`p-4 rounded-xl border text-xs space-y-2 ${
                          isUserCorrect
                            ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-100'
                            : 'bg-red-950/20 border-red-500/40 text-red-100'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 font-bold text-sm text-white">
                          <span>Q{qIdx + 1}. {q.question}</span>
                          {isUserCorrect ? (
                            <span className="bg-emerald-500/20 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-500/40 flex items-center gap-1 shrink-0">
                              <CheckCircle2 className="w-3 h-3" /> Correct
                            </span>
                          ) : (
                            <span className="bg-red-500/20 text-red-400 text-[10px] px-2 py-0.5 rounded border border-red-500/40 flex items-center gap-1 shrink-0">
                              <XCircle className="w-3 h-3" /> Incorrect
                            </span>
                          )}
                        </div>

                        <div className="space-y-1 text-slate-300">
                          <div>
                            <strong>Your Answer:</strong>{' '}
                            {userChoice !== undefined ? (
                              <span className={isUserCorrect ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                                {q.options[userChoice]}
                              </span>
                            ) : (
                              <span className="italic text-slate-500">Not answered</span>
                            )}
                          </div>
                          {!isUserCorrect && (
                            <div>
                              <strong>Correct Answer:</strong>{' '}
                              <span className="text-emerald-400 font-bold">{q.options[q.correctIndex]}</span>
                            </div>
                          )}
                        </div>

                        {/* Concept Explanation Box AFTER Submit */}
                        <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-700/80 text-blue-200 mt-2">
                          <strong className="text-amber-400 block mb-0.5">
                            {isHindiMedium ? 'संकल्पना स्पष्टीकरण (Concept Explanation):' : 'Concept Explanation:'}
                          </strong>
                          <span>{q.explanation}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleRestart}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 border border-slate-700"
              >
                <RotateCcw className="w-4 h-4 text-amber-400" />
                <span>{isHindiMedium ? 'पुनः प्रयास करें' : 'Retake Practice Quiz'}</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onBookDemoForCourse(course);
                }}
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <BookOpen className="w-4 h-4" />
                <span>Book Free Demo for {course.grade}</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
