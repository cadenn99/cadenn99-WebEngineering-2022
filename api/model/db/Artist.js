const { Schema, model, Types } = require('mongoose')
const {
    getEarliestRelease,
    getOldestRelease,
    getMostPopularRelease
} = require("../../utils/utils")
const CError = require("../../utils/err")

/**
 * Database schema for artist
 */
const artistsSchema = new Schema({
    artistName: {
        type: String,
        required: true
    },
    numberOfSongs: {
        type: Number,
        default: 0
    },
    earliestReleaseByDate: {
        type: Schema.Types.ObjectId,
        ref: "Song",
        default: null
    },
    latestReleaseByDate: {
        type: Schema.Types.ObjectId,
        ref: "Song",
        default: null
    },
    mostPopularSong: {
        type: Schema.Types.ObjectId,
        ref: "Song",
        default: null
    },
    allSongs: [{
        type: Schema.Types.ObjectId,
        ref: "Song",
        default: []
    }]
})

/**
 * Hooks are used for document validation, population and 
 * maintaining a correct relationship between the documents
 */
artistsSchema.pre("save", async function (next) {
    if (this.validateSync()) {
        return next(new CError(400, "Document isn't conform schema"))
    }
    this.numberOfSongs = this.allSongs.length
    next()
})

artistsSchema.pre("findOne", async function (next) {
    this
        .populate([
            {
                path: "allSongs",
                model: "Song",
                select: ["-artists"]
            },
            {
                path: "earliestReleaseByDate",
                model: "Song",
                select: ["-artists"]
            },
            {
                path: "latestReleaseByDate",
                model: "Song",
                select: ["-artists"]
            },
            {
                path: "mostPopularSong",
                model: "Song",
                select: ["-artists"]
            }
        ])

    next()
})

artistsSchema.pre("findOneAndUpdate", async function (next) {
    try {
        const exists = await model("Artist")
            .findOne({ _id: this._conditions._id })

        if (exists === null)
            return next(new CError(404, "Artist doesn't exist"))

        let updatedSet = this.getUpdate()["$set"]

        if (updatedSet.hasOwnProperty("allSongs")) {

            const allSongs = await model("Song")
                .find({ _id: { $in: updatedSet.allSongs } })

            if (updatedSet.allSongs.length > 0) {
                updatedSet.earliestReleaseByDate = getEarliestRelease(allSongs)
                updatedSet.latestReleaseByDate = getOldestRelease(allSongs)
                updatedSet.mostPopularSong = getMostPopularRelease(allSongs)
            } else {
                updatedSet.earliestReleaseByDate = null
                updatedSet.latestReleaseByDate = null
                updatedSet.mostPopularSong = null
            }

        }

        this.setUpdate({
            $set: {
                ...updatedSet,
                numberOfSongs: updatedSet.hasOwnProperty("allSongs") ? updatedSet.allSongs.length : exists.allSongs.length
            }
        })

        this.options.oldDoc = (await model("Artist")
            .findOne({ _id: this._conditions._id }))._doc

        next()
    } catch (err) {
        next(new CError(500, err.message || "Something went wrong"))
    }

})


artistsSchema.post("findOneAndUpdate", async function (doc, next) {
    try {
        if (!this.options.oldDoc.hasOwnProperty("allSongs")) next()

        const removeSongFromArtist = this.options.oldDoc.allSongs
            .filter(song => !doc.allSongs
                .map(item => item._id)
                .some(y => y.toHexString() === new Types.ObjectId(song).toHexString()));

        const addSongToArtist = doc.allSongs
            .map(item => item._id)
            .filter(song => !this.options.oldDoc.allSongs
                .some(y => new Types.ObjectId(y).toHexString() === song.toHexString()))

        await model("Song")
            .updateMany(
                { _id: { $in: removeSongFromArtist } },
                {
                    $pull: { artists: doc._id },
                    $inc: { artistsCount: -1 }
                }
            )

        await model("Song")
            .updateMany(
                {
                    _id: { $in: addSongToArtist }
                },
                {
                    $push: { artists: doc._id },
                    $inc: { artistsCount: 1 }
                }
            )

        await model("Song")
            .deleteMany({ artistsCount: { $eq: 0 } })

        next()
    } catch (err) {
        next(new CError(500, err.message || "Something went wrong"))
    }

})

artistsSchema.pre('deleteOne', async function (next) {
    try {
        const exists = await model("Artist")
            .findOne({ _id: this._conditions._id })

        if (exists === null)
            return next(new CError(404, "Artist doesn't exist"))

        await model("Song")
            .deleteOne({ artists: this._conditions._id, artistsCount: { $eq: 1 } })
            .catch(err => err.code != 404)
        await model("Song")
            .updateMany(
                { artists: this._conditions._id, artistsCount: { $gt: 1 } },
                {
                    $pull: { artists: this._conditions._id },
                    $inc: { artistsCount: -1 }
                }
            )

        next()
    } catch (err) {
        next(new CError(500, err.message || "Something went wrong"))
    }
})


model('Artist', artistsSchema)  