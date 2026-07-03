import { useEffect, useState } from "react";

type Player = {
  id: number,
  name: string,
  position: string
}

function App() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("http://localhost:5000/players")
      .then((res) => res.json())
      .then((data) => {
        setPlayers(data);
      });
  }, []);

  const addPlayer = async () => {
    const response = await fetch("http://localhost:5000/players", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        position,
      }),
    });

    if(!response.ok) {
      const errorData = await response.json();
      setErrors(errorData.errors);
      // console.log(errorData);
      return;
    }

    const data = await response.json();

    // console.log(data);

    setPlayers((currentPlayers) => [
      ...currentPlayers,
      data.player,
    ]);

    setName("");
    setPosition("");
    setErrors({});
  };

  const deletePlayer = async (id: number) => {
    await fetch(`http://localhost:5000/players/${id}`, {
      method: "DELETE",
    });

    setPlayers((currentPlayers) => 
      currentPlayers.filter(
        (player) => player.id !== id
      ));
  };

  const editPlayer = async(id: number) => {

    let newPosition = prompt("Enter new position");

    if(newPosition) {
      await fetch(`http://localhost:5000/players/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          position: newPosition
        })
      });
      
      const updatedPlayers = players.map((player) => 
        player.id === id
          ? {...player, position: newPosition}
          : player
      )

      setPlayers(updatedPlayers);
    }
  }

  return (
    <div>
      <h1>Football Player Manager</h1>

      <input  
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {errors.name && (
        <p style={{ color: "red" }}>
          {errors.name}
        </p>
      )}

      <br />

      <input 
        placeholder="Position"
        value={position}
        onChange={(e) => setPosition(e.target.value)}
      />
      {errors.position && (
        <p style={{ color: "red" }}>
          {errors.position}
        </p>
      )}

      <br />

      <button onClick={addPlayer}>
        Add Player
      </button>

      <hr />

      {players.map((player) => (
        <div key={player.id}>
          {player.name} - {player.position}

          <button
            onClick={() => editPlayer(player.id)}
            style={{ marginLeft: '4px'}
          }
          >
            Edit
          </button>
          
          <button 
            onClick={() => deletePlayer(player.id)}
            style={{ marginLeft: '4px'}}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}

export default App;

