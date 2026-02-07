import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { QuizQuestion } from '../types';
import ProgressHeader from '../components/ProgressHeader';
import AnswerOptionButton from '../components/AnswerOptionButton';
import CelebrationOverlay from '../components/CelebrationOverlay';
import SparkleBurst from '../components/SparkleBurst';

interface QuizScreenProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (selectedOption: string) => void;
}

export default function QuizScreen({
  question,
  questionNumber,
  totalQuestions,
  onAnswer
}: QuizScreenProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showSparkle, setShowSparkle] = useState(false);
  const celebrationTimeoutRef = useRef<number | null>(null);
  const sparkleTimeoutRef = useRef<number | null>(null);

  // Reset state when question changes
  useEffect(() => {
    setSelectedOption(null);
    setShowCelebration(false);
    setShowSparkle(false);
    
    // Clear any pending timeouts
    if (celebrationTimeoutRef.current !== null) {
      clearTimeout(celebrationTimeoutRef.current);
      celebrationTimeoutRef.current = null;
    }
    if (sparkleTimeoutRef.current !== null) {
      clearTimeout(sparkleTimeoutRef.current);
      sparkleTimeoutRef.current = null;
    }
  }, [question.id]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (celebrationTimeoutRef.current !== null) {
        clearTimeout(celebrationTimeoutRef.current);
      }
      if (sparkleTimeoutRef.current !== null) {
        clearTimeout(sparkleTimeoutRef.current);
      }
    };
  }, []);

  const handleOptionClick = (option: string) => {
    if (selectedOption) return; // Prevent multiple selections
    
    setSelectedOption(option);
    const isCorrect = option === question.correctAnswer;
    
    if (isCorrect) {
      setShowCelebration(true);
      celebrationTimeoutRef.current = window.setTimeout(() => {
        setShowCelebration(false);
        celebrationTimeoutRef.current = null;
      }, 1400);
    }
    
    // Special sparkle for Q4 "Everything"
    if (option === 'Everything') {
      setShowSparkle(true);
      sparkleTimeoutRef.current = window.setTimeout(() => {
        setShowSparkle(false);
        sparkleTimeoutRef.current = null;
      }, 1400);
    }
    
    onAnswer(option);
  };

  return (
    <div className="animate-fade-in" key={question.id}>
      <Card className="bg-white/95 backdrop-blur-sm p-6 md:p-10 rounded-3xl shadow-2xl border-4 border-white/50">
        <ProgressHeader current={questionNumber} total={totalQuestions} />
        
        <h2 className="text-2xl md:text-3xl font-bold text-valentine-dark mb-8 text-center">
          {question.question}
        </h2>
        
        <div className="space-y-4">
          {question.options.map((option, index) => (
            <AnswerOptionButton
              key={index}
              option={option}
              isSelected={selectedOption === option}
              isCorrect={selectedOption === option && option === question.correctAnswer}
              isIncorrect={selectedOption === option && option !== question.correctAnswer}
              disabled={selectedOption !== null}
              onClick={() => handleOptionClick(option)}
            />
          ))}
        </div>
      </Card>
      
      {showCelebration && <CelebrationOverlay />}
      {showSparkle && <SparkleBurst />}
    </div>
  );
}
