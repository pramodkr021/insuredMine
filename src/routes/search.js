import express from "express"
import { searchPolicyByUsername } from "../controllers/searchController.js"

const router = express.Router()

router.get('/', searchPolicyByUsername)

export default router 