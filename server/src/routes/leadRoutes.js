import express from "express";
import { createLead, deleteLead, getLeads, updateLead } from "../controllers/leadController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").get(protect, getLeads).post(protect, createLead);
router.route("/:id").put(protect, updateLead).delete(protect, deleteLead);

export default router;
