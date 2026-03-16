// Startup script with better error handling
console.log('Starting Personal Finance Manager...\n');

// Check if .env exists
const fs = require('fs');
if (!fs.existsSync('.env')) {
  console.error('ERROR: .env file not found!');
  console.log('Creating .env file with default values...\n');
  
  const envContent = `PORT=3000
JWT_SECRET=my_super_secret_jwt_key_change_this_in_production_12345
DB_PATH=./database/finance.db
VAPID_PUBLIC_KEY=temp_key_run_npm_run_generate_keys
VAPID_PRIVATE_KEY=temp_key_run_npm_run_generate_keys`;
  
  fs.writeFileSync('.env', envContent);
  console.log('.env file created!\n');
}

// Load environment variables
require('dotenv').config();

// Check dependencies
try {
  require('express');
  require('sql.js');
  require('bcryptjs');
  require('jsonwebtoken');
  require('cors');
  require('node-cron');
  require('web-push');
  console.log('✓ All dependencies loaded successfully\n');
} catch (error) {
  console.error('ERROR: Missing dependencies!');
  console.error('Please run: npm install\n');
  process.exit(1);
}

// Start the server
console.log('Initializing database...');
setTimeout(() => {
  require('./backend/server.js');
}, 1000);
