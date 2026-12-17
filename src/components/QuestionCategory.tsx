import { QUESTION_CATEGORIES } from '../services/aiService';

interface QuestionCategoryProps {
  value: string;
  onChange: (id: string) => void;
}

export default function QuestionCategory({ value, onChange }: QuestionCategoryProps) {
  return (
    <fieldset className="@container min-w-0">
      <legend className="field-label">咨询范畴</legend>
      <div className="flex flex-wrap gap-2">
        {QUESTION_CATEGORIES.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            aria-pressed={value === id}
            className="flex-[1_1_28%] @min-[21rem]:flex-1 min-h-11 border border-ink-black/20 text-[13px] font-medium text-ink-black/80 hover:border-ink-black/60 aria-pressed:bg-ink-black aria-pressed:border-ink-black aria-pressed:text-white transition-colors"
          >
            {label.split(' ')[0]}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
