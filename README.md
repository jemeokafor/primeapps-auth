# PrimeApps Auth Module

JWT-based authentication module with role-based access control for PrimeApps.

## Features

- ✅ JWT Authentication (Access + Refresh Tokens)
- ✅ Role System: Admin, Operator, Viewer
- ✅ bcrypt Password Hashing
- ✅ Protected Route Middleware
- ✅ PostgreSQL + Prisma ORM
- ✅ Token Refresh & Logout
- ✅ Session Management

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/login` | Login and get tokens | No |
| POST | `/api/auth/refresh` | Refresh access token | No |
| POST | `/api/auth/logout` | Logout (invalidate token) | No |
| POST | `/api/auth/logout-all` | Logout from all devices | Yes |
| GET | `/api/auth/me` | Get current user info | Yes |

### Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/` | API info |

## Quick Start

### Local Development

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
```bash
cp .env .env.local
# Edit .env.local with your database credentials
```

3. **Run with Docker Compose:**
```bash
docker-compose up -d
```

4. **Or run locally with PostgreSQL:**
```bash
# Setup database
npx prisma migrate dev
npx prisma db seed

# Start server
npm run dev
```

### Test Users (After Seeding)

| Email | Password | Role |
|-------|----------|------|
| admin@primeapps.com | Admin123! | ADMIN |
| operator@primeapps.com | Operator123! | OPERATOR |
| viewer@primeapps.com | Viewer123! | VIEWER |

## API Usage Examples

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@primeapps.com",
    "password": "Admin123!"
  }'
```

Response:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "...",
      "email": "admin@primeapps.com",
      "role": "ADMIN"
    },
    "tokens": {
      "accessToken": "eyJ...",
      "refreshToken": "eyJ...",
      "expiresIn": "15m"
    }
  }
}
```

### Get Current User
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer <access_token>"
```

### Refresh Token
```bash
curl -X POST http://localhost:3000/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "<refresh_token>"
  }'
```

### Logout
```bash
curl -X POST http://localhost:3000/api/auth/logout \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "<refresh_token>"
  }'
```

## Deployment to Railway

### Option 1: Railway CLI (Recommended)

1. **Install Railway CLI:**
```bash
npm install -g @railway/cli
```

2. **Login:**
```bash
railway login
```

3. **Create project and deploy:**
```bash
railway init
railway up
```

4. **Add PostgreSQL database:**
```bash
railway add --database postgres
```

5. **Set environment variables:**
```bash
railway variables set JWT_SECRET="your-secret"
railway variables set JWT_REFRESH_SECRET="your-refresh-secret"
```

### Option 2: Railway Dashboard

1. Push code to GitHub
2. Create new project in Railway Dashboard
3. Deploy from GitHub repo
4. Add PostgreSQL plugin
5. Set environment variables in Dashboard

### Option 3: Docker Deployment

```bash
# Build image
docker build -t primeapps-auth .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  -e JWT_SECRET="..." \
  -e JWT_REFRESH_SECRET="..." \
  primeapps-auth
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `JWT_SECRET` | JWT signing secret | Required |
| `JWT_REFRESH_SECRET` | Refresh token signing secret | Required |
| `JWT_EXPIRES_IN` | Access token expiry | 15m |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token expiry | 7d |

## Database Schema

```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  role      Role     @default(OPERATOR)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  refreshTokens RefreshToken[]
}

enum Role {
  ADMIN
  OPERATOR
  VIEWER
}

model RefreshToken {
  id        String   @id @default(uuid())
  token     String   @unique
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  expiresAt DateTime
  createdAt DateTime @default(now())
}
```

## Scripts

```bash
npm run dev          # Development with hot reload
npm start            # Production start
npm run db:migrate   # Run database migrations
npm run db:generate  # Generate Prisma client
npm run db:seed      # Seed test users
npm run db:studio    # Open Prisma Studio
```

## Security Notes

- Always use strong JWT secrets in production
- Access tokens expire in 15 minutes (configurable)
- Refresh tokens expire in 7 days
- Passwords are hashed with bcrypt (10 rounds)
- Refresh tokens are stored in database for invalidation
- CORS enabled for cross-origin requests

## License

ISC
