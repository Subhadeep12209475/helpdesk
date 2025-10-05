import express from "express";
import { auth } from "../middlewares/auth.js";
import { createTicket, getTickets, getTicketById, updateTicket } from "../controllers/ticketController.js";

const router = express.Router();

router.post("/", auth, createTicket);
router.get("/", auth, getTickets);
router.get("/:id", auth, getTicketById);
router.patch("/:id", auth, updateTicket);

export default router;
