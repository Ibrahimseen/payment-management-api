# Payment Management API

A RESTful Payment Management API built with Node.js, Express.js, and MongoDB. The API simulates Revolut payment processing and provides payment creation, processing, status tracking, refunds, and payment history.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API
- API Key Authentication

## Features

- Create payment orders
- Simulate Revolut payment processing
- Get payment status
- Process payment refunds
- Get payment history
- Configurable API key authentication
- Input validation
- Error handling

## API Endpoints

| Method | Endpoint                         | Description            |
| ------ | -------------------------------- | ---------------------- |
| POST   | `/api/payments/create`           | Create a payment order |
| POST   | `/api/payments/process/:orderId` | Process a payment      |
| GET    | `/api/payments/status/:orderId`  | Get payment status     |
| POST   | `/api/payments/refund/:orderId`  | Refund a payment       |
| GET    | `/api/payments/history`          | Get payment history    |

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
API_KEY=your_api_key
API_KEY_AUTH_ENABLED=true
```

## API Key Authentication

API key authentication is enabled by default:

```env
API_KEY_AUTH_ENABLED=true
```

When authentication is enabled, include the API key in the request header:

```text
x-api-key: your_api_key
```

For local development, authentication can be disabled by setting:

```env
API_KEY_AUTH_ENABLED=false
```

## Project Structure

```payment-api/
├── src/
│ ├── controllers/
│ │ └── paymentController.js
│ ├── database/
│ │ └── connection.js
│ ├── middleware/
│ │ └── apiKeyAuth.js
│ ├── models/
│ │ └── Payment.js
│ ├── routes/
│ │ └── paymentRoutes.js
│ ├── services/
│ │ └── revolutService.js
│ └── server.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation & Setup

Install dependencies:

```bash
npm install
```

Start the server in development mode:

```bash
npm run dev
```

Start the server normally:

```bash
npm start
```

The API will be available at:

```text
http://localhost:5000
```

## Payment Flow

Create a payment order.

Process the payment.

The system simulates a Revolut API response.

Payment status changes to completed.

A transaction ID is generated.

A completed payment can be refunded.

Payment status changes to refunded.

## Example Create Payment Request

### POST /api/payments/create

Request Body:

```json
{
  "amount": 100,
  "currency": "USD",
  "customer": {
    "name": "John Doe",
    "email": "john@example.com"
  },
  "paymentMethod": "card"
}
```

## Notes

The Revolut payment processing is currently simulated for this practical implementation. No real payment is processed.

API key authentication can be enabled or disabled through the environment configuration.
