'use client';
import { useState } from "react";
import * as motion from "motion/react-client"
import { Button } from "../components/Button";
import { Accordion } from "../components/Accordion";
import { Header } from "../components/Header";
import { WeekSelector } from "../components/WeekSelector";
import ScienceIcon from '@mui/icons-material/Science';
import SpaIcon from '@mui/icons-material/Spa';
import BoltIcon from '@mui/icons-material/Bolt';

import { seedNFLTeams, seedNFLGames, seedNFLConferences, seedNFLDivisions, seedNFLRecords, getNFLGames, getNFLStandings, testCreateTeam, testDeleteTeam } from "../services/nfl";  

export default function NFLPage() {
  const [response, setResponse] = useState<string | null>(null);

  const handleWeekSelect = async (week: number) => {
    const res = await getNFLGames(week);
    setResponse(res);
  };

  const seedTeams = async () => {
    if (window.confirm('Are you sure?')) {
      const res = await seedNFLTeams();
      setResponse(res);
    }
  }

  const seedGames = async () => {
    if (window.confirm('Are you sure?')) {
      const res = await seedNFLGames();
      setResponse(res);
    }
  }

  const seedConferences = async () => {
    if (window.confirm('Are you sure?')) {
      const res = await seedNFLConferences();
      setResponse(res);
    }
  }

  const seedDivisions = async () => {
    if (window.confirm('Are you sure?')) {
      const res = await seedNFLDivisions();
      setResponse(res);
    }
  }

  const seedRecords = async () => {
    if (window.confirm('Are you sure?')) {
      const res = await seedNFLRecords();
      setResponse(res);
    }
  }

  const getStandings = async () => {
    const res = await getNFLStandings();
    setResponse(res);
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
          <div className="flex-1 border rounded p-4">
            {Array.isArray(response) && typeof response[0] === 'string' ? (
              <pre className="whitespace-pre-wrap font-mono text-sm text-gray-300">
                {response.join('\n')}
              </pre>
            ) : (
              <pre className="whitespace-pre-wrap font-mono text-sm text-gray-300">
                {JSON.stringify(response, null, 2)}
              </pre>
            )}
          </div>
        </div>
      </div>
  </div>
}