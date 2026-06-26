const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5345;

app.use(express.json());

// instruction: setup cors
app.use(cors());
// instruction: setup MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/eventdb")
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((error) => {
    console.log(error);
  });

// instruction: setup routes
const eventRoutes = require("./routes/event");
const organizerRoutes = require("./routes/organizer");
const registrationRoutes = require("./routes/registration");


app.use("/events", eventRoutes);
app.use("/organizers", organizerRoutes);
app.use("/registrations", registrationRoutes);

app.get("/", (req, res) => {
    res.send("Good luck with the exam!");
});

// Server listening
app.listen(port, () => console.log(`Server started on port ${port}`));
