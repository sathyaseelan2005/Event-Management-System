import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

// Create Event with time overlap validation
router.post("/", async (req, res) => {
  try {
    const { title, description, date, startTime, endTime, venue, category, registrationLimit, organizerId, organizerName, eventForm, eventFormName, eventPoster, eventPosterName, fileLink, fileLinkName } = req.body;

    // Check for time overlap in the same venue and date
    const conflict = await Event.findOne({
      venue,
      date,
      $or: [
        { startTime: { $lt: endTime }, endTime: { $gt: startTime } }
      ]
    });
    if (conflict) {
      return res.status(409).json({ success: false, message: "Venue already booked for this time slot." });
    }

    const event = new Event({
      title,
      description,
      date,
      startTime,
      endTime,
      venue,
      category,
      registrationLimit,
      organizerId,
      organizerName,
      eventForm,
      eventFormName,
      eventPoster,
      eventPosterName,
      fileLink,
      fileLinkName,
      registrations: []
    });
    await event.save();
    res.status(201).json({ success: true, event });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
