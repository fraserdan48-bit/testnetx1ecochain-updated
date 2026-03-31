# Deploying to Netlify (Static Site)

## Overview
Your X1 EcoChain testnet website is configured for static deployment. The frontend serves the `index.html` file with Web3 wallet connection functionality, and API calls are routed to your Render backend.

## Deployment Steps

### 1. Connect to Netlify
1. Go to [netlify.com](https://netlify.com) and sign in
2. Click "Add new site" → "Import an existing project"
3. Connect your Git repository (GitHub/GitLab/Bitbucket)

### 2. Build Settings
Netlify will automatically detect the `netlify.toml` configuration:

- **Base directory**: `.` (root)
- **Build command**: `echo 'No build step required'` (static site)
- **Publish directory**: `.` (root, where `index.html` is located)

### 3. Environment Variables
Set this environment variable in Netlify's dashboard:

- **Key**: `NEXT_PUBLIC_BACKEND_URL`
- **Value**: `https://testnetx1ecochain.onrender.com`

### 4. Deploy
Click "Deploy site" - Netlify will serve your static files directly.

## Key Configuration Details

- **SPA Routing**: All routes (`/*`) redirect to `/index.html` for client-side routing
- **Static Assets**: All files in the root directory are served as-is
- **API Integration**: Frontend calls your Render backend at the configured URL

## Testing After Deployment

1. Visit your deployed Netlify URL
2. Test wallet connection functionality
3. Verify API calls reach your backend (check Render logs)
4. Confirm Discord notifications are working

## Troubleshooting

- If wallet connection fails, check browser console for Web3 errors
- If API calls fail, verify the `NEXT_PUBLIC_BACKEND_URL` environment variable
- For routing issues, ensure `netlify.toml` redirects are working

## File Structure for Deployment
```
/
├── index.html          # Main landing page
├── assets/            # Static assets (JS, CSS)
├── netlify.toml       # Netlify configuration
└── ...other static files
```