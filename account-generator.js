#!/usr/bin/env node
/**
 * Account Generator for GitHub + DevPost Pool
 * Generates random usernames, passwords, and CSV rows
 * 
 * Usage:
 *   node account-generator.js --count 5
 *   node account-generator.js --count 10 --start-id 11
 */

// Real-sounding first and last names (diverse mix)
const FIRST_NAMES = [
  'Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey',
  'Jamie', 'Riley', 'Avery', 'Quinn', 'Sage',
  'Blake', 'Cameron', 'Dylan', 'Elliot', 'Finley',
  'Harper', 'Kai', 'Logan', 'Max', 'Noah',
  'Parker', 'Reese', 'River', 'Sawyer', 'Skyler',
  'Charlie', 'Drew', 'Eden', 'Emery', 'Grey'
];

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones',
  'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
  'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Perez', 'Thompson', 'White', 'Harris',
  'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson'
];

// Generate strong password (16 chars, mixed case + numbers + special)
function generatePassword() {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const special = '!@#$%&*';
  
  const all = lowercase + uppercase + numbers + special;
  
  // Ensure at least one of each type
  let password = '';
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += special[Math.floor(Math.random() * special.length)];
  
  // Fill the rest (total 16 chars)
  for (let i = 4; i < 16; i++) {
    password += all[Math.floor(Math.random() * all.length)];
  }
  
  // Shuffle the password
  return password.split('').sort(() => Math.random() - 0.5).join('');
}

// Generate username from name (lowercase, no spaces)
function generateUsername(firstName, lastName) {
  const base = (firstName + lastName).toLowerCase().replace(/[^a-z]/g, '');
  const randomNum = Math.floor(Math.random() * 999);
  return `${base}${randomNum}`;
}

// Generate random name
function generateName() {
  const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
  const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
  return { firstName, lastName };
}

// Generate CSV row
function generateAccount(id) {
  const { firstName, lastName } = generateName();
  const email = `agent${id}@west0n.top`;
  const ghUsername = generateUsername(firstName, lastName) + '_gh';
  const devUsername = generateUsername(firstName, lastName) + '_dev';
  const password = generatePassword();
  const today = new Date().toISOString().split('T')[0];
  
  return {
    id,
    email,
    github_username: ghUsername,
    github_password: password,
    devpost_username: devUsername,
    devpost_password: password,
    status: 'pending',
    project: '',
    notes: `Generated ${today}`
  };
}

// Format as CSV row
function formatCSV(account) {
  return `${account.id},${account.email},${account.github_username},${account.github_password},${account.devpost_username},${account.devpost_password},${account.status},${account.project},${account.notes}`;
}

// CLI
function main() {
  const args = process.argv.slice(2);
  let count = 5;
  let startId = 1;
  
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--count' && args[i + 1]) {
      count = parseInt(args[i + 1]);
    }
    if (args[i] === '--start-id' && args[i + 1]) {
      startId = parseInt(args[i + 1]);
    }
  }
  
  console.log(`# Generated ${count} accounts (starting from ID ${startId})\n`);
  console.log('id,email,github_username,github_password,devpost_username,devpost_password,status,project,notes');
  
  for (let i = 0; i < count; i++) {
    const account = generateAccount(startId + i);
    console.log(formatCSV(account));
  }
}

main();
