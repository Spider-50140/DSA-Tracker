# Deploy `dsa-tracker` to AWS

This repo is prepared for:
- `frontend` on AWS Amplify Hosting
- `backend` on AWS Lightsail with PM2 + Nginx
- MongoDB Atlas free tier for the database

## 1. Local production prep

### Frontend
1. Copy [frontend/.env.example](/Users/satyaprakash/IdeaProjects/portfolio/dsa-tracker/frontend/.env.example) to `frontend/.env`.
2. Set `VITE_API_BASE_URL` for local development:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

### Backend
1. Copy [backend/.env.example](/Users/satyaprakash/IdeaProjects/portfolio/dsa-tracker/backend/.env.example) to `backend/.env`.
2. For local development, use:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/dsa-tracker
JWT_SECRET=replace-this
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

3. In production, `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` are required. The backend now fails fast if they are missing.

## 2. Verify locally

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
npm run build
npm run dev
```

Confirm:
- login works
- admin page opens Swagger from the configured API host
- API requests go to port `5000`

## 3. MongoDB Atlas
1. Create a free Atlas cluster.
2. Create a database user.
3. Copy the connection string into backend `MONGO_URI`.
4. Temporarily allow access from anywhere, then lock it down to the Lightsail static IP later.

## 4. AWS Amplify for the frontend
1. Push this repo to GitHub.
2. In Amplify, connect the repo and branch.
3. Amplify can use [amplify.yml](/Users/satyaprakash/IdeaProjects/portfolio/dsa-tracker/amplify.yml) from the repo root.
4. Add this environment variable in Amplify:

```env
VITE_API_BASE_URL=https://YOUR_BACKEND_DOMAIN/api/v1
```

5. Deploy and note the generated frontend URL.

## 5. AWS Lightsail for the backend
1. Create a Lightsail Linux instance and attach a static IP.
2. SSH into the box and install dependencies:

```bash
sudo apt update
sudo apt install -y nginx git
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

3. Clone the repo:

```bash
git clone <YOUR_REPO_URL> ~/dsa-tracker
cd ~/dsa-tracker/backend
npm ci
```

4. Create a production `.env` in `~/dsa-tracker/backend`:

```env
PORT=5000
NODE_ENV=production
MONGO_URI=your-atlas-uri
JWT_SECRET=your-strong-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=https://YOUR_FRONTEND_DOMAIN
```

5. Start with PM2:

```bash
cd ~/dsa-tracker/backend
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

## 6. Nginx reverse proxy
1. Copy [deploy/nginx/dsa-tracker-api.conf](/Users/satyaprakash/IdeaProjects/portfolio/dsa-tracker/deploy/nginx/dsa-tracker-api.conf) to `/etc/nginx/sites-available/dsa-tracker-api`.
2. Edit `server_name` to your domain or keep `_` temporarily.
3. Enable it:

```bash
sudo ln -s /etc/nginx/sites-available/dsa-tracker-api /etc/nginx/sites-enabled/dsa-tracker-api
sudo nginx -t
sudo systemctl reload nginx
```

4. If using a domain, add HTTPS with Certbot after DNS is pointed.

## 7. Seed data
Warning: the seed script clears existing collections first.

```bash
cd ~/dsa-tracker/backend
npm run seed
```

Default seeded users:
- admin: `admin@email.com` / `admin123`
- student: `student@email.com` / `student123`

Change these credentials if the app is public.

## 8. Final checks
- frontend loads from Amplify
- backend responds through Nginx
- login succeeds
- topics and problems load
- progress persists after refresh
- admin page works
- `/api-docs` opens from the deployed admin page
