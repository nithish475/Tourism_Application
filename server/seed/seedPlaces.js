const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Place = require('../models/Place'); // this should match your model path

dotenv.config();

// Connect to your MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ Connection Error:", err));

// Sample places data
const samplePlaces = [
  {
    name: "Tirupati Balaji Temple",
    state: "Andhra Pradesh",
    category: "Temple",
    description: "Famous Hindu temple in Tirumala hills.",
    images: ["/images/andhra/tirupati.jpg"],
    bestTimeToVisit: "Nov - Mar",
    thingsToDo: ["Darshan", "Laddu", "Hills view"]
  },
  {
    name: "RK Beach",
    state: "Andhra Pradesh",
    category: "Beach",
    description: "Beautiful beach in Visakhapatnam.",
    images: ["/images/andhra/rkbeach.jpg"],
    bestTimeToVisit: "Oct - Feb",
    thingsToDo: ["Walk on the sand", "Local snacks", "Sunset view"]
  }
];

// Insert into DB
async function seedDB() {
  try {
    await Place.deleteMany({}); // Optional: Clears existing data
    await Place.insertMany(samplePlaces);
    console.log("🌱 Sample data inserted successfully");
    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Seeding Error:", err);
  }
}

seedDB();
