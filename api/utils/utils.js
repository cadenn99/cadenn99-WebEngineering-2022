const { Types } = require('mongoose')
const { Parser } = require("json2csv")

/**
 * Function for finding the earliest released song by date
 * 
 * @param {array} allSongs 
 * @returns {Types.ObjectId}
 */
module.exports.getEarliestRelease = (allSongs) => {

    if (allSongs.length === 0) return null;

    const id = allSongs
        .sort((a, b) => {
            let dateA = new Date(a.releaseDate)
            let dateB = new Date(b.releaseDate)
            if (dateA > dateB) return 1
            if (dateA < dateB) return -1
            return 0
        })[0]._id

    return Types.ObjectId(id)
}

/**
 * Function for finding the latest released song by date
 * 
 * @param {array} allSongs 
 * @returns {Types.ObjectId}
 */
module.exports.getOldestRelease = (allSongs) => {

    if (allSongs.length === 0) return null;

    const id = allSongs
        .sort((a, b) => {
            let dateA = new Date(a.releaseDate)
            let dateB = new Date(b.releaseDate)
            if (dateA < dateB) return 1
            if (dateA > dateB) return -1
            return 0
        })[0]._id

    return Types.ObjectId(id)
}

/**
 * Function for finding the most popular song
 * 
 * @param {array} allSongs 
 * @returns {Types.ObjectId}
 */
module.exports.getMostPopularRelease = (allSongs) => {

    if (allSongs.length === 0) return null;

    const id = allSongs
        .sort((a, b) => {
            if (a.popularity < b.popularity) return 1
            if (a.popularity > b.popularity) return -1
            return 0
        })[0]._id

    return Types.ObjectId(id)
}

/**
 * Function for converting an artist object into a csv
 * 
 * @param {object} obj 
 * @param {boolean} hasHeaders 
 * @returns {string} csv
 */
module.exports.objectToCsv = (obj, hasHeaders = true) => {
    return new Parser({
        fields: Object.keys(obj),
        header: hasHeaders
    }).parse(obj)
}

/**
 * Function for converting a song object into csv
 * 
 * @param {object} song 
 * @param {boolean} hasHeaders 
 * @returns {string} csv
 */
module.exports.songToCsv = (song, hasHeaders = true) => {

    let csv = new Parser({
        fields: [
            { label: "id", value: "_id" },
            { label: "name", value: "name" },
            { label: "date", value: "date" },
            { label: "popularity", value: "popularity" },
            { label: "artists", value: "artists" }
        ],
        headers: hasHeaders
    })
        .parse({
            ...song,
            artists: song.artists.map(item => item._id)
        })
    console.log(csv)
    return csv
}

/**
 * Function for checking if an object has multiple properties
 * 
 * @param {object} obj 
 * @param {array} arr 
 * @returns {boolean}
 */
module.exports.hasOwnProperties = (obj, arr) => {
    for (let i = 0; i < arr.length; i++) {
        if (!obj.hasOwnProperty(arr[i])) return false
    }
    return true
}