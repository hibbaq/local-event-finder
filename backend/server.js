const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());

// Events data
const events = [
  {
    id: 1,
    title: "Summer Music Festival",
    date: "June 15, 2026",
    location: "Central Park",
    description: "3 days of amazing live music performances",
    category: "Music",
    image: "🎵",
    price: "$25",
    capacity: 200,
    waitlist: [],
  },
  {
    id: 2,
    title: "Tech Conference 2026",
    date: "May 20, 2026",
    location: "Convention Center",
    description: "Learn about AI and web development",
    category: "Tech",
    image: "💻",
    price: "$50",
    capacity: 150,
    waitlist: [],
  },
  {
    id: 3,
    title: "Food Truck Rally",
    date: "May 25, 2026",
    location: "Downtown Square",
    description: "20+ food trucks serving global cuisine",
    category: "Food",
    image: "🍔",
    price: "$10",
    capacity: 300,
    waitlist: [],
  },
  {
    id: 4,
    title: "Art Exhibition",
    date: "June 5, 2026",
    location: "Modern Art Gallery",
    description: "Local artists showcase their work",
    category: "Art",
    image: "🎨",
    price: "$15",
    capacity: 100,
    waitlist: [],
  },
  {
    id: 5,
    title: "Jazz Night",
    date: "May 18, 2026",
    location: "Blue Note Cafe",
    description: "Live jazz performances",
    category: "Music",
    image: "🎷",
    price: "$20",
    capacity: 80,
    waitlist: [],
  },
  {
    id: 6,
    title: "Startup Pitch Night",
    date: "May 22, 2026",
    location: "Innovation Hub",
    description: "Watch founders pitch to investors",
    category: "Tech",
    image: "🚀",
    price: "$0",
    capacity: 120,
    waitlist: [],
  },
];

// Get all events (with filters)
app.get("/api/events", (req, res) => {
  let filtered = [...events];

  if (req.query.search) {
    filtered = filtered.filter((e) =>
      e.title.toLowerCase().includes(req.query.search.toLowerCase()),
    );
  }

  if (req.query.category && req.query.category !== "all") {
    filtered = filtered.filter((e) => e.category === req.query.category);
  }

  res.json(filtered);
});

// Get single event
app.get("/api/events/:id", (req, res) => {
  const event = events.find((e) => e.id === parseInt(req.params.id));
  res.json(event);
});

// Join waitlist
app.post("/api/waitlist", (req, res) => {
  const { eventId, userName, userEmail } = req.body;
  const event = events.find((e) => e.id === eventId);

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  const position = event.waitlist.length + 1;

  event.waitlist.push({
    id: event.waitlist.length + 1,
    userName,
    userEmail,
    position,
    joinedAt: new Date(),
  });

  res.json({
    message: `✅ Added to waitlist for ${event.title}`,
    position: position,
  });
});

// Get waitlist for an event
app.get("/api/waitlist/:eventId", (req, res) => {
  const event = events.find((e) => e.id === parseInt(req.params.eventId));
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  res.json(event.waitlist);
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`📋 Events available: ${events.length}`);
  console.log(`📍 Try: http://localhost:${PORT}/api/events`);
});
