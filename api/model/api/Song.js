const { z } = require("zod")
const { Types } = require("mongoose")

/**
 * API Schema for song
 */
module.exports = z.object({
    _id: z.instanceof(Types.ObjectId),
    name: z.string(),
    date: z.date(),
    popularity: z.number(),
    artists: z.array(z.object({
        _id: z.instanceof(Types.ObjectId),
        artistName: z.string()
    }).optional()),
    artistsCount: z.number()
})