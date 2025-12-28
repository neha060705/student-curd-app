# Student Management CRUD App

Simple Node/Express backend with a static frontend for managing students (name + course).

Run locally:

```powershell
npm install
npm start
```

- Backend endpoints:

  - `POST /students` - create student (JSON: {name, course})
  - `GET /students` - list students
  - `PUT /students/:id` - update student
  - `DELETE /students/:id` - delete student

- Frontend: open http://localhost:3000/ after starting server.
