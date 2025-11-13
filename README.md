# 🚀 Getting started with Strapi

Strapi comes with a full featured [Command Line Interface](https://docs.strapi.io/dev-docs/cli) (CLI) which lets you scaffold and manage your project in seconds.

### `develop`

Start your Strapi application with autoReload enabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-develop)

```
npm run develop
# or
yarn develop
```

### `start`

Start your Strapi application with autoReload disabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-start)

```
npm run start
# or
yarn start
```

### `build`

Build your admin panel. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-build)

```
npm run build
# or
yarn build
```

## ⚙️ Deployment on Render

The project is prepared to follow the official Strapi manual for deploying on [Render](https://docs.strapi.io/dev-docs/deployment/render).

1. **Provision services on Render**
   - Create a *PostgreSQL* database service and copy its internal `DATABASE_URL`.
   - Create a new *Web Service* from this repository. Use build command `npm install && npm run build` and start command `npm run start`.
2. **Configure environment variables** (both locally and in Render):
   - `NODE_ENV=production`
   - `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `ENCRYPTION_KEY`, `JWT_SECRET` (generate unique values).
   - `DATABASE_CLIENT=postgres`
   - `DATABASE_URL=<render-postgres-connection-string>`
   - `DATABASE_SSL=true`
   - `CLOUDINARY_NAME`, `CLOUDINARY_KEY`, `CLOUDINARY_SECRET`
   - `RENDER_EXTERNAL_URL` (Render injects this automatically at runtime)
   - `PUBLIC_URL=https://<your-service>.onrender.com`
3. **Cloudinary integration**
   - Install the provider with `npm install @strapi/provider-upload-cloudinary`.
   - Follow the detailed guide in [`docs/cloudinary-setup.md`](docs/cloudinary-setup.md) to create an account and configure credentials.
   - In Cloudinary, create an upload preset (unsigned) if you need client uploads.
4. **Post-deploy steps**
   - Run the Strapi admin panel once deployed to create the first administrator.
   - In *Settings → Media Library*, confirm Cloudinary is selected.
   - Populate the `Category` and `Product` collection types with sample entries, attach an image to products, and publish them.
5. **API testing**
   - Use Bruno (or any REST client) to call `GET https://<your-service>.onrender.com/api/categories` and `GET https://<your-service>.onrender.com/api/products?populate[category]=*`.
   - Include the `Authorization: Bearer <api-token>` header if the content is secured.

Refer to the Render manual for detailed screenshots and optional CDN or autoscaling steps.

## 🧱 Data Model

Two related collection types are pre-defined:

- `Category`: stores unique names and optional descriptions for product groupings.
- `Product`: includes title, slug, rich description, price (numeric with two decimals), featured image (stored on Cloudinary), and a relation to a `Category`.

The `Category` ↔ `Product` relationship is one-to-many/many-to-one, enabling filtering and population in API queries (e.g. `GET /api/products?populate=category`).

## 📚 Learn more

- [Resource center](https://strapi.io/resource-center) - Strapi resource center.
- [Strapi documentation](https://docs.strapi.io) - Official Strapi documentation.
- [Strapi tutorials](https://strapi.io/tutorials) - List of tutorials made by the core team and the community.
- [Strapi blog](https://strapi.io/blog) - Official Strapi blog containing articles made by the Strapi team and the community.
- [Changelog](https://strapi.io/changelog) - Find out about the Strapi product updates, new features and general improvements.

Feel free to check out the [Strapi GitHub repository](https://github.com/strapi/strapi). Your feedback and contributions are welcome!

## ✨ Community

- [Discord](https://discord.strapi.io) - Come chat with the Strapi community including the core team.
- [Forum](https://forum.strapi.io/) - Place to discuss, ask questions and find answers, show your Strapi project and get feedback or just talk with other Community members.
- [Awesome Strapi](https://github.com/strapi/awesome-strapi) - A curated list of awesome things related to Strapi.

---

<sub>🤫 Psst! [Strapi is hiring](https://strapi.io/careers).</sub>
