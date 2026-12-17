//What this does: loads your secrets, starts the Express server, lets the website talk to it (cors), lets it read JSON, connects to MongoDB, and only starts listening once the database is connected — same pattern as your dashboard server. The / route is just a “I’m alive” check for now.



require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
 const helperRoutes = require("./routes/helperRoutes");
const app = express();







app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/resources", require("./routes/resourceRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/suggestions", require("./routes/suggestionRoutes"));
 app.use("/api/helper", helperRoutes);


app.get('/', (req, res) => {
  res.send('Home Again Hub server is running');
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log('MongoDB connection error:', err));