import Ticket from "../models/Ticket.js";

export const checkSLABreaches = async () => {
  const now = new Date();
  const breached = await Ticket.find({ status: { $ne: "resolved" }, slaDeadline: { $lt: now } });
  return breached;
};
