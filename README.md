# Movie Ticket Booking App (React)

A React-based movie ticket booking application with interactive seat selection.

## Features

- Select from a list of movies
- Choose show date and time
- Interactive seat selection with visual seat map
- Book multiple seats by clicking on available seats
- Enter personal details for booking
- Receive booking confirmation with selected seat numbers

## Technologies Used

- React 18
- Vite
- CSS3

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

1. Fill out the booking form with your preferred movie, date, and time.
2. Select your desired seats by clicking on the available seats in the seat map (gray seats are available, red are selected, dark gray are occupied).
3. Enter your name and email.
4. Click "Book Tickets" to submit the form.
5. View your booking confirmation on the same page, including the specific seat numbers.

## Building for Production

```
npm run build
```

## Files

- `src/App.jsx`: Main React component
- `src/main.jsx`: Entry point
- `src/index.css`: Global styles
- `index.html`: HTML template
- `vite.config.js`: Vite configuration
- `package.json`: Project dependencies

## Requirements

- Node.js 16+
- npm or yarn

## Troubleshooting

- Ensure all fields are filled before submitting.
- Date must be today or in the future.
- If the app doesn't load, check that dependencies are installed and the dev server is running.
- For any issues, verify that Node.js and npm are properly installed.