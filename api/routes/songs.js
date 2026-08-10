const router = require("express").Router();
const SongsController = require("../controller/songsController")
const songsController = new SongsController()

router.route("/")
    .post((req, res) => songsController.addNewSong(req, res))

router.route("/top")
    .get((req, res) => songsController.getTopNSongs(req, res))

router.route("/findByName")
    .get((req, res) => songsController.getSongByName(req, res))

router.route("/:id")
    .get((req, res) => songsController.getSongById(req, res))
    .patch((req, res) => songsController.updateSongById(req, res))
    .delete((req, res) => songsController.deleteSongById(req, res))

module.exports = router;