const mongoose = require("mongoose");
const fs = require('fs');
const { raw } = require("express");
require("dotenv").config();
mongoose.set('strictQuery', true);
require("../model/db/Artist")
require("../model/db/Song");


const createSongs = async (songs) => {
    try {
        return new Promise(async (resolve, reject) => {
            for (let i = 0; i < songs.length; i++) {
                const id = (await mongoose.model("Song")
                    .create(songs[i]))._id
                console.log(id)
            }
            resolve()
        })
    } catch (err) {
        reject(err)
    }
}

const createArtists = async (artists) => {
    return new Promise(async (resolve, reject) => {
        try {
            for (let i = 0; i < artists.length; i++) {

                const id = (await mongoose.model('Artist')
                    .create({ artistName: artists[i].artistName }))._id
                artists[i]._id = id
            }
            resolve(artists)
        } catch (err) {
            reject(err)
        }
    })
}


(async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/", {
            useNewUrlParser: true,
            useUnifiedTopology: true
        })

        const data = JSON.parse(fs.readFileSync(process.argv[2]))

        let processedArtists = [...new Set([]
            .concat(...data
                .map(item => item.artists
                    .map((artist, index) => ({
                        artistName: artist,
                        id: item.id_artists[index]
                    }))))
            .map(item => JSON.stringify(item)))
        ]
            .map(item => JSON.parse(item))

        const artists = await createArtists(processedArtists)

        const processSongs = data.map(song => ({
            name: song.name,
            popularity: song.popularity,
            date: new Date(song.release_date),
            artists: artists
                .filter(artist =>
                    song.id_artists
                        .includes(artist.id))
                .map(artist =>
                    artist._id)
        }))

        await createSongs(processSongs);
    } catch (err) {
        console.log(err)
    }

})()