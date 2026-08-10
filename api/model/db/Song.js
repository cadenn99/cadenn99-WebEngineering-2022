const { Schema, model, Types } = require('mongoose')
const {
    getEarliestRelease,
    getOldestRelease,
    getMostPopularRelease
} = require("../../utils/utils")
const CError = require("../../utils/err")

/**
 * Database schema for song
 */
const songSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    popularity: {
        type: Number,
        required: true
    },
    artists: [{
        type: Schema.Types.ObjectId,
        ref: "Artist",
        select: "artistName"
    }],
    artistsCount: {
        type: Number,
        default: 0
    }
})

/**
 * Hooks are used for document validation, population and 
 * maintaining a correct relationship between the documents
 */
songSchema.pre("save", async function (next) {
    this.set("date", new Date(this.date))

    this.set("artists",
        [...new Set(this.artists
            .map(item =>
                item.toHexString()))
        ]
            .map(item =>
                Types.ObjectId(item))
    )

    this.set("artistsCount", this.artists.length)

    if (this.validateSync()) {
        return next(new CError(400, "Validation Failed, document isn't conform schema"))
    }

    if ((await model("Artist").find({ _id: { $in: this.artists } })).length === 0) {
        return next(new CError(400, "Invalid Artist ID"))
    }

    next()
})

songSchema.post('save', async function (doc, next) {
    try {
        await model("Artist")
            .updateMany(
                { _id: { $in: doc.artists } },
                {
                    $inc: { numberOfSongs: 1 },
                    $push: { allSongs: doc._id }
                }
            )

        const artists = await model("Artist")
            .find({ _id: { $in: doc.artists } })
            .populate({ path: "allSongs", model: "Song" })

        artists.forEach(async artist => {
            await model("Artist")
                .updateOne(
                    { _id: artist._id },
                    {
                        $set: {
                            earliestReleaseByDate: getEarliestRelease(artist.allSongs),
                            latestReleaseByDate: getOldestRelease(artist.allSongs),
                            mostPopularSong: getMostPopularRelease(artist.allSongs)
                        }
                    }
                )
        })

        next()
    } catch (err) {
        return next(new CError(500, err.message));
    }
})

songSchema.pre("findOneAndUpdate", async function (next) {
    try {
        const exists = await model("Song")
            .findOne(this._conditions)

        if (exists === null)
            return next(new CError(404, "Song doesn't exist"))

        let updatedSet = this.getUpdate()["$set"]

        if (updatedSet.hasOwnProperty("artists")) {
            updatedSet.artists = (await model("Artist")
                .find({ _id: { $in: [...new Set(updatedSet.artists)] } }))
                .map(item =>
                    item._id.toHexString())
            updatedSet["artistsCount"] = updatedSet.artists.length
        }

        this.setUpdate({ $set: { ...updatedSet } })

        this.options.oldDoc = (await model("Song")
            .findOne({ _id: this._conditions._id }))._doc

        next()
    } catch (err) {
        return next(new CError(500, err.message))
    }

})


songSchema.post("findOneAndUpdate", async function (doc, next) {
    try {



        const removeSongFromArtist = this.options.oldDoc.artists
            .filter(artist => !doc.artists
                .map(item => item._id)
                .some(y => y.toHexString() === new Types.ObjectId(artist).toHexString()));

        const addSongToArtist = doc.artists
            .map(item => item._id)
            .filter(artist => !this.options.oldDoc.artists
                .some(y => y.toHexString() === new Types.ObjectId(artist).toHexString()))

        if (this.options.oldDoc.hasOwnProperty("artists")) {
            await model("Artist")
                .updateMany(
                    { _id: { $in: removeSongFromArtist } },
                    {
                        $pull: { allSongs: doc._id },
                        $inc: { numberOfSongs: -1 }
                    }
                )

            await model("Artist")
                .updateMany(
                    {
                        _id: { $in: addSongToArtist }
                    },
                    {
                        $push: { allSongs: doc._id },
                        $inc: { numberOfSongs: 1 }
                    }
                )
        }

        const docs = await model("Artist")
            .find(
                { _id: { $in: [...new Set([...addSongToArtist, ...removeSongFromArtist, ...doc.artists.map(item => item._id), ...this.options.oldDoc.artists])] } }
            ).populate({
                path: "allSongs",
                model: "Song",
                select: ["name", "popularity"]
            })

        for (let i = 0; i < docs.length; i++) {
            await model("Artist")
                .updateOne(
                    { _id: docs[i]._id },
                    {
                        $set: {
                            earliestReleaseByDate: getOldestRelease(docs[i].allSongs),
                            latestReleaseByDate: getEarliestRelease(docs[i].allSongs),
                            mostPopularSong: getMostPopularRelease(docs[i].allSongs)
                        }
                    }
                )
        }

        next()
    } catch (err) {
        return next(new CError(500, err.message))
    }
})

songSchema.pre('deleteOne', async function (next) {
    try {

        await model("Artist")
            .updateMany(
                { allSongs: this._conditions._id },
                {
                    $pull: { allSongs: this._conditions._id },
                    $inc: { numberOfSongs: -1 }
                }
            )

        const docs = await model("Artist")
            .find(
                {
                    $or: [
                        { earliestReleaseByDate: this._conditions._id },
                        { latestReleaseByDate: this._conditions._id },
                        { mostPopularSong: this._conditions._id }
                    ]
                }
            )

        for (let i = 0; i < docs.length; i++) {
            await model("Artist")
                .updateOne(
                    { _id: docs[i]._id },
                    {
                        $set: {
                            earliestReleaseByDate: getEarliestRelease(docs[i].allSongs),
                            latestReleaseByDate: getOldestRelease(docs[i].allSongs),
                            mostPopularSong: getMostPopularRelease(docs[i].allSongs)
                        }
                    }
                )
        }

        next()
    } catch (err) {
        return next(new CError(500, err.message))
    }
})

model('Song', songSchema)