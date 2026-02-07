import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';

interface AnswerOptionButtonProps {
  option: string;
  isSelected: boolean;
  isCorrect: boolean;
  isIncorrect: boolean;
  disabled: boolean;
  onClick: () => void;
}

export default function AnswerOptionButton({
  option,
  isSelected,
  isCorrect,
  isIncorrect,
  disabled,
  onClick
}: AnswerOptionButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full p-6 text-lg font-semibold rounded-2xl transition-all duration-300
        ${!isSelected && !disabled ? 'bg-white hover:bg-valentine-light hover:scale-102 hover:shadow-lg border-2 border-valentine-accent/30 text-valentine-dark' : ''}
        ${isSelected && isCorrect ? 'bg-green-100 border-2 border-green-500 text-green-800 scale-102' : ''}
        ${isSelected && isIncorrect ? 'bg-red-100 border-2 border-red-500 text-red-800' : ''}
        ${disabled && !isSelected ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <span className="flex items-center justify-between w-full">
        <span>{option}</span>
        {isCorrect && <Check className="ml-2" size={24} />}
        {isIncorrect && <X className="ml-2" size={24} />}
      </span>
    </Button>
  );
}
