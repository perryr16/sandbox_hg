export async function seedNFLTeams() {
  const res = await fetch("/api/nfl?type=teams", {
    method: "POST"
  }) 
  return res.json()
}

export async function getNFLGames(week?: number) {
  const url = week ? `/api/nfl?type=games&week=${week}` : "/api/nfl?type=games"
  const res = await fetch(url)
  return res.json()
}

export async function getNFLStandings() {
  const res = await fetch("/api/nfl?type=standings")
  return res.json()
}

export async function testCreateTeam() {
  const res = await fetch("/api/nfl?type=test-create", {
    method: "POST"
  });
  return res.json();
}

export async function testDeleteTeam() {
  const res = await fetch("/api/nfl?type=test-delete", {
    method: "DELETE"
  });
  return res.json();
}

export async function seedNFLGames() {
  const res = await fetch("/api/nfl?type=games", {
    method: "POST"
  });
  return res.json();
}

export async function seedNFLConferences() {
  const res = await fetch("/api/nfl?type=conferences", {
    method: "POST"
  });
  return res.json();
}

export async function seedNFLDivisions() {
  const res = await fetch("/api/nfl?type=divisions", {
    method: "POST"
  });
  return res.json();
}

export async function seedNFLRecords() {
  const res = await fetch("/api/nfl?type=records", {
    method: "POST"
  });
  return res.json();
}