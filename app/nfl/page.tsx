'use client';
import { useState } from "react";
import * as motion from "motion/react-client"
import { Button } from "../components/Button";
import { Accordion } from "../components/Accordion";
import { Header } from "../components/Header";
import { WeekSelector } from "../components/WeekSelector";
import { AskClaude } from "../components/AskClaude";
import { ResponseSection } from "../components/ResponseSection";
import ScienceIcon from '@mui/icons-material/Science';
import SpaIcon from '@mui/icons-material/Spa';
import BoltIcon from '@mui/icons-material/Bolt';

import { seedNFLTeams, seedNFLGames, seedNFLConferences, seedNFLDivisions, seedNFLRecords, getNFLGames, getNFLStandings, testCreateTeam, testDeleteTeam } from "../services/nfl";  

export default function NFLPage() {
  const [response, setResponse] = useState<string | null>(null);
  const [responseType, setResponseType] = useState<'data' | 'chat'>('data');
  const [isClaudeThinking, setIsClaudeThinking] = useState<boolean>(false);

  const handleWeekSelect = async (week: number) => {
    const res = await getNFLGames(week);
    setResponse(res);
    setResponseType('data');
  };

  const handleChatResponse = (response: string, type: 'chat') => {
    setResponse(response);
    setResponseType(type);
  };

  const handleLoadingChange = (isLoading: boolean) => {
    setIsClaudeThinking(isLoading);
  };

  const seedTeams = async () => {
    if (window.confirm('Are you sure?')) {
      const res = await seedNFLTeams();
      setResponse(res);
      setResponseType('data');
    }
  }

  const seedGames = async () => {
    if (window.confirm('Are you sure?')) {
      const res = await seedNFLGames();
      setResponse(res);
      setResponseType('data');
    }
  }

  const seedConferences = async () => {
    if (window.confirm('Are you sure?')) {
      const res = await seedNFLConferences();
      setResponse(res);
      setResponseType('data');
    }
  }

  const seedDivisions = async () => {
    if (window.confirm('Are you sure?')) {
      const res = await seedNFLDivisions();
      setResponse(res);
      setResponseType('data');
    }
  }

  const seedRecords = async () => {
    if (window.confirm('Are you sure?')) {
      const res = await seedNFLRecords();
      setResponse(res);
      setResponseType('data');
    }
  }

  const getStandings = async () => {
    const res = await getNFLStandings();
    setResponse(res);
    setResponseType('data');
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
                <Button label="Seed Teams" onClick={seedTeams} />
                <Button label="Seed Games" onClick={seedGames} />
                <Button label="Seed Conferences" onClick={seedConferences} />
                <Button label="Seed Divisions" onClick={seedDivisions} />
                <Button label="Seed Records" onClick={seedRecords} />
              </div>
            </Accordion>

          <Accordion title="Get Stuff" defaultExpanded={true} icon={BoltIcon}>
            <div className="flex flex-col gap-2">
              <Button label="Get Standings" onClick={getStandings} />
              <WeekSelector onWeekSelect={handleWeekSelect} />
            </div>
          </Accordion>

          </div>

          <div className="flex-1 flex flex-col gap-4 items-center">
            <div className="w-full max-w-[1000px] flex flex-col gap-4">
              <AskClaude onResponse={handleChatResponse} onLoadingChange={handleLoadingChange} />

              <ResponseSection response={response} responseType={responseType} isLoading={isClaudeThinking} />
            </div>
          </div>
        </div>
      </div>
  </div>
}