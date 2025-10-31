'use client';
import { useState } from "react";
import { Button } from "../components/Button";
import { Accordion } from "../components/Accordion";
import { Header } from "../components/Header";
import { WeekSelector } from "../components/WeekSelector";
import { TeamSelector } from "../components/TeamSelector";
import { AskClaude } from "../components/AskClaude";
import { ResponseSection } from "../components/ResponseSection";
import ScienceIcon from '@mui/icons-material/Science';
import SpaIcon from '@mui/icons-material/Spa';
import IcecreamIcon from '@mui/icons-material/Icecream';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

import { seedNFLTeams, seedNFLGames, seedNFLConferences, seedNFLDivisions, seedNFLRecords, getNFLGames, getTeamGames, getNFLStandings, testCreateTeam, testDeleteTeam } from "../services/nfl";  

export default function NFLPage() {
  const [response, setResponse] = useState<string | null>(null);
  const [responseType, setResponseType] = useState<'data' | 'chat'>('data');
  const [isClaudeThinking, setIsClaudeThinking] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleWeekSelect = async (week: number) => {
    setIsLoading(true);
    setResponse(null);
    try {
      const res = await getNFLGames(week);
      setResponse(res);
      setResponseType('data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTeamSelect = async (teamId: number) => {
    setIsLoading(true);
    setResponse(null);
    try {
      const res = await getTeamGames(teamId);
      setResponse(res);
      setResponseType('data');
    } finally {
      setIsLoading(false);
    }
  }

  const handleChatResponse = (response: string, type: 'chat') => {
    setResponse(response);
    setResponseType(type);
  };

  const handleLoadingChange = (isLoading: boolean) => {
    setIsClaudeThinking(isLoading);
  };

  const seedTeams = async () => {
    if (window.confirm('Are you sure?')) {
      setIsLoading(true);
      setResponse(null);
      try {
        const res = await seedNFLTeams();
        setResponse(res);
        setResponseType('data');
      } finally {
        setIsLoading(false);
      }
    }
  }

  const seedGames = async () => {
    if (window.confirm('Are you sure?')) {
      setIsLoading(true);
      setResponse(null);
      try {
        const res = await seedNFLGames();
        setResponse(res);
        setResponseType('data');
      } finally {
        setIsLoading(false);
      }
    }
  }

  const seedConferences = async () => {
    if (window.confirm('Are you sure?')) {
      setIsLoading(true);
      setResponse(null);
      try {
        const res = await seedNFLConferences();
        setResponse(res);
        setResponseType('data');
      } finally {
        setIsLoading(false);
      }
    }
  }

  const seedDivisions = async () => {
    if (window.confirm('Are you sure?')) {
      setIsLoading(true);
      setResponse(null);
      try {
        const res = await seedNFLDivisions();
        setResponse(res);
        setResponseType('data');
      } finally {
        setIsLoading(false);
      }
    }
  }

  const seedRecords = async () => {
    if (window.confirm('Are you sure?')) {
      setIsLoading(true);
      setResponse(null);
      try {
        const res = await seedNFLRecords();
        setResponse(res);
        setResponseType('data');
      } finally {
        setIsLoading(false);
      }
    }
  }

  const getStandings = async () => {
    setIsLoading(true);
    setResponse(null);
    try {
      const res = await getNFLStandings();
      setResponse(res);
      setResponseType('data');
    } finally {
      setIsLoading(false);
    }
  }

  return <div>
      <Header title="HOT GAMES"></Header>
      <div className="p-4">
        <div className="flex gap-4 w-full">

          <div className="flex flex-col gap-4 min-w-50">
            <Accordion title="Test" icon={ScienceIcon}>
              <Button label="Test Create Team" onClick={testCreateTeam} />
              <Button label="Test Delete Team" onClick={testDeleteTeam} />
            </Accordion>

            <Accordion title="Seed" icon={SpaIcon}>
              <div className="flex flex-col gap-2">
                <Button label="Seed Records" onClick={seedRecords} />
                <Button label="Seed Games" onClick={seedGames} variant="secondary"/>
                <Button label="Seed Teams" onClick={seedTeams} variant="secondary"/>
                <Button label="Seed Conferences" onClick={seedConferences} variant="secondary"/>
                <Button label="Seed Divisions" onClick={seedDivisions} variant="secondary"/>
              </div>
            </Accordion>

            <Accordion title="Get Standings" icon={EmojiEventsIcon}>
                <Button label="Get Standings" onClick={getStandings} />
            </Accordion>

            <Accordion title="Games by Week" icon={IcecreamIcon}>
              <div className="flex flex-col gap-2">
                <WeekSelector onWeekSelect={handleWeekSelect} />
              </div>
            </Accordion>

            <Accordion title="Team Schedules" icon={RocketLaunchIcon}>
              <div className="flex flex-col gap-2">
                <TeamSelector onTeamSelect={handleTeamSelect} />
              </div>
            </Accordion>

          </div>

          <div className="flex-1 flex flex-col gap-4 items-center">
            <div className="w-full max-w-[1000px] flex flex-col gap-4">
              <AskClaude onResponse={handleChatResponse} onLoadingChange={handleLoadingChange} />

              <ResponseSection response={response} responseType={responseType} isLoading={isClaudeThinking || isLoading} />
            </div>
          </div>
        </div>
      </div>
  </div>
}