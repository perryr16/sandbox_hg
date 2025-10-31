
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

export async function getTeamGames(teamId: number) {
  const res = await fetch(`/api/nfl?type=team-games&teamId=${teamId}`)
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

export async function chatWithClaude(
  message: string,
  onChunk?: (text: string) => void
): Promise<string> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message })
  });

  if (!res.body) {
    throw new Error('No response body');
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let fullText = '';
  let buffer = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');

      // Keep the last incomplete line in the buffer
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim();
          if (data === '[DONE]') {
            return fullText;
          }
          if (data) {
            try {
              const parsed = JSON.parse(data);
              if (parsed.text) {
                fullText += parsed.text;
                if (onChunk) {
                  onChunk(fullText);
                }
              }
            } catch (e) {
              console.error('Failed to parse chunk:', data, e);
            }
          }
        }
      }
    }
  } finally {
    reader.releaseLock();
  }

  return fullText;
}