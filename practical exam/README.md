# Faculty Attendance API

A Node.js, Express, and MongoDB REST API for faculty management, authentication, and attendance tracking.

Live Link : https://practical-exam-gthr.onrender.com

video Link : https://drive.google.com/file/d/168o6DD0_KFHcwbaY2TA7T95QfFylOVNi/view?usp=drive_link

<img width="1515" height="1030" alt="Screenshot 2026-12-30 150656" src="https://github.com/user-attachments/assets/73879bd8-8234-4196-9fca-5920d8280c72" />

<img width="1512" height="1021" alt="Screenshot 2026-12-30 150753" src="https://github.com/user-attachments/assets/19ac1829-9fd3-4163-9f87-436d42d26968" />

<img width="1522" height="1023" alt="Screenshot 2026-12-30 150923" src="https://github.com/user-attachments/assets/2c25166e-9918-4a8a-9891-132b198c94d3" />

<img width="1520" height="1020" alt="Screenshot 2026-12-30 151122" src="https://github.com/user-attachments/assets/72d54892-2bf5-46a4-bbf6-46b4e3cc3e89" />

<img width="1518" height="1025" alt="Screenshot 2026-12-30 171909" src="https://github.com/user-attachments/assets/7696419d-d2e8-4d0f-8390-8f226411183b" />

<img width="1526" height="1025" alt="Screenshot 2026-12-30 172134" src="https://github.com/user-attachments/assets/95eb7670-be8c-4faa-af09-d38472d12481" />

<img width="1530" height="1021" alt="Screenshot 2026-12-30 171635" src="https://github.com/user-attachments/assets/647972fa-9d06-4df7-b479-4cb610775516" />

<img width="1547" height="1022" alt="Screenshot 2026-12-30 165404" src="https://github.com/user-attachments/assets/cbb6d984-f3f4-4d2d-b194-3a8315fae11e" />

<img width="1178" height="998" alt="Screenshot 2026-12-29 161424" src="https://github.com/user-attachments/assets/3738d8e3-4671-410a-8dc0-ba0def744788" />

<img width="1327" height="1035" alt="Screenshot 2026-12-29 161438" src="https://github.com/user-attachments/assets/2478891b-e57a-42dd-86dd-34c06d25ff96" />

## Requirements

- Node.js
- MongoDB Atlas or a local MongoDB server
- Postman (, for testing)


For production:

```bash
npm start
```

## Environment variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-long-random-secret
```

Never commit `.env` to GitHub.

## Authentication flow

1. Create a faculty using `POST /faculty/add`.
2. Login using `POST /faculty/login`.
3. Copy the returned `token`.
4. For protected routes, send this header:

```http
Authorization: Bearer YOUR_TOKEN
```

## API endpoints

Base URL:

```text
http://localhost:5000
```

### Faculty

#### Add faculty

```http
POST /faculty/add
Content-Type: application/json
```

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123",
  "role": "faculty",
  "address": "Mumbai"
}
```

#### Login

```http
POST /faculty/login
Content-Type: application/json
```

```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

#### Get faculty by ID

```http
GET /faculty/getById/:id
```

#### Update faculty

```http
PATCH /faculty/update/:id
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json
```

```json
{
  "name": "Updated Name",
  "email": "updated@example.com"
}
```

#### Logout

```http
POST /faculty/logout
Authorization: Bearer YOUR_TOKEN
```

### Attendance

#### Mark attendance

```http
POST /attendance/mark
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json
```

```json
{
  "facultyName": "FACULTY_MONGODB_ID",
  "status": "Present"
}
```

The accepted status values are `Present` and `Absent`.

#### Get today’s attendance

```http
GET /attendance/today
Authorization: Bearer YOUR_TOKEN
```

### Admin

These routes require an authenticated admin user:

```http
DELETE /admin/deleteFaculty/:id
PATCH /admin/updateFaculty/:id
```

## Render deployment

Create a Render **Web Service** connected to this repository.

```text
Runtime: Node
Build command: npm install
Start command: npm start
```

Add these environment variables in Render:

```text
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-long-random-secret
```

Render supplies the `PORT` variable automatically. Configure MongoDB Atlas Network Access so the Render service can connect.
