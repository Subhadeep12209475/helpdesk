import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
  title: String,
  description: String,
  status: { type: String, enum: ["open", "in_progress", "resolved"], default: "open" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  slaDeadline: Date,
  updatedAt: Date,
  version: { type: Number, default: 0 }
}, { timestamps: true });

ticketSchema.pre('save', function(next) {
  this.version++;
  next();
});

export default mongoose.model("Ticket", ticketSchema);
