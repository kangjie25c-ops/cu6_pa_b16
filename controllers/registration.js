/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/
// controllers/registrationController.js

const Registration = require("../models/Registration");

// Get registrations by event
const getRegistrationsByEvent = async (req, res) => {
  try {
    const registrations = await Registration.find({
      event: req.query.event,
    }).populate("event");

    res.status(200).json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// create Registration 
const createRegistration = async (req, res) => {
  try {
    const { event, name, email, phone } = req.body;

    // Check duplicate registration
    const existing = await Registration.findOne({
      event,
      email,
    });

    if (existing) {
      return res.status(400).json({
        message: "Registration already exists",
      });
    }

    const registration = new Registration({
      event,
      name,
      email,
      phone,
    });

    const savedRegistration = await registration.save();

    res.status(201).json(savedRegistration);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getRegistrationsByEvent,
  createRegistration,
};