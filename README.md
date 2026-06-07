# IronTrack 🏋️ — Sistem Menaxhimi Palestre (MERN Stack)

## Teknologjitë e Përdorura

**Frontend:** React 18, Redux Toolkit, React Router v6, Axios  
**Backend:** Node.js, Express.js, MongoDB, Mongoose  
**Autentifikim:** JWT (jsonwebtoken), bcryptjs  

---

## Struktura e Projektit

```
gym-app/
├── backend/
│   ├── controllers/       # Logjika e API (auth, members, classes, equipment)
│   ├── middlewares/        # JWT protect + adminOnly
│   ├── models/             # Mongoose schemas (User, Member, GymClass, Equipment)
│   ├── routes/             # Express routes
│   ├── server.js           # Pika hyrëse e serverit
│   └── .env                # Variablat e mjedisit
└── frontend/
    ├── public/
    └── src/
        ├── pages/          # Login, Register, Dashboard, Members, Classes, Equipment
        ├── components/     # Layout me sidebar
        ├── store/          # Redux slices (auth, members, classes, equipment)
        ├── App.js          # Router + PrivateRoute
        └── index.js        # Entry point
```

---

## Instalimi dhe Ekzekutimi

### 1. Klononi projektin
```bash
git clone <repo-url>
```

### 2. Backend
```bash
cd gym-app/backend
npm install
# Krijoni .env (shih shembullin më poshtë)
npm run dev
```

### `.env` (backend):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/gymdb
JWT_SECRET=gym_super_secret_key_2025
JWT_EXPIRES_IN=7d
```

### 3. Frontend
```bash
cd gym-app/frontend
npm install
npm start
```

Aplikacioni hapet në: **http://localhost:3000**  
API ekzekutohet në: **http://localhost:5000**

---

## API Endpoints

### Auth
| Method | Endpoint | Përshkrimi |
|--------|----------|------------|
| POST | `/api/auth/register` | Regjistrim |
| POST | `/api/auth/login` | Kyçje, kthen JWT |
| GET | `/api/auth/me` | Info e userit aktual (kërkon JWT) |

### Members (kërkon JWT; POST/PUT/DELETE vetëm admin)
| Method | Endpoint | Përshkrimi |
|--------|----------|------------|
| GET | `/api/members` | Merr të gjithë anëtarët |
| GET | `/api/members/:id` | Merr anëtarin sipas ID |
| POST | `/api/members` | Shto anëtar të ri |
| PUT | `/api/members/:id` | Ndrysho anëtarin |
| DELETE | `/api/members/:id` | Fshi anëtarin |

### Classes — `/api/classes` (CRUD i plotë, same pattern)

### Equipment — `/api/equipment` (CRUD i plotë, same pattern)

---

## Funksionalitetet Kryesore

- ✅ **Autentifikim** me JWT + bcrypt + salt
- ✅ **CRUD i plotë** për Anëtarë, Klasa, Pajisje
- ✅ **Middleware** i mbrojtjes së routes (protect + adminOnly)
- ✅ **Redux Toolkit** për state management global
- ✅ **React Router v6** me PrivateRoute
- ✅ **React Hooks** (useState, useEffect, useSelector, useDispatch)
- ✅ **Role-based access** (admin/trainer/member)
- ✅ **Mongoose models** me validim
- ✅ **Kërkim dhe filtrimi** i anëtarëve
