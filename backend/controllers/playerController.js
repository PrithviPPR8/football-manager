const { CreatePlayerSchema, UpdatePlayerSchema} = require("../schemas/playerSchema");

const prisma = require("../config/prisma");
const formatZodErrors = require("../utils/formatZodErrors");

const getPlayers = async (req, res) => {
    const players = await prisma.player.findMany();
    res.json(players);
}

const addPlayer = async (req, res) => {
    console.log(req.body);

    const result = CreatePlayerSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Validation failed",
            errors: formatZodErrors(result.error),
        });
    }

    const { name, position } = result.data;

    const newPlayer = await prisma.player.create({
        data: {
            name,
            position,
        },
    });

    return res.status(201).json({
        message: "Player added",
        player: newPlayer,
    });
};

const deletePlayer = async (req, res) => {
    const id = Number(req.params.id);

    await prisma.player.delete({
        where: {
            id,
        },
    });

    return res.json({
        message: "Player deleted",
    });
};

const updatePlayer = async (req, res) => {
    const id = Number(req.params.id);

    const result = UpdatePlayerSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Validation failed",
            errors: formatZodErrors(result.error),
        });
    }

    const { name, position } = result.data;

    // Find player first
    const existingPlayer = await prisma.player.findUnique({
        where: {
            id,
        },
    });

    if (!existingPlayer) {
        return res.status(404).json({
            message: "Player not found",
        });
    }

    // Build object containing only fields that should be updated
    const updateData = {};

    if (name) {
        updateData.name = name;
    }

    if (position) {
        updateData.position = position;
    }

    if (Object.keys(updateData).length === 0) {
        return res.status(400).json({
            message: "Nothing to update",
        });
    }

    const updatedPlayer = await prisma.player.update({
        where: {
            id,
        },
        data: updateData,
    });

    return res.status(200).json({
        message: "Player updated successfully",
        player: updatedPlayer,
    });
};

module.exports = {
    getPlayers,
    addPlayer,
    deletePlayer,
    updatePlayer,
};