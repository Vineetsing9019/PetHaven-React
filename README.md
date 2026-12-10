# PetHaven - Pet Adoption (React)

A pet adoption website made with **React**. People can browse animals, search them,
and send an adoption request. The admin adds animals and approves or rejects requests.

**Live:** https://vineetsing9019.github.io/PetHaven-React/

This is the **front end only**. There is no backend: the data starts from `src/data.js` and is
saved in the browser with `localStorage`. The same users and animals are in my
Spring Boot PetHaven project (MySQL database `pethaven_db`).

![Home](screenshots/home.png)

## Demo logins

| Role | Email | Password |
|---|---|---|
| Admin | vineet@gmail.com | vineet@123 |
| User | amit@gmail.com | amit@123 |

All 10 users follow the same pattern: `name@gmail.com` / `name@123`
(amit, priya, sneha, rohit, pooja, karan, neha, suresh, anjali).

## Features

- **Visitor:** home page, view all animals, search by name or breed, filter by category and status, animal details, register
- **User:** send an adoption request with a message, see My Requests with status (Pending / Approved / Rejected)
- **Admin:** add, update and delete animals, approve or reject adoption requests, reset demo data
- Works on phone and laptop (Bootstrap grid)

## React topics used

| Topic | Where |
|---|---|
| Components and props | `Animal.jsx` (card gets `obj` prop), `StatusBadge.jsx`, `AnimalForm.jsx` |
| useState | every page (search text, filters, form fields, lists) |
| useEffect with dependency list | `Animals.jsx` filters again when search, category or status changes |
| React Router | `main.jsx` (createBrowserRouter, child routes), `App.jsx` (NavLink, Outlet) |
| URL params | `useParams` in `Details.jsx`, `useSearchParams` in `Animals.jsx` |
| useNavigate / Navigate | after login, add, update, delete; protecting admin pages |
| Forms | `Login.jsx` (useState), `Register.jsx` and `AnimalForm.jsx` (React Hook Form with validation) |
| Conditional rendering | navbar and Details page change for visitor, user and admin |
| Lists with map() and key | animal cards, requests, categories |
| localStorage | `data.js` (getList, saveList), login details |

## Project structure

```
src/
  main.jsx          routes
  App.jsx           navbar + footer + <Outlet />
  data.js           start data and localStorage helpers
  Home.jsx          home page
  Animals.jsx       list + search + filters
  Animal.jsx        one animal card
  Details.jsx       animal details + adopt / update / delete
  Login.jsx, Register.jsx
  MyRequests.jsx    user's requests
  AddAnimal.jsx, UpdateAnimal.jsx, AnimalForm.jsx   admin
  AdminRequests.jsx approve / reject
  AboutUs.jsx, ContactUs.jsx, NotFound.jsx, StatusBadge.jsx
  PetHaven.css
public/images/      animal photos
```

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Screenshots

| Admin: adoption requests | Animal details | Phone |
|---|---|---|
| ![](screenshots/admin-requests.png) | ![](screenshots/details.png) | ![](screenshots/phone.png) |

## Built with

React 19 · Vite · React Router · React Hook Form · Bootstrap 5

---
Vineetsing Girase · [GitHub](https://github.com/Vineetsing9019)
