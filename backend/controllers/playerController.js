const CreatePlayerSchema = require("../schemas/playerSchema");

let players = [
    {
        id: 1,
        name: "Messi",
        position: "Forward",
    },
    {
        id: 2,
        name: "Modric",
        position: "Midfielder",
    }
];

const getPlayers = (req, res) => {
    res.json(players);
}

const addPlayer = (req, res) => {
    console.log(req.body);

    const result = CreatePlayerSchema.safeParse(req.body);

    if (!result.success) {
        const errors = {};

        for (const issue of result.error.issues) {
            errors[issue.path[0]] = issue.message;
        }

        return res.status(400).json({
            message: "Validation failed",
            errors,
        });
    }

    const { name, position } = result.data;

    const newPlayer = {
        id: Date.now(),
        name,
        position,
    };

    players.push(newPlayer);

    return res.status(201).json({
        message: "Player added",
        player: newPlayer,
    });
};

const deletePlayer = (req, res) => {
    const id = Number(req.params.id);

    players = players.filter(
        (player) => player.id !== id
    );

    res.json({
        message: "Player deleted",
    });
};

const updatePlayer = (req, res) => {
    const id = Number(req.params.id);
    const { name, position } = req.body;

    const playerToUpdate = players.find(
        (player) => player.id === id
    )

    if(!playerToUpdate) {
        return res.status(404).json({
            message: "Player not found"
        })
    }

    if(!name && !position) {
        return res.status(409).json({
            message: "Nothing to update"
        })
    }

    if(name) {
        playerToUpdate.name = name;
    }

    if(position) {
        playerToUpdate.position = position;
    }

    return res.status(200).json({
        message: "Player updated successfully",
        player: playerToUpdate
    })
}

module.exports = {
    getPlayers,
    addPlayer,
    deletePlayer,
    updatePlayer,
};