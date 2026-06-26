/*
    instruction: setup the event routes according to the following requirements:
    - `GET /events`: List all events with sorting, pagination and filtering
    - `GET /events/:id`: Get a specific event by its id
    - `POST /events`: Add a new event
    - `PUT /events/:id`: Update an event
    - `DELETE /events/:id`: Delete an event
*/
// routes/eventRoutes.js

const express = require("express");
const router = express.Router();

const {
  getEvents,
  getEvent,
  AddNewEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/event");

// GET /events
router.get("/", getEvents);

// GET /events/:id
router.get("/:id", getEvent);

// POST /events
router.post("/", AddNewEvent);

// PUT /events/:id
router.put("/:id", updateEvent);

// DELETE /events/:id
router.delete("/:id", deleteEvent);

module.exports = router;