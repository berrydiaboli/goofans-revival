# goofans-revival
Revival of the goofans.com site for the community

# NO AI WILL BE USED IN THIS PROJECT!

# Setup
You will need:
- [node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)
- [PostgreSQL](https://www.postgresql.org/) (for backend only)
- [MinIO](https://github.com/minio/minio/) (for backend only)

Run this in the root of the project to install the required modules.
```sh
pnpm ci
```

## Frontend

Run this in the `site` directory to start the frontend server.
```sh
pnpm run preview
```

OR run this if you are actively developing (this refreshes with your changes while you edit)
```sh
pnpm run dev
```

## Backend

Run this in the `backend` directory to start the backend server. Before running make sure you have a postgres database and a minio bucket set up.
```sh
pnpm start
```

# Credits
Flag icons are taken from https://github.com/rangoo94/famfamfam-flags

Favicon by [Xowerr](https://github.com/xowy64)

Themes (Tomorrow Corporation & World of Goo Chapter 2) by percii.val

Logon with the Sign Painter & Theme (World of Goo Chapter 3) by RavonX
