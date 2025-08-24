#!/bin/bash

echo "🚀 Building React app..."
npm run build

echo "📦 Deploying to Firebase..."
firebase deploy

echo "✅ Deployment complete!"
echo "🌐 Your site should be live at: https://your-project-id.web.app" 