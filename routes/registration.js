/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/
// routes/registrationRoutes.js

const express = require("express");
const router = express.Router();

const {
  getRegistrationsByEvent,
  createRegistration,
} = require("../controllers/registration");


// GET /registrations?event=xxx
router.get("/", getRegistrationsByEvent);


// POST /registrations
router.post("/", createRegistration);


module.exports = router;