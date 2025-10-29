export async function seedNFLTeams() {
  const res = await fetch("/api/nfl?type=teams", {
    method: "POST"
  }) 
  return res.json()
}

export async function getNFLGames() {
  const res = await fetch("/api/nfl?type=games")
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