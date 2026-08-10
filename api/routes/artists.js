const router = require("express").Router();
const ArtistsController = require("../controller/artistsController")
const artistsController = new ArtistsController()

router.route("/")
    .post((req, res) => artistsController.addNewArtist(req, res))

router.route("/top")
    .get((req, res) => artistsController.getTopArtists(req, res))

router.route("/findByName")
    .get((req, res) => artistsController.getArtistByName(req, res))

router.route("/allSongs")
    .get((req, res) => artistsController.getAllSongsOfArtist(req, res))
    .delete((req, res) => artistsController.deleteAllSongsForArtist(req, res))

router.route("/:id")
    .get((req, res) => artistsController.getArtistById(req, res))
    .patch((req, res) => artistsController.updateArtistById(req, res))
    .delete((req, res) => artistsController.deleteArtistById(req, res))

module.exports = router;