# Mosque Prayer Times Admin Interface

A React TypeScript component for managing daily prayer times in a mosque administration system.

## Features

- **Fetch Prayer Times**: Retrieves current prayer times from a REST API endpoint
- **Edit Prayer Times**: Allows administrators to modify Adhan and Iqamah times for all five daily prayers
- **Form Validation**: Validates time format (HH:mm) and provides real-time error feedback
- **Loading States**: Shows loading indicators during API calls
- **Success/Error Messages**: Displays appropriate feedback for user actions
- **Responsive Design**: Mobile-friendly interface using Tailwind CSS
- **TypeScript**: Full type safety for better development experience

## Prayer Times Covered

- **Fajr** (Dawn Prayer)
- **Dhuhr** (Noon Prayer)
- **Asr** (Afternoon Prayer)
- **Maghrib** (Sunset Prayer)
- **Isha** (Night Prayer)

Each prayer has two time fields:
- **Adhan**: The call to prayer time
- **Iqamah**: The actual prayer start time

## Installation

1. Install the required dependencies:

```bash
npm install react react-dom axios
npm install --save-dev typescript @types/react @types/react-dom
```

2. Ensure Tailwind CSS is configured in your project:

```bash
npm install --save-dev tailwindcss @tailwindcss/forms
```

## Usage

1. Import the component:

```tsx
import AdminPrayerTimes from './AdminPrayerTimes';
```

2. Use it in your React application:

```tsx
function App() {
  return (
    <div className="App">
      <AdminPrayerTimes />
    </div>
  );
}
```

## API Integration

### Fetching Prayer Times

The component fetches prayer times from:
```
GET https://prayer-time-backend.onrender.com/data
```

Expected response format:
```json
{
  "success": true,
  "data": {
    "fajr": { "adhan": "05:30", "iqamah": "05:45" },
    "dhuhr": { "adhan": "12:30", "iqamah": "12:45" },
    "asr": { "adhan": "15:45", "iqamah": "16:00" },
    "maghrib": { "adhan": "18:15", "iqamah": "18:30" },
    "isha": { "adhan": "19:45", "iqamah": "20:00" }
  }
}
```

### Saving Prayer Times

The component sends updates to:
```
POST /api/update-prayer-times
```

Request body format:
```json
{
  "fajr": { "adhan": "05:30", "iqamah": "05:45" },
  "dhuhr": { "adhan": "12:30", "iqamah": "12:45" },
  "asr": { "adhan": "15:45", "iqamah": "16:00" },
  "maghrib": { "adhan": "18:15", "iqamah": "18:30" },
  "isha": { "adhan": "19:45", "iqamah": "20:00" }
}
```

## Authentication (Optional)

To add authentication to this component, you can:

1. Wrap the component with an authentication check:

```tsx
function ProtectedAdminPrayerTimes() {
  const { isAuthenticated, user } = useAuth(); // Your auth hook

  if (!isAuthenticated) {
    return <div>Please log in to access the admin panel.</div>;
  }

  if (!user.isAdmin) {
    return <div>You don't have permission to access this page.</div>;
  }

  return <AdminPrayerTimes />;
}
```

2. Add authentication headers to API requests:

```tsx
// In the component, modify axios calls to include auth headers
const response = await axios.get('https://prayer-time-backend.onrender.com/data', {
  headers: {
    'Authorization': `Bearer ${authToken}`
  }
});
```

## Error Handling

The component includes comprehensive error handling:

- **Network Errors**: Falls back to sample data if API is unavailable
- **Validation Errors**: Real-time form validation with user-friendly messages
- **Save Errors**: Displays appropriate error messages when saving fails

## Styling

The component uses Tailwind CSS classes for styling. Key design features:

- Clean, modern interface
- Responsive grid layout
- Accessible form controls
- Loading and error states
- Success/error message styling

## TypeScript Types

The component includes comprehensive TypeScript interfaces:

```typescript
interface PrayerTime {
  adhan: string;
  iqamah: string;
}

interface PrayerTimes {
  fajr: PrayerTime;
  dhuhr: PrayerTime;
  asr: PrayerTime;
  maghrib: PrayerTime;
  isha: PrayerTime;
}
```

## Browser Support

- Modern browsers with ES6+ support
- Mobile-responsive design
- Accessible form controls

## Development

To run the component in development:

```bash
npm start
```

The component will be available at `http://localhost:3000` (or your configured port).

## License

This component is provided as-is for educational and development purposes.
