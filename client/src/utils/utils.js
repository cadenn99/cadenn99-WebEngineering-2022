const axios = require("axios");
const _ = require("lodash")

/**
 * Function for fetching the top artists by year
 * 
 * @param {integer} year
 * @throws {Error} 
 * @returns {object}
 */
const fetchTopArtists = async (year) => {

    const response = await axios.get(`${process.env.VUE_APP_BASE_URL}/artists/top?year=${year}`);

    if (!_.inRange(response.status, 200, 299)) throw new Error(response)

    return response.data;
}

/**
 * Function for fetching the top songs by year
 * 
 * @param {integer} year 
 * @throws {Error} 
 * @returns {object}
 */
const fetchTopSongs = async (year) => {
    const response = await axios.get(`${process.env.VUE_APP_BASE_URL}/songs/top?year=${year}`);

    if (!_.inRange(response.status, 200, 299)) throw new Error(response)

    return response.data;
}

/**
 * Function for adding a new song
 * 
 * @param {object} data 
 * @throws {Error} 
 * @returns {object}
 */
const addSong = async (data) => {

    const response = await axios.post(`${process.env.VUE_APP_BASE_URL}/songs`, {
        name: data.name,
        date: data.date,
        popularity: data.popularity,
        artists: data.artists,
    });

    if (!_.inRange(response.status, 200, 299)) throw new Error(response)

    return response.data;
}

/**
 * Function for adding a new artist
 * 
 * @param {object} data
 * @throws {Error} 
 * @returns {object}
 */
const addArtist = async (data) => {

    const response = await axios.post(`${process.env.VUE_APP_BASE_URL}/artists`, {
        artistName: data.name,
        allSongs: data.allSongs
    })

    if (!_.inRange(response.status, 200, 299)) throw new Error(response)

    return response.data;
}

/**
 * Function for updating an artist
 * 
 * @param {string} id
 * @param {object} data
 * @throws {Error} 
 * @returns {object}
 */
const updateArtist = async (id, data) => {

    const response = await axios.patch(`${process.env.VUE_APP_BASE_URL}/artists/${id}`, data)

    if (!_.inRange(response.status, 200, 299)) throw new Error(response)

    return response.data;
}

/**
 * Function for updating a song
 * 
 * @param {string} id
 * @param {object} data 
 * @throws {Error} 
 * @returns {object}
 */
const updateSong = async (id, data) => {

    const response = await axios.patch(`${process.env.VUE_APP_BASE_URL}/songs/${id}`, data);

    if (!_.inRange(response.status, 200, 299)) throw new Error(response)

    return response.data;
}

/**
 * Function for fetching a song by id
 * 
 * @param {string} id 
 * @throws {Error}
 * @returns {object}
 */
const fetchSong = async (id) => {

    const response = await axios.get(`${process.env.VUE_APP_BASE_URL}/songs/${id}`);

    if (!_.inRange(response.status, 200, 299)) throw new Error(response)

    return response.data;
}

/**
 * Function for fetching an artist by id
 * 
 * @param {string} id 
 * @throws {Error}
 * @returns {object}
 */
const fetchArtist = async (id) => {
    const response = await axios.get(`${process.env.VUE_APP_BASE_URL}/artists/${id}`);

    if (!_.inRange(response.status, 200, 299)) throw new Error(response)

    return response.data;
}

/**
 * Function for deleting a song by id
 * 
 * @param {string} id 
 * @throws {Error}
 * @returns {object}
 */
const deleteSong = async (id) => {

    const response = await axios.delete(`${process.env.VUE_APP_BASE_URL}/songs/${id}`)

    if (!_.inRange(response.status, 200, 299)) throw new Error(response)

    return response.data;
}

/**
 * Function for deleting an artist by id
 * 
 * @param {string} id 
 * @throws {Error}
 * @returns {object}
 */
const deleteArtist = async (id) => {
    const response = await axios.delete(`${process.env.VUE_APP_BASE_URL}/artists/${id}`)

    if (!_.inRange(response.status, 200, 299)) throw new Error(response)

    return response.data;
}

/**
 * Function for fetching all songs with a given name
 * 
 * @param {string} query 
 * @throws {Error}
 * @returns {object}
 */
const searchSong = async (query) => {

    const response = await axios.get(`${process.env.VUE_APP_BASE_URL}/songs/findByName?songName=${query}`)

    if (!_.inRange(response.status, 200, 299)) throw new Error(response)

    return response.data;
}

/**
 * Function for fetching all artists with a given name
 * 
 * @param {string} query 
 * @throws {Error}
 * @returns {object}
 */
const searchArtist = async (query) => {

    const response = await axios.get(`${process.env.VUE_APP_BASE_URL}/artists/findByName?artistName=${query}`)

    if (!_.inRange(response.status, 200, 299)) throw new Error(response)

    return response.data;
}

/**
 * Function for adding a document to an array if it doesnt exist in the array
 * 
 * @param {array} selected 
 * @param {object} doc
 * @returns {array}
 */
const addToSelected = (selected, doc) => {
    if (!selected.map((item) => item._id).includes(doc._id))
        selected.push(doc);
    return selected;
}

/**
 * Function for removing a document from an array
 * 
 * @param {array} selected 
 * @param {object} doc
 * @returns {array}
 */
const removeFromSelected = (selected, doc) => {
    return selected.filter((item) => item != doc);
}

/**
 * Function for truncating a piece of text to <=30 characters
 * 
 * @param {string} text 
 * @returns {string}
 */
const truncate = (text) => {
    if (text.length > 30) {
        return text.slice(0, 30) + "...";
    }
    return text;
}

module.exports = {
    updateArtist,
    fetchTopArtists,
    fetchTopSongs,
    addSong,
    updateSong,
    fetchSong,
    truncate,
    deleteSong,
    deleteArtist,
    searchSong,
    searchArtist,
    removeFromSelected,
    addToSelected,
    addArtist,
    fetchArtist
}