const { z } = require("zod");

const CreatePlayerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, "Name must be atleast 3 characters"),

    position: z.enum([
        "Forward",
        "Midfielder",
        "Defender",
        "Goalkeeper"
    ])
});

module.exports = CreatePlayerSchema;