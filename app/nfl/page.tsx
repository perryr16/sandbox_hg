'use client';
import { useState } from "react";
import * as motion from "motion/react-client"
import Button from "../components/Button";

import { seedNFLTeams, getNFLGames, getNFLStandings, testCreateTeam, testDeleteTeam } from "../services/nfl";  

export default function NFLPage() {
  const [response, setResponse] = useState<string | null>(null);

  const handleNewTeam = () => {
    console.log('New Team');
  }

  const seedTeams = async () => {
    if (window.confirm('Are you sure?')) {
      const res = await seedNFLTeams();
      setResponse(res);
    }
  }

  const getGames = async () => {
    const res = await getNFLGames();
    setResponse(res);
  }

  const getStandings = async () => {
    const res = await getNFLStandings();
    setResponse(res);
  }

  return <div className="p-4">
      <div>Teams</div>
      <div className="flex gap-4 w-full">

        <div className="flex flex-col gap-4 min-w-50">
          <Button label="Test Create Team" onClick={testCreateTeam} />
          <Button label="Test Delete Team" onClick={testDeleteTeam} />
          <Button label="Seed Teams" onClick={seedTeams} />
          <Button label="Get Games" onClick={getGames} />
          <Button label="Get Standings" onClick={getStandings} />
        </div>
        <div className="flex-1 border rounded p-4">
        <pre>{ JSON.stringify(response, null, 2) }</pre>
        </div>
      </div>
    </div>
}