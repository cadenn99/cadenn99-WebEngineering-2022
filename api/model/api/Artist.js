const { z } = require("zod")
const { Types } = require("mongoose")

/**
 * API Schema for artist
 */
module.exports = z.object({
    _id: z.instanceof(Types.ObjectId),
    artistName: z.string(),
    numberOfSongs: z.number().optional(),
    earliestReleaseByDate: z.object({
        _id: z.instanceof(Types.ObjectId),
        name: z.string(),
        date: z.date(),
        popularity: z.number(),
        artistsCount: z.number()
    })
        .or(z.null())
        .or(z.instanceof(Types.ObjectId))
        .optional(),
    latestReleaseByDate: z.object({
        _id: z.instanceof(Types.ObjectId),
        name: z.string(),
        date: z.date(),
        popularity: z.number(),
        artistsCount: z.number()
    })
        .or(z.null())
        .or(z.instanceof(Types.ObjectId))
        .optional(),
    mostPopularSong: z.object({
        _id: z.instanceof(Types.ObjectId),
        name: z.string(),
        date: z.date(),
        popularity: z.number(),
        artistsCount: z.number()
    })
        .or(z.null())
        .or(z.instanceof(Types.ObjectId))
        .optional(),
    allSongs: z.array(z.object({
        _id: z.instanceof(Types.ObjectId),
        name: z.string(),
        popularity: z.number().optional()
    })
        .or(z.instanceof(Types.ObjectId))
        .optional())
        .optional(),
    popularity: z.number().optional()
})