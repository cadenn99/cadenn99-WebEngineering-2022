const { model, Types } = require("mongoose")
const { objectToCsv } = require("../utils/utils")
const { hasOwnProperties } = require("../utils/utils")
const CError = require("../utils/err")
const apiSongSchema = require("../model/api/Song")

module.exports = class SongController {

    /**
     * Controller function for retrieving the top N songs for a given year
     * and respond with the result in batches
     * 
     * @param {object} req 
     * @param {object} res 
     */
    async getTopNSongs(req, res) {
        try {

            if (!hasOwnProperties(req.query, ["year"]))
                throw new CError(400, 'Missing required year parameter')

            const year = req.query.year
            const limit = parseInt(req.query.limit) || 100
            const batchSize = parseInt(req.query["batch-size"]) || 10
            const type = req.query.type || ''

            let response = await model("Song")
                .aggregate([
                    {
                        $match: {
                            "date": {
                                $gte: new Date(`${year}-01-01`),
                                $lte: new Date(`${year}-12-31`)
                            }
                        }
                    },
                    {
                        $lookup: {
                            from: 'artists',
                            localField: 'artists',
                            foreignField: '_id',
                            as: 'artists'
                        }
                    },
                    { $sort: { popularity: -1 } },
                    { $limit: limit }
                ])

            response = response.map(doc => {
                const validateOutput = apiSongSchema.safeParse(doc)
                doc = validateOutput.data

                if (!validateOutput.success)
                    throw new CError(500, "Internal issue")
                return doc
            })

            if (req.headers["accept"].match(/csv/) || type.match(/csv/)) {
                let csv = []
                response
                    .forEach((item, i) =>
                        csv.push(objectToCsv({
                            ...item,
                            artists: item.artists
                                .map(artist => artist._id)
                        }, i == 0)))

                res.status(200)
                    .set({ 'Content-Type': 'text/csv' })
                    .send(csv.join("\r\n"))
                return
            }

            let batches = []
            for (let i = 0; i < response.length; i += batchSize) {
                batches.push(response.slice(i, i + batchSize));
            }

            res.status(200)
                .json(batches)
        } catch (err) {
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }

    /**
     * Controller function for retrieving all song document 
     * of which the name field (partially) matches the query
     * 
     * @param {object} req 
     * @param {object} res 
     */
    async getSongByName(req, res) {
        try {
            const songName = req.query.songName || null
            const type = req.query.type || ''

            if (songName === null) return res.status(200).json([])

            let song = await model("Song")
                .find({ name: { "$regex": songName, "$options": "i" } })
                .populate({
                    path: "artists",
                    model: "Artist",
                    select: "artistName"
                })

            song = song.map(doc => {
                const validateOutput = apiSongSchema.safeParse(doc)
                doc = validateOutput.data

                if (!validateOutput.success)
                    throw new CError(500, "Internal issue")

                return doc
            })

            if (req.headers["accept"].match(/csv/) || type.match(/csv/)) {
                let csv = []
                song
                    .forEach((item, i) =>
                        csv.push(objectToCsv({
                            ...item,
                            artists: item.artists
                                .map(artist => artist._id)
                        }, i == 0)))
                res.status(200)
                    .set({ 'Content-Type': 'text/csv' })
                    .send(csv.join("\r\n"))
                return
            }

            res.status(200)
                .json(song)
        } catch (err) {
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }

    /**
     * Controller function for adding a new song
     * 
     * @param {object} req 
     * @param {object} res 
     */
    async addNewSong(req, res) {
        try {

            const type = req.query.type || ''

            const songId = (await model("Song")
                .create(req.body))._id


            if (req.headers["accept"].match(/csv/) || type.match(/csv/)) {
                let csv = objectToCsv({ id: songId })
                res.status(201)
                    .set({ 'Content-Type': 'text/csv' })
                    .set({ "Location": `${process.env.BASE_URL}/${songId}` })
                    .send(csv)
                return
            }

            res.status(201)
                .set({ "Location": `${process.env.BASE_URL}/${songId}` })
                .json({ id: songId })
        } catch (err) {
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }

    /**
     * Controller function for retrieving a song document by id
     * 
     * @param {object} res 
     * @param {object} req 
     */
    async getSongById(req, res) {
        try {

            if (!req.params.id.match(/^[0-9a-fA-F]{24}$/))
                throw new CError(400, 'Invalid ID')

            const songId = req.params.id
            const type = req.query.type || ''

            let response = await model("Song")
                .findOne({ _id: songId })
                .populate({
                    path: "artists",
                    model: "Artist",
                    select: "artistName"
                })

            if (response === null)
                throw new CError(404, "Song not found")

            const validateOutput = apiSongSchema.safeParse(response)
            response = validateOutput.data

            if (!validateOutput.success)
                throw new CError(500, "Internal issue")

            if (req.headers["accept"].match(/csv/) || type.match(/csv/)) {
                let csv = objectToCsv({
                    ...response,
                    artists: response.artists
                        .map(artist => artist._id)
                })

                res.status(200)
                    .set({ 'Content-Type': 'text/csv' })
                    .send(csv)
                return
            }

            res.status(200)
                .json(response)
        } catch (err) {
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }

    /**
     * Controller function to update a song document given an id
     * 
     * @param {object} req 
     * @param {object} res 
     */
    async updateSongById(req, res) {
        try {

            if (!req.params.id.match(/^[0-9a-fA-F]{24}$/))
                throw new CError(400, 'Invalid ID')

            const songId = req.params.id
            const type = req.query.type || ''

            if (req.body?.artists.length === 0) {
                throw new CError(400, 'A song cant have no artists')
            }

            let response = await model("Song")
                .findOneAndUpdate(
                    { _id: songId },
                    { $set: req.body },
                    { runValidators: true, new: true }
                ).populate({
                    path: "artists",
                    model: "Artist",
                    select: "artistName"
                })

            const validateOutput = apiSongSchema.safeParse(response)
            response = validateOutput.data

            if (!validateOutput.success)
                throw new CError(500, "Internal issue")

            if (req.headers["accept"].match(/csv/) || type.match(/csv/)) {
                let csv = objectToCsv({
                    ...response,
                    artists: response.artists
                        .map(artist => artist._id)
                })

                res.status(200)
                    .set({ 'Content-Type': 'text/csv' })
                    .send(csv)
                return
            }

            res.status(200)
                .json(response)
        } catch (err) {
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }

    /**
     * Controller function to delete a song document given an id
     * 
     * @param {object} req 
     * @param {object} res 
     */
    async deleteSongById(req, res) {
        try {

            if (!req.params.id.match(/^[0-9a-fA-F]{24}$/))
                throw new CError(400, 'Invalid ID')

            const songId = req.params.id

            const response = await model("Song")
                .deleteOne({ _id: songId })

            res.status(204).send()
        } catch (err) {
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }
}