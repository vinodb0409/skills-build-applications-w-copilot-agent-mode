# Octofit Tracker - React 19 Frontend

A modern React 19 + Vite presentation tier for the Octofit multi-tier fitness tracking application.

## Features

- **React 19** with React Router v7 for seamless navigation
- **Vite** for fast development and optimized production builds
- **Bootstrap 5** for responsive UI components
- **Codespaces-aware API integration** with `import.meta.env.VITE_CODESPACE_NAME`
- **Automatic localhost fallback** when Codespaces environment is not available
- **Component-based architecture** with separate modules for Users, Activities, Teams, Leaderboard, and Workouts

## Environment Configuration

### Required Environment Variables

```bash
VITE_CODESPACE_NAME=your-codespace-name
```

This variable **must be defined** in `.env.local` to use the Codespaces API endpoint. If not set, the app falls back to `http://localhost:8000`.

### Setup

1. **Create `.env.local` file** in the `frontend/` directory:

```bash
# .env.local - GitHub Codespaces name (required for Codespaces)
VITE_CODESPACE_NAME=your-codespace-name
```

2. **Or use the template**:

```bash
cp .env.example .env.local
# Edit .env.local and add your Codespaces name
```

## API Integration

### Configuration

The API base URL is configured in `src/api.js` using Vite environment variables:

```javascript
const getApiBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
  
  if (codespaceName && codespaceName.trim()) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }
  
  // Fallback to localhost for local development
  return 'http://localhost:8000';
};
```

### Features

- ✅ Safe fallback to localhost if `VITE_CODESPACE_NAME` is undefined
- ✅ Automatic API endpoint construction: `https://${VITE_CODESPACE_NAME}-8000.app.github.dev`
- ✅ Error handling and logging
- ✅ Support for paginated and array responses

### API Endpoints Used

- `GET /api/health` - Health check with API base URL
- `GET /api/users` - List all users
- `GET /api/activities` - List all activities
- `GET /api/teams` - Team data (mock)
- `GET /api/leaderboard` - Leaderboard data (mock)
- `GET /api/workouts` - Suggested workouts (mock)

## Project Structure

```
src/
├── main.jsx              # React entry point with BrowserRouter
├── App.jsx               # Main app with routing and navigation
├── api.js                # API configuration (import.meta.env.VITE_CODESPACE_NAME)
├── components/
│   ├── Users.jsx         # Users list component
│   ├── Activities.jsx    # Activities list component
│   ├── Teams.jsx         # Teams grid component
│   ├── Leaderboard.jsx   # Leaderboard rankings
│   └── Workouts.jsx      # Suggested workouts
├── App.css               # Application styles with Bootstrap
├── index.css             # Global styles
└── assets/               # Images and static assets
.env.local                # Environment variables (define VITE_CODESPACE_NAME)
.env.example              # Environment template
```

## Available Scripts

### Development

```bash
npm run dev
```

Starts the Vite development server with Hot Module Replacement (HMR) on `http://localhost:5173`

### Production Build

```bash
npm run build
```

Builds optimized production bundles in the `dist/` directory

### Preview Production Build

```bash
npm run preview
```

Runs a local preview of the production build

### Linting

```bash
npm run lint
```

Runs Oxlint for code quality checks

## Routing

The application uses React Router v7 for client-side navigation:

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Landing page with feature overview |
| `/users` | Users | Display all registered users |
| `/activities` | Activities | Show recent fitness activities |
| `/teams` | Teams | Browse and manage teams |
| `/leaderboard` | Leaderboard | Competition rankings and scores |
| `/workouts` | Workouts | Suggested workout plans |

## Components

### Users Component (`src/components/Users.jsx`)
- Fetches users from `/api/users`
- Displays in a table with ID, Name, Email, and Role
- Shows badge for admin/user roles
- Error handling and loading states

### Activities Component (`src/components/Activities.jsx`)
- Fetches activities from `/api/activities`
- Displays workout details: type, distance, duration, date, calories
- Activity type badges with Bootstrap styling
- Loading states and error handling

### Teams Component (`src/components/Teams.jsx`)
- Displays team cards with member count
- Shows total activities per team
- Interactive "View Details" buttons
- Mock data support

### Leaderboard Component (`src/components/Leaderboard.jsx`)
- Ranked list of top performers
- Shows score and activity count
- Rank badges with warning color
- Mock data support

### Workouts Component (`src/components/Workouts.jsx`)
- Card-based layout for workout suggestions
- Difficulty levels: Easy, Medium, Hard (color-coded)
- Workout type and duration display
- "Start Workout" action buttons
- Mock data support

## Styling

The application uses Bootstrap 5 with custom CSS in `App.css`:

- Responsive navigation bar with mobile support
- Card components with hover effects and shadow transitions
- Table styling with alternating row colors on hover
- Alert states (info, warning, danger, success)
- Footer with API information display
- Print-friendly styles
- Mobile-responsive breakpoints

## Error Handling

Each component includes:
- Loading states while fetching data (Bootstrap spinner)
- Error messages if API calls fail
- Graceful fallbacks for missing data
- User-friendly error notifications

## Response Format Handling

The `getItems()` utility function in `api.js` handles both response formats:

```javascript
// Paginated response: { data: [...], count: N }
// Direct array response: [...]
const items = getItems(response);
```

This ensures compatibility with different API response structures from the backend.

## Development Tips

1. **Hot Module Replacement**: Changes to components are reflected instantly without page reload
2. **Browser DevTools**: React Developer Tools work seamlessly with React 19
3. **Network Tab**: Check the Network tab to see API calls to `http://localhost:8000/api/*`
4. **Console Logs**: API errors are logged to the browser console for debugging
5. **Environment Variables**: Set `VITE_CODESPACE_NAME` in `.env.local` before starting dev server

## Building for Codespaces

When deploying to GitHub Codespaces:

1. Set `VITE_CODESPACE_NAME` in the Codespaces secrets or `.env.local`
   - Example: `VITE_CODESPACE_NAME=my-codespace-abc123xyz`
2. The frontend will automatically construct: `https://my-codespace-abc123xyz-8000.app.github.dev`
3. No additional configuration needed - the fallback handles local development

## Troubleshooting

### Issue: "Cannot find module 'react-router-dom'"

**Solution**: Run `npm install` to install dependencies

### Issue: API returns `undefined-8000` URL

**Solution**: Set `VITE_CODESPACE_NAME` in `.env.local` or the app will use localhost fallback

### Issue: CORS errors from backend

**Solution**: Ensure the backend has CORS enabled and is running on `http://localhost:8000`

### Issue: Hot reload not working

**Solution**: Clear browser cache and restart the dev server with `npm run dev`

### Issue: `import.meta.env.VITE_CODESPACE_NAME` is undefined

**Solution**: Add the variable to `.env.local`:
```bash
VITE_CODESPACE_NAME=your-actual-codespace-name
```

## Dependencies

- **react**: ^19.2.8 - React UI library with latest features
- **react-dom**: ^19.2.8 - React DOM rendering
- **react-router-dom**: ^7.18.2 - Client-side routing
- **bootstrap**: ^5.3.8 - CSS framework
- **vite**: ^8.2.0 - Build tool and dev server
- **@vitejs/plugin-react**: ^6.0.4 - React plugin for Vite using Oxc
- **oxlint**: ^1.75.0 - Fast linting

## Performance Optimizations

- Lazy component rendering with React Router
- Code splitting for route-based bundles
- Image optimization with Vite
- CSS minification in production builds
- Bootstrap's minified CSS for smaller bundle size
- Efficient API response parsing

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers with ES2020+ support
