# MongoDB Setup Guide

## Option 1: Local MongoDB (Recommended for Development)

### Windows Setup

1. **Create MongoDB data directory:**
```bash
mkdir C:\data\db
```

2. **Start MongoDB:**
```bash
mongod
```

Keep this terminal window open while using the application.

### Alternative: Specify Custom Data Path

If you want to use a different directory:
```bash
mongod --dbpath "path\to\your\data\directory"
```

## Option 2: MongoDB Atlas (Cloud - Recommended for Production)

1. **Sign up for MongoDB Atlas:**
   - Go to https://www.mongodb.com/cloud/atlas
   - Create a free account
   - Create a new cluster (free tier available)

2. **Get Connection String:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string

3. **Update Backend .env:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/primetrade?retryWrites=true&w=majority
```

Replace `username`, `password`, and `cluster` with your actual values.

## Verifying MongoDB Connection

### Check if MongoDB is Running

**Windows:**
```bash
# Check if MongoDB service is running
tasklist | findstr mongod
```

**Test Connection:**
```bash
# Connect to MongoDB shell
mongosh
# or
mongo
```

### Common Issues

**Issue: "Data directory not found"**
```bash
# Solution: Create the directory
mkdir C:\data\db
```

**Issue: "Port 27017 already in use"**
```bash
# Solution: Stop existing MongoDB instance
# Windows: Use Task Manager to end mongod.exe process
# Or use a different port:
mongod --port 27018
# Then update backend/.env:
# MONGODB_URI=mongodb://localhost:27018/primetrade
```

**Issue: "Connection refused"**
```bash
# Solution: Make sure MongoDB is running
# Start MongoDB in a separate terminal
mongod
```

## Testing MongoDB Connection

After starting MongoDB, test the connection:

```bash
cd backend
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb://localhost:27017/primetrade').then(() => console.log('✅ Connected!')).catch(err => console.log('❌ Error:', err.message));"
```

## MongoDB Compass (Optional GUI)

For a visual interface to manage your database:

1. Download MongoDB Compass: https://www.mongodb.com/products/compass
2. Install and open
3. Connect to: `mongodb://localhost:27017`
4. Browse your `primetrade` database

## Quick Start Commands

### Start Everything (3 separate terminals)

**Terminal 1 - MongoDB:**
```bash
mongod
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm run dev
```

Then open http://localhost:3000 in your browser.

## Production Deployment

For production, **always use MongoDB Atlas** or another managed MongoDB service:
- Automatic backups
- High availability
- Scalability
- Security features
- No server maintenance

Never run MongoDB on the same server as your application in production.
