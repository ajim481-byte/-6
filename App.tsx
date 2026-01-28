
import React, { useState, useCallback, useMemo } from 'react';
import { PersonalityType } from './types';
import { QUESTIONS, RESULTS } from './constants';
import LandingPage from './components/LandingPage';
import QuestionCard from './components/QuestionCard';
import ResultView from './components/ResultView';
import ProgressBar from './components/ProgressBar';

const App: React.FC = () => {
  const [step, setStep] = useState<'landing' | 'quiz' | 'result'>('landing');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);

  const handleStart = () => {
    setStep('quiz');
    setCurrentQuestionIndex(0);
    setAnswers([]);
  };

  const handleAnswer = (type: PersonalityType) => {
    const newAnswers = [...answers, type];
    setAnswers(newAnswers);
    
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setStep('result');
    }
  };

  const finalResult = useMemo(() => {
    if (step !== 'result') return null;
    
    const counts: Record<PersonalityType, number> = { A: 0, B: 0, C: 0, D: 0 };
    answers.forEach(a => counts[a]++);
    
    let maxType: PersonalityType = 'A';
    let maxCount = -1;
    
    (['A', 'B', 'C', 'D'] as PersonalityType[]).forEach(type => {
      if (counts[type] > maxCount) {
        maxCount = counts[type];
        maxType = type;
      }
    });
    
    return maxType;
  }, [step, answers]);

  const handleRestart = () => {
    setStep('landing');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#f2f6f1] text-[#2c3e2d] selection:bg-green-200">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-green-100 flex flex-col">
        {step === 'landing' && <LandingPage onStart={handleStart} />}
        
        {step === 'quiz' && (
          <div className="p-6 flex flex-col h-full min-h-[500px]">
            <ProgressBar 
              current={currentQuestionIndex + 1} 
              total={QUESTIONS.length} 
            />
            <QuestionCard 
              question={QUESTIONS[currentQuestionIndex]} 
              onSelect={handleAnswer} 
            />
            <div className="mt-auto text-center text-xs text-gray-400 pt-4">
              {currentQuestionIndex + 1} / {QUESTIONS.length}
            </div>
          </div>
        )}
        
        {step === 'result' && finalResult && (
          <ResultView 
            type={finalResult} 
            content={RESULTS[finalResult]} 
            onRestart={handleRestart} 
          />
        )}
      </div>
      
      <footer className="mt-8 text-sm text-gray-500 opacity-60">
        © 2024 동화 속 숲에서의 하루
      </footer>
    </div>
  );
};

export default App;
