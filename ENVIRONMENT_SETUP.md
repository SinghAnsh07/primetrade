# Environment Setup Instructions

## Backend Environment Variables

Create a file named `.env` in the `backend` folder with the following content:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/primetrade
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
NODE_ENV=development
```

**Important Notes:**
- The `.env` file already exists in the backend folder
- Change `JWT_SECRET` to a strong random string for production
- For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string

## Frontend Environment Variables

Create a file named `.env.local` in the `frontend` folder with the following content:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Important Notes:**
- This file needs to be created manually (it's gitignored for security)
- For production, change the URL to your deployed backend URL
- The `NEXT_PUBLIC_` prefix is required for Next.js to expose the variable to the browser

## Production Environment Variables

### Backend (.env for production)
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/primetrade
JWT_SECRET=use_a_very_strong_random_secret_here_at_least_32_characters
NODE_ENV=production
```

### Frontend (.env.production)
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
```

## Security Best Practices

1. **Never commit .env files to git** - They are already in .gitignore
2. **Use strong JWT secrets** - At least 32 characters, random
3. **Use environment-specific values** - Different for dev/staging/production
4. **Rotate secrets regularly** - Especially after team member changes
5. **Use secret management tools** - AWS Secrets Manager, HashiCorp Vault, etc. for production

## Verifying Environment Variables

### Backend
Run this command in the backend folder:
```bash
node -e "require('dotenv').config(); console.log(process.env.PORT, process.env.MONGODB_URI ? 'MongoDB URI set' : 'MongoDB URI missing')"
```

### Frontend
The frontend will show errors in the browser console if environment variables are missing.
