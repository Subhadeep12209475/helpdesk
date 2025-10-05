import Ticket from "../models/Ticket.js";
import Comment from "../models/Comment.js";

export const createTicket = async (req, res) => {
  try {
    const ticket = await Ticket.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(ticket);
  } catch (err) {
    res.status(400).json({ error: { code: "FIELD_REQUIRED", message: err.message } });
  }
};

export const getTickets = async (req, res) => {
  const { limit = 10, offset = 0, search } = req.query;
  const query = search
    ? { $or: [{ title: new RegExp(search, "i") }, { description: new RegExp(search, "i") }] }
    : {};
  const tickets = await Ticket.find(query).skip(parseInt(offset)).limit(parseInt(limit));
  const next_offset = tickets.length < limit ? null : parseInt(offset) + parseInt(limit);
  res.json({ items: tickets, next_offset });
};

export const getTicketById = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Ticket not found" } });
  res.json(ticket);
};

export const updateTicket = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Ticket not found" } });

 
  if (ticket.version !== req.body.version)
    return res.status(409).json({ error: { code: "STALE_PATCH", message: "Version mismatch" } });

  Object.assign(ticket, req.body);
  await ticket.save();
  res.json(ticket);
};
