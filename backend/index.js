require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// Import your models
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

// Import your authentication routes
const authRoute = require("./Routes/AuthRoute");

const app = express();
const { MONGO_URL, PORT } = process.env || 3002;

// 1. DATABASE CONNECTION
// This is the standard and more robust way to connect.
mongoose
  .connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB is connected successfully"))
  .catch((err) => console.error(err));

// 2. MIDDLEWARE
// Using the more specific CORS config and adding middleware needed for auth.
app.use(
  cors({
    origin: ["http://localhost:3000"], // Frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(cookieParser()); // For handling cookies in auth
app.use(express.json()); // Replaces the older bodyParser.json()

// 3. ROUTES
// All your application routes are registered here.
app.use("/", authRoute); // Handles /login, /register, etc.

app.get('/allHoldings', async (req, res) => {
    try {
        const allHoldings = await HoldingsModel.find({});
        res.status(200).json(allHoldings);
    } catch (error) {
        res.status(500).json({ message: "Error fetching holdings", error });
    }
});

app.get('/allPositions', async (req, res) => {
    try {
        const allPositions = await PositionsModel.find({});
        res.status(200).json(allPositions);
    } catch (error) {
        res.status(500).json({ message: "Error fetching positions", error });
    }
});

app.post('/newOrder', async (req, res) => {
    try {
        const newOrder = new OrdersModel({
            name: req.body.name,
            qty: req.body.qty,
            price: req.body.price,
            mode: req.body.mode,
        });
        await newOrder.save();
        res.status(201).send("Order saved!");
    } catch (error) {
        res.status(500).json({ message: "Error saving order", error });
    }
});

// 4. START SERVER
// The server starts listening for requests.
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});