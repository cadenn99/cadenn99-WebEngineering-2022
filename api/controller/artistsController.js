const { model, Types } = require("mongoose")
const { objectToCsv } = require("../utils/utils")
const { hasOwnProperties } = require("../utils/utils")
const CError = require("../utils/err")
const apiArtistSchema = require("../model/api/Artist")
const { object } = require("zod")

module.exports = class ArtistsController {

    /**
     * Controller function for retrieving the top N artists for a given year
     * by average popularity of their songs of that year and respond with the 
     * result in batches
     * 
     * @param {object} req 
     * @param {object} res 
     */
    async getTopArtists(req, res) {
        try {

            if (!hasOwnProperties(req.query, ["year"]))
                throw new CError(400, 'Missing required year parameter')

            const year = req.query.year
            const limit = parseInt(req.query.limit) || 100
            const batchSize = parseInt(req.query["batch-size"]) || 10
            const type = req.query.type || ''

            let response = await model("Song")
                .aggregate([
                    { $unwind: '$artists' },
                    {
                        $match: {
                            "date": {
                                $gte: new Date(`${year}-01-01`),
                                $lte: new Date(`${year}-12-31`)
                            }
                        },

                    },
                    {
                        $lookup: {
                            from: 'artists',
                            localField: 'artists',
                            foreignField: '_id',
                            as: 'artist_doc'
                        }
                    },
                    {
                        $unwind: '$artist_doc'
                    },
                    {
                        $group: {
                            _id: '$artists',
                            popularity: { $avg: '$popularity' },
                            artistName: { $first: '$artist_doc.artistName' }
                        }
                    },
                    { $sort: { popularity: -1 } },
                    { $limit: limit }
                ])

            response = response
                .map(doc => {
                    const validateOutput = apiArtistSchema.safeParse(doc)
                    doc = validateOutput.data
                    if (!validateOutput.success)
                        throw new CError(500, "Internal issue")
                    return doc
                })

            if (req.headers["accept"].match(/csv/) || type.match(/csv/)) {
                let csv = []
                console.log(response)
                response
                    .forEach((item, i) =>
                        csv.push(objectToCsv(item, i == 0)))

                res.status(200)
                    .set({ 'Content-Type': 'text/csv' })
                    .send(csv.join("\r\n"))
                return
            }

            let batches = []
            for (let i = 0; i < response.length; i += batchSize) {
                batches.push(response.slice(i, i + batchSize));
            }

            res.json(batches)
        } catch (err) {
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }

    /**
     * Controller function for retrieving all artist document 
     * of which the name field (partially) matches the query
     * 
     * @param {object} req 
     * @param {object} res 
     */
    async getArtistByName(req, res) {
        try {
            const artistName = req.query.artistName || null
            const type = req.query.type || ''

            let artist = await model("Artist")
                .find({ artistName: { "$regex": artistName, "$options": "i" } })

            artist = artist.map(doc => {
                const validateOutput = apiArtistSchema.safeParse(doc)
                doc = validateOutput.data

                if (!validateOutput.success)
                    throw new CError(500, "Internal issue")

                return doc
            })

            if (req.headers["accept"].match(/csv/) || type.match(/csv/)) {
                let csv = []
                artist
                    .forEach((item, i) =>
                        csv.push(objectToCsv({
                            ...item,
                            allSongs: item.allSongs
                                .map(song => song._id)
                        }, i == 0)))
                res.status(200)
                    .set({ 'Content-Type': 'text/csv' })
                    .send(csv.join("\r\n"))
                return
            }

            res.status(200)
                .json(artist)
        } catch (err) {
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }

    /**
     * Controller function for adding a new artist
     * 
     * @param {object} req 
     * @param {object} res 
     */
    async addNewArtist(req, res) {
        try {
            const type = req.query.type || ''

            const artistId = (await model("Artist")
                .create(req.body))._id

            if (req.headers["accept"].match(/csv/) || type.match(/csv/)) {
                let csv = objectToCsv({ id: artistId })
                res.status(201)
                    .set({ 'Content-Type': 'text/csv' })
                    .set({ "Location": `${process.env.BASE_URL}/${artistId}` })
                    .send(csv)
                return
            }

            res.status(201)
                .set({ "Location": `${process.env.BASE_URL}/${artistId}` })
                .json({ id: artistId })
        } catch (err) {
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }

    /**
     * Controller function for retrieving an artist document by id
     * 
     * @param {object} res 
     * @param {object} req 
     */
    async getArtistById(req, res) {
        try {

            if (!req.params.id.match(/^[0-9a-fA-F]{24}$/))
                throw new CError(400, 'Invalid ID')

            const artistId = req.params.id
            const type = req.query?.type || ''

            let response = await model("Artist")
                .findOne({ _id: artistId })
                .populate({
                    path: "allSongs",
                    model: "Song",
                    select: ["name", "popularity"]
                })

            if (response == null)
                throw new CError(404, "Artist not found")

            const validateOutput = apiArtistSchema.safeParse(response)
            response = validateOutput.data

            if (!validateOutput.success)
                throw new CError(500, "Internal issue")

            if (req.headers["accept"].match(/csv/) || type.match(/csv/)) {
                let csv = objectToCsv({
                    ...response,
                    earliestReleaseByDate: response?.earliestReleaseByDate?._id || null,
                    latestReleaseByDate: response?.latestReleaseByDate?._id || null,
                    mostPopularSong: response?.mostPopularSong?._id || null,
                    allSongs: response?.allSongs
                        .map(song => song._id) || []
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
     * Controller function to update an artist document given an id
     * 
     * @param {object} req 
     * @param {object} res 
     */
    async updateArtistById(req, res) {
        try {

            if (!req.params.id.match(/^[0-9a-fA-F]{24}$/))
                throw new CError(400, 'Invalid ID')

            const artistId = req.params.id
            const type = req.query.type || ''

            let response = await model("Artist")
                .findOneAndUpdate(
                    { _id: artistId },
                    { $set: req.body },
                    { runValidators: true, new: true }
                )
                .populate({
                    path: "allSongs",
                    model: "Song",
                    select: "name"
                })

            const validateOutput = apiArtistSchema.safeParse(response)
            response = validateOutput.data

            if (!validateOutput.success)
                throw new CError(500, "Internal issue")

            if (req.headers["accept"].match(/csv/) || type.match(/csv/)) {
                let csv = objectToCsv({
                    ...response,
                    allSongs: response.allSongs
                        .map(item => item._id)
                })

                res.status(200)
                    .set({ 'Content-Type': 'text/csv' })
                    .send(csv)
                return
            }

            res.status(200)
                .json(response)
        } catch (err) {
            console.log(err)
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }

    /**
     * Controller function to delete an artist document given an id
     * 
     * @param {object} req 
     * @param {object} res 
     */
    async deleteArtistById(req, res) {
        try {

            if (!req.params.id.match(/^[0-9a-fA-F]{24}$/))
                throw new CError(400, 'Invalid ID')

            const artistId = req.params.id;

            await model("Artist")
                .deleteOne({ _id: artistId })

            res.status(204).send()
        } catch (err) {
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }

    /**
     * Controller function for deleting all songs for a specific artist by name or id
     * 
     * @param {object} req
     * @param {object} res
     */
    async deleteAllSongsForArtist(req, res) {
        try {
            const query = req.query?.query || null;

            if (query == null)
                throw new CError(400, "Missing required parameter")

            let artist;
            if (Types.ObjectId.isValid(query))
                artist = await model("Artist")
                    .find({ _id: new Types.ObjectId(query) })
            else
                artist = await model("Artist")
                    .find({ artistName: query })

            const songsToDelete = artist.map(item => item.allSongs).flat(1)

            for (let i = 0; i < songsToDelete.length; i++) {
                await model('Song').deleteOne({ _id: songsToDelete[i]._id })
            }

            res.status(204).send()

        } catch (err) {
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }

    /**
     * Controller function for retrieving all songs for a specific artist by name or id
     * 
     * @param {object} req
     * @param {object} res
     */
    async getAllSongsOfArtist(req, res) {
        try {
            const query = req.query?.query || null
            const type = req.query?.type || ''

            if (query == null)
                throw new CError(400, "Missing required parameter")

            let artist;
            if (Types.ObjectId.isValid(query))
                artist = await model("Artist")
                    .find({ _id: new Types.ObjectId(query) })
            else
                artist = await model("Artist")
                    .find({ artistName: query })

            const response = await model("Song")
                .find({ artists: { $in: artist.map(item => item._id) } })

            if (req.headers["accept"].match(/csv/) || type.match(/csv/)) {
                let csv = []
                response
                    .forEach((item, i) =>
                        csv.push(objectToCsv({
                            ...item._doc,
                            artists: item._doc.artists
                                .map(artist => artist._id)
                        }, i == 0)))

                res.status(200)
                    .set({ 'Content-Type': 'text/csv' })
                    .send(csv.join("\r\n"))
                return
            }

            res.status(200)
                .json(response)

        } catch (err) {
            res.status(err.code || 500)
                .json({ details: err.message || "Something went wrong" })
        }
    }
}