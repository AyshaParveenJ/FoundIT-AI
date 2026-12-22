# FoundIT AI

FoundIT AI is a MERN stack-based lost and found management application that helps users report lost and found items and identify potential matches.

## Features

- Report lost and found items
- Explore reported items
- View potential matches with match scores
- View dashboard statistics from MongoDB
- View submitted reports
- Form validation and success/error notifications

## Tech Stack

### Frontend
- React.js
- Vite
- Axios
- Tailwind CSS
- Recharts

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

## Project Structure

FoundIT/
  client/       # React frontend
  server/       # Express backend
  README.md

## Setup Instructions

### Prerequisites

- Node.js and npm
- MongoDB Atlas database

### 1. Clone the repository

```bash
git clone https://github.com/AyshaParveenJ/FoundIT-AI.git
cd FoundIT-AI
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
npm run dev
```

### 3. Set up the frontend

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Backend status |
| GET | /api/items | Retrieve all items |
| POST | /api/items | Report a lost or found item |
| GET | /api/items/stats | Retrieve dashboard statistics |
| GET | /api/items/matches | Retrieve potential matches |

## Screenshots

### Dashboard

![FoundIT AI dashboard](screenshots/dashboard.png)

## Testing

### Manual testing

| Test | Result |
|---|---|
| Lost and found item submission | Passed |
| Dashboard statistics from MongoDB | Passed |
| Potential match generation | Passed |
| Invalid date submission | HTTP 400 |
| Future date submission | HTTP 400 |
| Form success and error notifications | Passed |
| Invalid category submission | HTTP 400 |
| Non-string name submission | HTTP 400 |
| Valid report submission | HTTP 201; item saved |

### Validation testing

I tested POST /api/items independently using PowerShell. Invalid dates,
future dates, unsupported categories, and non-string item names each
returned HTTP 400 with success set to false.

A valid lost-item report returned HTTP 201 with success set to true
and the saved item in the response.

## Limitations

- Matching is based on predefined item attributes rather than a trained AI model.
- The application currently requires a running backend and database connection.

## Development with Code0

I used the Code0 VS Code extension to assist with two backend tasks.
The activities below describe the changes and how I checked the results.

### 1. Validate item reports

- **Code0 task:** Improve POST /api/items validation for date format,
  future dates, allowed categories, and string fields. Return HTTP 400
  for invalid input and save trimmed category values.
- **Verification:** I checked the report form's validation and
  success/error notifications.
- **Outcome:** The report flow provides feedback when a submission
  succeeds or fails.

### 2. Rank potential matches

- **Code0 task:** Score candidate matches using name, category,
  location, and date, then sort them by descending score.
- **Verification:** I tested the matches endpoint with a lost black
  wallet and a found black wallet reported at the same location.
- **Outcome:** The endpoint returned one potential match with a
  score of 100.

### 3. Add automated API tests

- **Code0 task:** Add automated tests for report validation,
  successful submissions, dashboard statistics and match ranking
  using Node.js's built-in test runner and mocked model methods.
- **Verification:** I independently ran `npm --prefix server test`
  and confirmed that all four tests passed with zero failures.
- **Outcome:** Added repeatable API tests without connecting to
  MongoDB or modifying stored records.
- **Limitation:** These tests use mocked data and do not verify
  live MongoDB integration.

## Author

Aysha Parveen J.