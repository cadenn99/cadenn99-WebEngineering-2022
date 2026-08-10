/**
 * Script for processing CSV 
 */
const fs = require("fs")
const csv = require('fast-csv');
const jsonic = require("jsonic")


const getAllTracks = (fromYear) => {
    return new Promise((resolve) => {
        let tracks = []
        fs.createReadStream('./tracks.csv')
            .pipe(csv.parse({ headers: true }))
            .on('error', error => console.error(error))
            .on('data', row => {
                if (new Date(row.release_date.toString()).getFullYear() >= fromYear) {
                    tracks.push({ ...row, id_artists: jsonic(row.id_artists), artists: jsonic(row.artists) })
                }
            })
            .on('end', () => {
                console.log("Done with tracks")
                resolve(tracks)
            });
    })
}

(async () => {
    const tracks = await getAllTracks(2019);

    fs.writeFileSync('tracks.json', JSON.stringify(tracks))
})()