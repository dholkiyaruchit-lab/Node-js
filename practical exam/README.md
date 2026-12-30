# Faculty Attendance API

A Node.js, Express, and MongoDB REST API for faculty management, authentication, and attendance tracking.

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
