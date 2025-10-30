'use client';
import { useState, useEffect } from 'react';

interface WeekSelectorProps {
  onWeekSelect: (week: number) => void;
}

export function WeekSelector({ onWeekSelect }: WeekSelectorProps) {
  const [currentWeek, setCurrentWeek] = useState<number | null>(null);

  // Fetch current week on mount
  useEffect(() => {
    const fetchCurrentWeek = async () => {
      try {
        const res = await fetch('/api/nfl?type=current-week');
        const data = await res.json();
        setCurrentWeek(data.week);
      } catch (error) {
        console.error('Failed to fetch current week:', error);
      }
    };
    fetchCurrentWeek();
  }, []);

  return (
    <div className="flex flex-col gap-1 max-h-96 overflow-y-auto">
      {Array.from({ length: 18 }, (_, i) => i + 1).map(week => {
        const isCurrentWeek = week === currentWeek;
        return (
          <button
            key={week}
            onClick={() => onWeekSelect(week)}
            className={`px-4 py-2 rounded text-left text-white transition-colors cursor-pointer hover:bg-gray-700 ${
              isCurrentWeek
                ? 'bg-yellow-600 font-semibold '
                : ''
            }`}
          >
            Week {week}
            {isCurrentWeek && ' (Current)'}
          </button>
        );
      })}
    </div>
  );
}
