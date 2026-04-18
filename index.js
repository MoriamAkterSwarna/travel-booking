const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// MongoDB connection
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

let db;
let bookingsCollection;
let destinationsCollection;
let usersCollection;

// Connect to MongoDB
async function run() {
  try {
    await client.connect();
    console.log("Successfully connected to MongoDB!");

    // Create or get database
    db = client.db("travelBookingDB");

    // Create collections
    bookingsCollection = db.collection("bookings");
    destinationsCollection = db.collection("destinations");
    usersCollection = db.collection("users");

    // User API's
    app.get('/api/users', async (req, res) => {
      const users = await usersCollection.find({}).toArray();
      res.json(users);
    });

    app.get('/api/users/:id', async (req, res) => {
      const id = req.params.id;
      const user = await usersCollection.findOne({ _id: ObjectId(id) });
      res.json(user);
    });

    app.post('/api/users', async (req, res) => {
      const user = req.body;
      const result = await usersCollection.insertOne(user);
      res.json(result);
    });

    app.put('/api/users/:id', async (req, res) => {
      const id = req.params.id;
      const user = req.body;
      const result = await usersCollection.updateOne({ _id: ObjectId(id) }, { $set: user });
      res.json(result);
    });

    app.delete('/api/users/:id', async (req, res) => {
      const id = req.params.id;
      const result = await usersCollection.deleteOne({ _id: ObjectId(id) });
      res.json(result);
    });



    // Destination API's
    app.get('/api/destinations', async (req, res) => {
      const destinations = await destinationsCollection.find({}).toArray();
      res.json(destinations);
    });

    app.get('/api/destinations/:id', async (req, res) => {
      const id = req.params.id;
      const destination = await destinationsCollection.findOne({ _id: ObjectId(id) });
      res.json(destination);
    });



    app.post('/api/destinations', async (req, res) => {
      const destination = req.body;
      const result = await destinationsCollection.insertOne(destination);
      res.json(result);
    });


    app.patch('/api/destinations/:id', async (req, res) => {
      const id = req.params.id;
      const destination = req.body;
      const result = await destinationsCollection.updateOne({ _id: ObjectId(id) }, { $set: destination }, { upsert: true });
      res.json(result);
    });

    app.delete('/api/destinations/:id', async (req, res) => {
      const id = req.params.id;
      const result = await destinationsCollection.deleteOne({ _id: ObjectId(id) });
      res.json(result);
    });


    // Booking API's
    app.get('/api/bookings', async (req, res) => {
      const bookings = await bookingsCollection.find({}).toArray();
      res.json(bookings);
    });

    app.get('/api/bookings/:id', async (req, res) => {
      const id = req.params.id;
      const booking = await bookingsCollection.findOne({ _id: ObjectId(id) });
      res.json(booking);
    });

    app.get('/api/bookings/user/:userId', async (req, res) => {
      const userId = req.params.userId;
      const bookings = await bookingsCollection.find({ userId }).toArray();
      res.json(bookings);
    });

    app.post('/api/bookings', async (req, res) => {
      const booking = req.body;
      const result = await bookingsCollection.insertOne(booking);
      res.json(result);
    });

    app.patch('/api/bookings/:id', async (req, res) => {
      const id = req.params.id;
      const booking = req.body;
      // update status as booked or cancelled or pending
      if (booking.status === 'booked' || booking.status === 'cancelled' || booking.status === 'pending') {
        const result = await bookingsCollection.updateOne({ _id: ObjectId(id) }, { $set: booking }, { upsert: true });
        res.json(result);
      } else {
        res.status(400).json({ error: 'Invalid status' });
      }
    });

    app.delete('/api/bookings/:id', async (req, res) => {
      const id = req.params.id;
      const result = await bookingsCollection.deleteOne({ _id: ObjectId(id) });
      res.json(result);
    });







  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
}
run().catch(console.dir);



app.get('/', (req, res) => {
  res.json({ message: 'Travel Booking API Server is running!' });
});



