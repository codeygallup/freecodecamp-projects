import express from "express"
import { authenticate } from "../middleware/authenticate.js"
import { authorizeModification } from "../middleware/authorize.js"
import { getWatchlist, addMovie, updateMovie, deleteMovie } from "../utils/db.js"

const router = express.Router()

router.use(authenticate)

router.get("/:userId", (req, res) => {
    const { userId } = req.params
    const watchlist = getWatchlist(Number(userId))
    return res.status(200).json(watchlist)
})

router.post("/:userId/movies", authorizeModification, (req, res) => {
    const { userId } = req.params
    const newMovie = addMovie(Number(userId), req.body)
    return res.status(201).json(newMovie)
})

router.put("/:userId/movies/:movieId", authorizeModification, (req, res) => {
    const { userId, movieId } = req.params
    const updatedMovie = updateMovie(Number(userId), Number(movieId), req.body)
    return res.status(200).json(updatedMovie)
})

router.delete("/:userId/movies/:movieId", authorizeModification, (req, res) => {
    const { userId, movieId } = req.params
    const removedMovie = deleteMovie(Number(userId), Number(movieId))
    return res.status(200).json(removedMovie)
})

export default router