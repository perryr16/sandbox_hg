'use client';
import { Team } from '@prisma/client';
import { useState, useEffect, JSX } from 'react';

interface TeamSelectorProps {
  onTeamSelect: (teamId: number) => Promise<void>;
}

export function TeamSelector({ onTeamSelect }: TeamSelectorProps) {
  const [teams, setTeams] = useState<Team[]>([]);

  useEffect(() => {
    const fetchTeams = async () => {
      const response = await fetch('/api/nfl?type=teams');
      const data = await response.json();
      setTeams(data);
    };

    fetchTeams();
  }, []);

  return (
    <div className="flex flex-col gap-1 max-h-96 overflow-y-auto">
      {teams.map((team) => {
        return (
          <button 
            key={team.id}
            onClick={() => onTeamSelect(team.id)}
            className="px-4 py-2 rounded text-left text-white transition-colors cursor-pointer hover:bg-gray-700"
          >
            {team.abv}
          </button>
        )
      })}
    </div>
  );
};
