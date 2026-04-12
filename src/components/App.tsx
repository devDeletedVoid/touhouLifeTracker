import { useState, useEffect } from "react";

const STORAGE_KEY = "touhou-scores";



function App() {
  const availableGames = ["Touhou 6: ESD", "Touhou 7: PCB", "Touhou 8: UN", "Touhou 9: PoFV", "Touhou 10: MoF", "Touhou 11: SA"];
  const [gameSelected, setGameSelected] = useState(availableGames[0]);
  const fields = ["Stage 1", "Stage 2", "Stage 3", "Stage 4", "Stage 5", "Stage 6", "Extra"];

  const [scores, setScores] = useState<Record<string, Record<string, { boss: string; stage: string }>>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
  }, [scores]);

  const getScore = (field: string, type: "boss" | "stage") =>
    scores[gameSelected]?.[field]?.[type] ?? "";

  const setScore = (field: string, type: "boss" | "stage", value: string) => {
    setScores(prev => ({
      ...prev,
      [gameSelected]: {
        ...prev[gameSelected],
        [field]: {
          ...prev[gameSelected]?.[field],
          [type]: value,
        },
      },
    }));
  };

  return (
    <>
      <div>
        <label>Selected Game: </label>
        <select value={gameSelected} onChange={e => setGameSelected(e.target.value)}>
          {availableGames.map(gameName => (
            <option key={gameName}>{gameName}</option>
          ))}
        </select>
      </div>

      <div>
        <h1>{gameSelected}</h1>

        {fields.map(field => (
          <div key={field}>
            <h3>{field}</h3>

            <div>
              <label>
                Boss:
                <input
                  value={getScore(field, "boss")}
                  onChange={e => setScore(field, "boss", e.target.value)}
                />
              </label>
            </div>

            <div>
              <label>
                Stage:
                <input
                  value={getScore(field, "stage")}
                  onChange={e => setScore(field, "stage", e.target.value)}
                />
              </label>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;