/*
    instruction: setup the routes for the organizer entity according to the following requirements:
    - `GET /organizers`: List all organizers
    - `GET /organizers/:id`: Get a specific organizer by its id
    - `POST /organizers`: Add a new organizer
    - `PUT /organizers/:id`: Update an organizer
    - `DELETE /organizers/:id`: Delete an organizer
*/
// routes/organizerRoutes.js

const express = require("express");
const router = express.Router();

const {
  getOrganizers,
  getOrganizer,
  AddNewOrganizer,
  updateOrganizer,
  deleteOrganizer,
} = require("../controllers/organizer");


// GET /organizers
router.get("/", getOrganizers);

// GET /organizers/:id
router.get("/:id", getOrganizer);

// POST /organizers
router.post("/", AddNewOrganizer);

// PUT /organizers/:id
router.put("/:id", updateOrganizer);

// DELETE /organizers/:id
router.delete("/:id", deleteOrganizer);


module.exports = router;