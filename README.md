# Travel Booking Server

A Node.js/Express server for a travel booking website with MongoDB integration.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   - Update `.env` file with your MongoDB connection string
   - Replace `<db_username>` and `<db_password>` with your actual MongoDB credentials

3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

### Destinations
- `GET /api/destinations` - Get all destinations
- `POST /api/destinations` - Create a new destination
- `GET /api/destinations/:id` - Get a specific destination

### Bookings
- `GET /api/bookings` - Get all bookings (optional: `?userId=xxx` to filter by user)
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings/:id` - Get a specific booking
- `PUT /api/bookings/:id` - Update a booking
- `DELETE /api/bookings/:id` - Delete a booking

### Users
- `POST /api/users` - Register a new user
- `GET /api/users/:id` - Get user details
- `POST /api/users/login` - User login

### Search
- `GET /api/search/destinations` - Search destinations with filters
  - Query parameters: `query`, `category`, `minPrice`, `maxPrice`

## Database Collections

The server creates three collections in MongoDB:
- `destinations` - Travel destinations information
- `bookings` - User booking records
- `users` - User accounts

## Server Configuration

- Default port: 5000
- CORS enabled for all origins
- JSON body parsing enabled
- Graceful shutdown on SIGINT
