import { useEffect, useMemo, useState } from "react";

const storageKey = 'touhouTracker'

interface userData {
  records: {
    [game: string]: {
      [stage: string]: {
        [field: string]: string | null
      }
    }
  }
  last_opened_game: string,
}

function getUserData(): userData {
  try {
    const jsonData = localStorage.getItem(storageKey)
    if (!jsonData) {
      throw new Error("Dosen't have saved data!");
    }
    const data = JSON.parse(jsonData)
    return data
  } catch (error) {
    return {
      records: {},
      last_opened_game: "th6"
    }
  }
}

function useUserData() {
  const [userData, setUserData] = useState(getUserData)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(userData))
    } catch (error) {
      console.log(error)
    }
  }, [userData])

  useEffect(() => {
    console.log(userData)
  }, [])

  function setStageField(game: string, stage: string, field: string, input: string) {
    return setUserData((prev) => {
      return {
        ...prev, "records": {
          ...prev?.["records"], [game]: {
            ...prev?.["records"]?.[game], [stage]: {
              ...prev?.["records"]?.[game]?.[stage], [field]: input === "" ? null : input
            }
          }
        }
      }
    })
  }

  function setLastOpenedGame(game: string) {
    return setUserData((prev) => {
      return { ...prev, last_opened_game: game }
    })
  }

  return [userData, setStageField, setLastOpenedGame] as const
}

interface touhouGame {
  title: string,
}

const availableGames = ["th6", "th7", "th8", "th9", "th10", "th11", "th12"];

const stages = ["Stage 1", "Stage 2", "Stage 3", "Stage 4", "Stage 5", "Extra"];

interface touhouGame {
  title: string;
}

const touhouGamesLibrary: { [game: string]: touhouGame } = {
  ["th6"]: {
    title: "Touhou 6: Embodiment of Scarlet Devil",
  },
  ["th7"]: {
    title: "Touhou 7: Perfect Cherry Blossom",
  },
  ["th8"]: {
    title: "Touhou 8: Imperishable Night",
  },
  ["th9"]: {
    title: "Touhou 9: Phantasmagoria of Flower View",
  },
  ["th10"]: {
    title: "Touhou 10: Mountain of Faith",
  },
  ["th11"]: {
    title: "Touhou 11: Subterranean Animism",
  },
  ["th12"]: {
    title: "Touhou 12: Undefined Fantastic Object",
  }
};

function InputContainer(props: { userData: userData, game: string, stage: string, field: string, OnChange: (input: string) => void }) {
  var { userData, game, stage, field, OnChange } = props
  return (<div>
    <span>{`${field}: `} </span>
    <input min="0" className="margin" id={`${game}_${stage}_${field}`} type="number" onChange={(e) => { OnChange(e.currentTarget.value) }} value={userData["records"]?.[game]?.[stage]?.[field] || ""} />
  </div>)
}


function App() {
  const [userData, setStageField, setLastOpenedGame] = useUserData()
  const [touhouSelected, setTouhouSelected] = useState(() => {
    if (userData.last_opened_game == "") {
      return "th6"
    }

    return userData.last_opened_game
  })

  const totalLivesUsed = useMemo(() => {
    const game = userData?.["records"]?.[touhouSelected]
    let lives = 0

    stages.forEach((stage) => {
      lives += Number(game?.[stage]?.["boss"] || 0)
      lives += Number(game?.[stage]?.["stage portion"] || 0)
    })

    if (lives < -2147483647) {
      return "How???"
    }

    if (lives > 2147483647) {
      return "Nah little bro, you can't be that bad"
    }

    return lives
  }, [touhouSelected, userData])

  return (
    <>
      <header className="header">
        <div>
          <img className="icon"
            src="https://static.wikia.nocookie.net/touhou/images/f/ff/Th155Kasen.png/revision/latest?cb=20180117063248"
            alt="_insert kaisen image here_"
          />
        </div>
        <div className="sub-title"> My Personal Touhou Tracker </div>
        <div>
          <a className="icon" href="https://github.com/devDeletedVoid/my_touhou_personal_life_tracker" target="_blank">
            <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" width={32} height={32} alt="Github"></img>
          </a>
        </div>
      </header>

      <div className="main">

        <div className="sidebar border">
          <div className="sub-title">Touhou: </div>
          <select name="selected_touhou_game" value={userData.last_opened_game} onChange={e => { setTouhouSelected(e.currentTarget.value); setLastOpenedGame(e.currentTarget.value) }}>
            {availableGames.map((value, index) => { return <option id={index.toString()}> {value} </option> })}
          </select>

          <button className="clear-data-button" onClick={() => {
            if (confirm("Are you sure?")) {
              localStorage.clear()
              window.location.reload()
            }
          }}> clear data </button>
        </div>

        <div className="game-container border">
          <div className="title"> {touhouGamesLibrary[touhouSelected].title} </div>

          <div> {`Total lives used: ${totalLivesUsed}`} </div>


          {stages.map((value) => {
            return (
              <div>
                <div className="stage-title">{`${value}: `}</div>
                <InputContainer userData={userData} game={touhouSelected} stage={value} field="boss" OnChange={(input) => setStageField(touhouSelected, value, "boss", input)} />
                <InputContainer userData={userData} game={touhouSelected} stage={value} field="stage portion" OnChange={(input) => setStageField(touhouSelected, value, "stage portion", input)} />
              </div>
            )
          })}
        </div>

      </div>
    </>
  );
}

export default App;