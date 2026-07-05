const { z, optional } = require("zod");

const CreatePlayerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, "Name must be atleast 3 characters"),

    position: z.enum(
        [
            "Forward",
            "Midfielder",
            "Defender",
            "Goalkeeper",
        ],
        {
            error: "Position must be Forward, Midfielder, Defender or Goalkeeper",
        }
    )
});

const UpdatePlayerSchema = z.object({
    name: z.string().trim().min(3).optional(),
    position: z.enum(
        [
            "Forward",
            "Midfielder",
            "Defender",
            "Goalkeeper",
        ],
        {
            error: "Position must be Forward, Midfielder, Defender or Goalkeeper",
        }
    )
    .optional(),
});

module.exports = {
    CreatePlayerSchema,
    UpdatePlayerSchema
}