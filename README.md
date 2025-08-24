# Koutn - React Website

A modern React-based website ready for Firebase hosting.

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Firebase account

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Firebase Deployment

### Initial Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Update the `.firebaserc` file with your project ID
3. Install Firebase CLI globally (if not already installed):
```bash
npm install -g firebase-tools
```

4. Login to Firebase:
```bash
firebase login
```

### Deploy

1. Build the app:
```bash
npm run build
```

2. Deploy to Firebase:
```bash
firebase deploy
```

## Project Structure

```
koutn/
├── public/          # Static files
├── src/             # Source code
│   ├── components/  # React components
│   ├── App.js       # Main App component
│   └── index.js     # Entry point
├── firebase.json    # Firebase configuration
├── .firebaserc      # Firebase project settings
└── package.json     # Dependencies and scripts
```

## Customization

- Update the app title in `public/index.html`
- Modify the main App component in `src/App.js`
- Add new components in `src/components/`
- Update styling in `src/App.css`

## Learn More

- [React Documentation](https://reactjs.org/)
- [Create React App Documentation](https://facebook.github.io/create-react-app/)
- [Firebase Hosting Documentation](https://firebase.google.com/docs/hosting) 