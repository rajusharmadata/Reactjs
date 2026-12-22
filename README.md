# React.js Practice

A series of React practice projects (Vite + React) and a Google-login
full-stack experiment. Each folder is standalone — there is no root app.

## Layout

| Folder | Contents |
|---|---|
| `practice01/` … `practice12/` | Numbered Vite + React practice projects (practice02 nests its app in `practiceDay2/`; some numbers in the sequence are missing) |
| `Googlelogin/Frontend/` | Vite + React frontend for Google login |
| `Googlelogin/Backend/` | Node/Express backend (controllers, models, routes, utils) for the login flow |

## Run one

```bash
cd practice01
npm install
npm run dev
```

For `Googlelogin`, start `Backend/` and `Frontend/` separately; the backend
needs its own environment configuration (see its code for the variable
names — never commit real values).

## Author

**Raju Sharma** — B.Tech CSE '27, Delhi, India

- LinkedIn: [linkedin.com/in/rajukumarlinkd](https://www.linkedin.com/in/rajukumarlinkd)
- Portfolio: [devraju.netlify.app](https://devraju.netlify.app)
- GitHub: [@rajusharmadata](https://github.com/rajusharmadata)
