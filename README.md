# 🍕 Pizza Delivery API

A FastAPI-based REST API backend for a pizza delivery system with user authentication, order management, and admin features.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Usage Examples](#usage-examples)

---

## ✨ Features

- **User Authentication** - JWT-based authentication with access and refresh tokens
- **User Registration & Login** - Secure signup and login endpoints
- **Order Management** - Create, read, update, and delete pizza orders
- **Order Status Tracking** - Track order status (PENDING, IN-TRANSIT, DELIVERED)
- **Admin Dashboard** - Staff-only endpoints to view and manage all orders
- **CORS Support** - Cross-origin requests enabled for frontend integration
- **Password Security** - Bcrypt-based password hashing

---

## 🛠 Tech Stack

- **Framework**: FastAPI
- **Database**: PostgreSQL
- **ORM**: SQLAlchemy
- **Authentication**: FastAPI-JWT-Auth
- **Security**: Werkzeug (password hashing)
- **Server**: Uvicorn

---

## 📦 Prerequisites

- Python 3.8+
- PostgreSQL 12+
- pip (Python package manager)

---

## 🚀 Installation

### 1. Clone or Download the Project

```bash
cd "PIZZA DELIVERY API"
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
```

### 3. Activate Virtual Environment

**Windows:**
```bash
venv\Scripts\activate
```

**Mac/Linux:**
```bash
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install fastapi uvicorn sqlalchemy postgresql psycopg2-binary pydantic fastapi-jwt-auth werkzeug sqlalchemy-utils
```

Or use requirements.txt if available:
```bash
pip install -r requirements.txt
```

### 5. Initialize the Database

Create a PostgreSQL database named `Pizza_delivery`:

```bash
python init_db.py
```

---

## ⚙️ Configuration

### Database Configuration

Edit `database.py` and update the connection string:

```python
DATABASE_URL = "postgresql://username:password@localhost:5432/Pizza_delivery"
```

**Parameters:**
- `username`: PostgreSQL username (default: postgres)
- `password`: PostgreSQL password (default: admin)
- `localhost`: Database host
- `5432`: PostgreSQL port
- `Pizza_delivery`: Database name

### JWT Secret Key

The secret key is configured in `main.py`:

```python
class Settings(BaseModel):
    authjwt_secret_key: str = 'b4bb9013c1c03b29b9311ec0df07f3b0d8fd13edd02d5c45b2fa7b86341fa405'
```

**⚠️ Production Note**: Change this to a secure random key for production environments.

---

## 🎯 Running the Server

### Development Mode (with auto-reload)

```bash
uvicorn main:app --reload
```

The API will be available at: `http://127.0.0.1:8000`

### Production Mode

```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

### Access API Documentation

- **Swagger UI**: http://127.0.0.1:8000/docs
- **ReDoc**: http://127.0.0.1:8000/redoc

---

## 📚 API Endpoints

### Authentication Endpoints (`/auth`)

#### 1. **Sign Up** - Create a New User
```
POST /auth/signup
```

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "johndoe@gmail.com",
  "password": "securepassword123",
  "is_staff": false,
  "is_active": true
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "username": "johndoe",
  "email": "johndoe@gmail.com",
  "is_staff": false,
  "is_active": true
}
```

---

#### 2. **Login** - Authenticate User
```
POST /auth/login
```

**Request Body:**
```json
{
  "username": "johndoe",
  "password": "securepassword123"
}
```

**Response (200 OK):**
```json
{
  "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

#### 3. **Refresh Token** - Get New Access Token
```
GET /auth/refresh
```

**Headers:**
```
Authorization: Bearer {refresh_token}
```

**Response (200 OK):**
```json
{
  "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Order Endpoints (`/orders`)

#### 4. **Hello World** - Test Authentication
```
GET /orders/
```

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
{
  "message": "Hello World"
}
```

---

#### 5. **Place an Order** - Create New Order
```
POST /orders/order
```

**Headers:**
```
Authorization: Bearer {access_token}
```

**Request Body:**
```json
{
  "quantity": 2,
  "pizza_size": "LARGE"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "pizza_size": "LARGE",
  "quantity": 2,
  "order_status": "PENDING"
}
```

---

#### 6. **Get All Orders** - Admin Only
```
GET /orders/orders
```

**Headers:**
```
Authorization: Bearer {admin_access_token}
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "quantity": 2,
    "pizza_size": "LARGE",
    "order_status": "PENDING",
    "user_id": 1
  },
  {
    "id": 2,
    "quantity": 1,
    "pizza_size": "SMALL",
    "order_status": "DELIVERED",
    "user_id": 2
  }
]
```

---

#### 7. **Get Order by ID** - Admin Only
```
GET /orders/orders/{id}
```

**Example:**
```
GET /orders/orders/1
```

**Headers:**
```
Authorization: Bearer {admin_access_token}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "quantity": 2,
  "pizza_size": "LARGE",
  "order_status": "PENDING",
  "user_id": 1
}
```

---

#### 8. **Get User's Orders** - Authenticated User
```
GET /orders/user/orders
```

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "quantity": 2,
    "pizza_size": "LARGE",
    "order_status": "PENDING",
    "user_id": 1
  }
]
```

---

#### 9. **Get Specific User Order**
```
GET /orders/user/order/{id}/
```

**Example:**
```
GET /orders/user/order/1/
```

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "quantity": 2,
  "pizza_size": "LARGE",
  "order_status": "PENDING",
  "user_id": 1
}
```

---

#### 10. **Update Order** - Modify Quantity/Size
```
PUT /orders/order/update/{id}/
```

**Example:**
```
PUT /orders/order/update/1/
```

**Headers:**
```
Authorization: Bearer {access_token}
```

**Request Body:**
```json
{
  "quantity": 3,
  "pizza_size": "EXTRA-LARGE"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "quantity": 3,
  "pizza_size": "EXTRA-LARGE",
  "order_status": "PENDING"
}
```

---

#### 11. **Update Order Status** - Admin Only
```
PATCH /orders/order/update/{id}/
```

**Example:**
```
PATCH /orders/order/update/1/
```

**Headers:**
```
Authorization: Bearer {admin_access_token}
```

**Request Body:**
```json
{
  "order_status": "IN-TRANSIT"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "quantity": 2,
  "pizza_size": "LARGE",
  "order_status": "IN-TRANSIT"
}
```

**Valid Status Values:**
- `PENDING`
- `IN-TRANSIT`
- `DELIVERED`

---

#### 12. **Delete Order**
```
DELETE /orders/order/delete/{id}/
```

**Example:**
```
DELETE /orders/order/delete/1/
```

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (204 No Content):**
```
No response body
```

---

## 💡 Usage Examples

### Complete Workflow Example

#### Step 1: Sign Up
```bash
curl -X POST "http://localhost:8000/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "pizzalover",
    "email": "pizzalover@example.com",
    "password": "MySecure123",
    "is_staff": false,
    "is_active": true
  }'
```

#### Step 2: Login
```bash
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "pizzalover",
    "password": "MySecure123"
  }'
```

**Response:**
```json
{
  "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Step 3: Place an Order
```bash
curl -X POST "http://localhost:8000/orders/order" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "quantity": 2,
    "pizza_size": "LARGE"
  }'
```

#### Step 4: Get Your Orders
```bash
curl -X GET "http://localhost:8000/orders/user/orders" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

#### Step 5: Refresh Access Token
```bash
curl -X GET "http://localhost:8000/auth/refresh" \
  -H "Authorization: Bearer YOUR_REFRESH_TOKEN"
```

---

## 🔐 Security Notes

1. **JWT Secret Key**: Change the default secret key in production
2. **Password Hashing**: Passwords are hashed using Werkzeug's `generate_password_hash()`
3. **CORS**: Currently allows all origins (`allow_origins=["*"]`). Restrict in production.
4. **Admin Access**: Only users with `is_staff=true` can access admin endpoints

---

## 📝 File Structure

```
PIZZA DELIVERY API/
├── main.py              # FastAPI app initialization & CORS config
├── auth_routes.py       # Authentication endpoints
├── order_routes.py      # Order management endpoints
├── models.py            # SQLAlchemy models (User, Order)
├── schemas.py           # Pydantic schemas (validation)
├── database.py          # Database connection & session
├── init_db.py           # Database initialization script
└── README.md            # This file
```

---

## ⚠️ Error Handling

The API returns standard HTTP status codes:

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

**Example Error Response:**
```json
{
  "detail": "Invalid Username Or Password"
}
```

---

## 🐛 Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Verify connection string in `database.py`
- Check PostgreSQL user credentials

### JWT Token Errors
- Ensure token is in `Authorization: Bearer {token}` format
- Refresh expired access tokens using `/auth/refresh`

### 405 Method Not Allowed
- Ensure CORS middleware is loaded (already included)
- Check endpoint method matches (GET, POST, etc.)

---

## 📧 Support

For issues or questions, review the API documentation at:
```
http://localhost:8000/docs
```

---

## 📄 License

This project is provided as-is for educational purposes.

---

**Happy Pizza Ordering! 🍕🚀**
