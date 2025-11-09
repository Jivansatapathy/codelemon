# How to Start Client and Server

This guide will help you set up and run both the client (React frontend) and server (Node.js backend) for the Code Lemon Tech application.

## Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** (v16 or higher recommended)
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

## Project Structure

```
Codelemon/
├── client/          # React frontend (Vite)
└── server/          # Node.js backend (Express)
```

## Step 1: Install Dependencies

### Install Client Dependencies

Navigate to the client directory and install dependencies:

```bash
cd client
npm install
```

### Install Server Dependencies

Navigate to the server directory and install dependencies:

```bash
cd server
npm install
```

## Step 2: Environment Configuration

### Server Environment Variables

Create a `.env` file in the `server/` directory with the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

**Example MongoDB URI:**
- Local MongoDB: `mongodb://localhost:27017/codelemon`
- MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/codelemon?retryWrites=true&w=majority`

### Client Environment Variables (Optional)

If you need to configure the API URL, create a `.env` file in the `client/` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## Step 3: Start the Server

Navigate to the server directory and start the server:

### Development Mode (with auto-reload)

```bash
cd server
npm run dev
```

This uses `nodemon` to automatically restart the server when files change.

### Production Mode

```bash
cd server
npm start
```

The server will start on `http://localhost:5000` (or the port specified in your `.env` file).

**Verify the server is running:**
- Open `http://localhost:5000/api/health` in your browser
- You should see: `{"status":"ok","timestamp":"..."}`

## Step 4: Start the Client

Open a **new terminal window** (keep the server running) and navigate to the client directory:

### Development Mode

```bash
cd client
npm run dev
```

The client will start on `http://localhost:5173` (Vite's default port).

The development server will automatically open in your browser, or you can manually navigate to `http://localhost:5173`.

### Build for Production

To create a production build:

```bash
cd client
npm run build
```

This creates an optimized build in the `client/dist/` directory.

### Preview Production Build

To preview the production build locally:

```bash
cd client
npm run preview
```

## Quick Start (Both Together)

If you want to start both at the same time, you can use two terminal windows:

**Terminal 1 - Server:**
```bash
cd server
npm run dev
```

**Terminal 2 - Client:**
```bash
cd client
npm run dev
```

## Available Scripts

### Client Scripts (`client/package.json`)

- `npm run dev` - Start development server (Vite)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Server Scripts (`server/package.json`)

- `npm start` - Start server in production mode
- `npm run dev` - Start server in development mode (with nodemon)

## Troubleshooting

### Server Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running (if using local MongoDB)
   - Verify your `MONGO_URI` in the `.env` file is correct
   - Check your network connection if using MongoDB Atlas

2. **Port Already in Use**
   - Change the `PORT` in your `.env` file to a different port (e.g., 5001)
   - Or stop the process using that port

3. **Module Not Found**
   - Run `npm install` again in the server directory
   - Delete `node_modules` and `package-lock.json`, then run `npm install`

### Client Issues

1. **Cannot Connect to API**
   - Ensure the server is running
   - Check that the API URL in `client/src/utils/api.js` matches your server URL
   - Verify CORS settings in the server

2. **Port Already in Use**
   - Vite will automatically try the next available port
   - Or specify a different port in `vite.config.js`

3. **Build Errors**
   - Clear the `dist` folder and try building again
   - Check for any TypeScript/ESLint errors

## Development Tips

- **Hot Module Replacement (HMR)**: The client uses Vite's HMR, so changes will reflect immediately in the browser
- **Server Auto-reload**: Using `npm run dev` in the server enables nodemon, which automatically restarts the server on file changes
- **API Proxy**: In development, the client is configured to proxy API requests to the server (see `vite.config.js`)

## Production Deployment

### Server Deployment

1. Set production environment variables
2. Build and start the server:
   ```bash
   npm start
   ```

### Client Deployment

1. Build the client:
   ```bash
   npm run build
   ```
2. Deploy the `client/dist/` folder to your hosting service (Netlify, Vercel, etc.)

## Need Help?

If you encounter any issues:
1. Check the console for error messages
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed
4. Check that MongoDB is accessible

