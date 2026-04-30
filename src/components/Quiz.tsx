import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { quizData } from '../quizData';
import { CheckCircle, XCircle, Award, RotateCcw, ChevronRight } from 'lucide-react';

export default function Quiz() {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const currentQuestion = quizData[currentQuestionIdx];

  const handleAnswerSelect = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
    if (index === currentQuestion.correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIdx < quizData.length - 1) {
      setCurrentQuestionIdx(idx => idx + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizComplete(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizComplete(false);
  };

  if (quizComplete) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl mx-auto p-12 bg-white rounded-3xl border border-[#1A1A1A]/10 text-center space-y-8 shadow-sm"
      >
        <div className="w-24 h-24 bg-[#F0FDF4] text-[#16A34A] rounded-full flex items-center justify-center mx-auto mb-6">
          <Award className="w-12 h-12" />
        </div>
        <div className="space-y-4">
          <h2 className="text-4xl font-bold tracking-tight">Assessment Complete</h2>
          <p className="text-[#6B7280] text-lg">You scored {score} out of {quizData.length}</p>
          <div className="w-full bg-[#F3F4F6] rounded-full h-4 mt-6 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(score / quizData.length) * 100}%` }}
              className="bg-[#1A1A1A] h-full"
            />
          </div>
        </div>
        <button 
          onClick={restartQuiz}
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#1A1A1A] text-white rounded-full font-bold hover:bg-[#374151] transition-colors"
        >
          <RotateCcw className="w-5 h-5" /> Retake Assessment
        </button>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div className="text-sm font-mono tracking-widest uppercase opacity-50">
          Question {currentQuestionIdx + 1} of {quizData.length}
        </div>
        <div className="text-sm font-bold bg-white px-4 py-2 rounded-full border border-[#1A1A1A]/10 shadow-sm">
          Score: {score}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIdx}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-[#1A1A1A]/10"
        >
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-8 leading-tight">
            {currentQuestion.question}
          </h3>

          <div className="space-y-4">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedAnswer === idx;
              const isCorrect = idx === currentQuestion.correctAnswer;
              
              let boxClasses = "p-6 rounded-2xl border-2 transition-all flex items-center justify-between cursor-pointer w-full text-left font-medium text-lg";
              
              if (selectedAnswer === null) {
                boxClasses += " border-[#E5E7EB] hover:border-[#1A1A1A] bg-white";
              } else {
                if (isCorrect) {
                  boxClasses += " border-[#16A34A] bg-[#16A34A]/5 text-[#16A34A]";
                } else if (isSelected) {
                  boxClasses += " border-[#EF4444] bg-[#EF4444]/5 text-[#EF4444]";
                } else {
                  boxClasses += " border-[#E5E7EB] bg-[#F9FAFB] opacity-50 cursor-not-allowed";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(idx)}
                  disabled={selectedAnswer !== null}
                  className={boxClasses}
                >
                  <span>{option}</span>
                  {selectedAnswer !== null && isCorrect && <CheckCircle className="w-6 h-6 text-[#16A34A]" />}
                  {selectedAnswer === idx && !isCorrect && <XCircle className="w-6 h-6 text-[#EF4444]" />}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 32 }}
                className="overflow-hidden"
              >
                <div className="p-6 bg-[#F8FAFC] border border-[#BFDBFE] rounded-2xl">
                  <div className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-[#1E40AF] mb-2">Explanation</div>
                  <p className="text-[#1E3A8A] leading-relaxed">{currentQuestion.explanation}</p>
                </div>
                <div className="mt-8 flex justify-end">
                  <button 
                    onClick={nextQuestion}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-[#1A1A1A] text-white rounded-full font-bold hover:bg-[#374151] transition-colors"
                  >
                    {currentQuestionIdx === quizData.length - 1 ? 'Finish' : 'Next Question'}
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
