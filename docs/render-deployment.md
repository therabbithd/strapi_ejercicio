# Render Deployment Playbook

This guide follows the official Strapi 🡒 Render manual and adapts it to this project.

## 1. Prerequisites

- Git repository hosted on GitHub/GitLab with this project.
- Render account with billing enabled (required for the managed PostgreSQL service).
- Cloudinary account with an active upload preset (unsigned preset if you accept uploads from the admin panel only).

## 2. Prepare environment variables

Generate the following secrets (`openssl rand -hex 32` or [1Password](https://1password.com/password-generator/)):

- `APP_KEYS` (comma-separated list of 4 unique strings)
- `API_TOKEN_SALT`
- `ADMIN_JWT_SECRET`
- `TRANSFER_TOKEN_SALT`
- `ENCRYPTION_KEY`
- `JWT_SECRET`

Create a `.env` locally for development (keep it out of source control) using the template below:

```env
HOST=0.0.0.0
PORT=1337

APP_KEYS=<key1>,<key2>,<key3>,<key4>
API_TOKEN_SALT=<random>
ADMIN_JWT_SECRET=<random>
TRANSFER_TOKEN_SALT=<random>
ENCRYPTION_KEY=<random>
JWT_SECRET=<random>

DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db

CLOUDINARY_NAME=<cloudinary-name>
CLOUDINARY_KEY=<cloudinary-key>
CLOUDINARY_SECRET=<cloudinary-secret>
```

## 3. Local verification

1. Install dependencies: `npm install`
2. Run Strapi: `npm run develop`
3. Access the admin panel at `http://localhost:1337/admin`
4. Create the first admin user and confirm the **Media Library → Cloudinary** settings are available.
5. Create sample entries for the `Category` and `Product` collection types and publish them.

## 4. Render provisioning

1. **Create PostgreSQL database**
   - In Render, add a *PostgreSQL* database.
   - Copy the *Internal Database URL*.
   - Note the `DATABASE_HOST`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`, and `DATABASE_NAME` from the connection details.
2. **Create Web Service**
   - New Web Service → Connect repository.
   - Select the branch to deploy.
   - Environment → `Node`.
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run start`
   - Region: choose the closest to your users.

## 5. Configure Render environment variables

Add the following key-value pairs under *Environment*:

| Key | Value |
| --- | ----- |
| `NODE_ENV` | `production` |
| `APP_KEYS` | Same comma-separated list used locally |
| `API_TOKEN_SALT` | Same |
| `ADMIN_JWT_SECRET` | Same |
| `TRANSFER_TOKEN_SALT` | Same |
| `ENCRYPTION_KEY` | Same |
| `JWT_SECRET` | Same |
| `DATABASE_CLIENT` | `postgres` |
| `DATABASE_URL` | Internal Database URL |
| `DATABASE_SSL` | `true` |
| `CLOUDINARY_NAME` | From Cloudinary dashboard |
| `CLOUDINARY_KEY` | From Cloudinary dashboard |
| `CLOUDINARY_SECRET` | From Cloudinary dashboard |
| `PUBLIC_URL` | `https://<your-service>.onrender.com` |

Render injects `PORT` and `RENDER_EXTERNAL_URL` automatically.

## 6. Trigger deployment

1. Click **Manual Deploy → Deploy latest commit**.
2. Wait until the build succeeds and health checks pass.
3. Visit the public URL shown under the service to reach Strapi (`/admin`).
4. Create a production admin account if prompted.

## 7. Bruno API checks

1. Generate an API token in Strapi (`Settings → API Tokens`, create *Full access* or scoped token).
2. In Bruno:
   - Create a new request `GET https://<your-service>.onrender.com/api/categories`.
   - Add header `Authorization: Bearer <token>`.
   - Duplicate the request for products with `GET https://<your-service>.onrender.com/api/products?populate[category]=*`.
3. Execute requests and confirm you receive JSON data that includes the relation payload.

## 8. Suggested video capture flow

1. Start screen recorder.
2. Show Render dashboard with environment variables configured.
3. Open the live Strapi admin (`/admin`) demonstrating:
   - Media Library showing a file stored in Cloudinary (URL preview).
   - Collection types `Category` and `Product`, including the relation field.
4. Open Bruno and run the two GET requests, highlighting the populated category data.
5. End video with the live site URL visible.

Following these steps ensures your deployment aligns with Render’s manual and satisfies the assignment requirements.

