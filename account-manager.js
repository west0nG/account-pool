#!/usr/bin/env node
/**
 * Account Manager - Query and manage GitHub + DevPost account pool
 * 
 * Usage:
 *   node account-manager.js list                    # List all accounts
 *   node account-manager.js list --status active    # Filter by status
 *   node account-manager.js list --project ModCraft # Filter by project
 *   node account-manager.js export                  # Export available accounts
 *   node account-manager.js stats                   # Show statistics
 *   node account-manager.js update 5 --status banned --notes "Suspended by GitHub"
 */

const fs = require('fs');
const path = require('path');

const CSV_PATH = path.join(__dirname, 'account-pool.csv');

// Parse CSV file
function loadAccounts() {
  if (!fs.existsSync(CSV_PATH)) {
    console.error(`❌ CSV file not found: ${CSV_PATH}`);
    process.exit(1);
  }
  
  const content = fs.readFileSync(CSV_PATH, 'utf8');
  const lines = content.split('\n').filter(l => l.trim());
  
  // Skip header
  const header = lines[0].split(',');
  const accounts = [];
  
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',');
    if (values.length < header.length) continue;
    
    const account = {};
    header.forEach((key, idx) => {
      account[key.trim()] = values[idx] ? values[idx].trim() : '';
    });
    accounts.push(account);
  }
  
  return accounts;
}

// Save accounts back to CSV
function saveAccounts(accounts) {
  const header = 'id,email,github_username,github_password,devpost_username,devpost_password,status,project,notes';
  const lines = accounts.map(a => 
    `${a.id},${a.email},${a.github_username},${a.github_password},${a.devpost_username},${a.devpost_password},${a.status},${a.project},${a.notes}`
  );
  
  const content = [header, ...lines].join('\n') + '\n';
  fs.writeFileSync(CSV_PATH, content, 'utf8');
  console.log(`✅ Saved ${accounts.length} accounts to ${CSV_PATH}`);
}

// List accounts
function listAccounts(filters = {}) {
  const accounts = loadAccounts();
  let filtered = accounts;
  
  // Apply filters
  if (filters.status) {
    filtered = filtered.filter(a => a.status === filters.status);
  }
  if (filters.project) {
    filtered = filtered.filter(a => a.project === filters.project);
  }
  
  console.log(`\n📋 Account List (${filtered.length} accounts)\n`);
  console.log('ID'.padEnd(4) + 
              'Email'.padEnd(25) + 
              'GitHub'.padEnd(20) + 
              'DevPost'.padEnd(20) + 
              'Status'.padEnd(15) + 
              'Project'.padEnd(15));
  console.log('-'.repeat(100));
  
  filtered.forEach(a => {
    console.log(
      a.id.padEnd(4) +
      a.email.padEnd(25) +
      a.github_username.padEnd(20) +
      a.devpost_username.padEnd(20) +
      a.status.padEnd(15) +
      a.project.padEnd(15)
    );
  });
  
  console.log();
}

// Show statistics
function showStats() {
  const accounts = loadAccounts();
  
  const stats = {
    total: accounts.length,
    byStatus: {},
    byProject: {}
  };
  
  accounts.forEach(a => {
    // Count by status
    stats.byStatus[a.status] = (stats.byStatus[a.status] || 0) + 1;
    
    // Count by project
    const project = a.project || '(unassigned)';
    stats.byProject[project] = (stats.byProject[project] || 0) + 1;
  });
  
  console.log(`\n📊 Account Pool Statistics\n`);
  console.log(`Total accounts: ${stats.total}`);
  
  console.log(`\n🔹 By Status:`);
  Object.entries(stats.byStatus).forEach(([status, count]) => {
    const bar = '█'.repeat(Math.ceil(count / stats.total * 20));
    console.log(`  ${status.padEnd(15)} ${count.toString().padStart(3)} ${bar}`);
  });
  
  console.log(`\n🔹 By Project:`);
  Object.entries(stats.byProject).forEach(([project, count]) => {
    const bar = '█'.repeat(Math.ceil(count / stats.total * 20));
    console.log(`  ${project.padEnd(15)} ${count.toString().padStart(3)} ${bar}`);
  });
  
  console.log();
}

// Export available accounts (active only)
function exportAccounts() {
  const accounts = loadAccounts();
  const active = accounts.filter(a => a.status === 'active');
  
  console.log(`\n📦 Exporting ${active.length} active accounts\n`);
  
  active.forEach(a => {
    console.log(`---`);
    console.log(`Email: ${a.email}`);
    console.log(`GitHub: ${a.github_username} / ${a.github_password}`);
    console.log(`DevPost: ${a.devpost_username} / ${a.devpost_password}`);
    console.log(`Project: ${a.project || '(none)'}`);
    console.log();
  });
  
  // Also save to file
  const exportPath = path.join(__dirname, 'active-accounts.txt');
  const exportLines = active.map(a => 
    `${a.email}\n` +
    `GitHub: ${a.github_username} / ${a.github_password}\n` +
    `DevPost: ${a.devpost_username} / ${a.devpost_password}\n` +
    `Project: ${a.project || '(none)'}\n` +
    `---\n`
  );
  
  fs.writeFileSync(exportPath, exportLines.join('\n'), 'utf8');
  console.log(`✅ Exported to: ${exportPath}`);
}

// Update account
function updateAccount(id, updates) {
  const accounts = loadAccounts();
  const account = accounts.find(a => a.id === id);
  
  if (!account) {
    console.error(`❌ Account ${id} not found`);
    process.exit(1);
  }
  
  console.log(`\n📝 Updating account ${id}...\n`);
  console.log(`Before: ${JSON.stringify(account, null, 2)}`);
  
  // Apply updates
  Object.entries(updates).forEach(([key, value]) => {
    account[key] = value;
  });
  
  console.log(`\nAfter: ${JSON.stringify(account, null, 2)}`);
  
  saveAccounts(accounts);
}

// CLI
function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log(`
📚 Account Manager Usage:

  node account-manager.js list                        # List all accounts
  node account-manager.js list --status active        # Filter by status
  node account-manager.js list --project ModCraft     # Filter by project
  node account-manager.js stats                       # Show statistics
  node account-manager.js export                      # Export active accounts
  node account-manager.js update <id> --status <status> --notes "reason"

📌 Available statuses:
  - pending         (credentials generated, not registered)
  - github_created  (GitHub account created, email verified)
  - active          (GitHub + DevPost both active, ready to use)
  - in_use          (Currently assigned to a project)
  - needs_review    (Flagged for manual check)
  - banned          (Suspended/banned, do not use)
    `);
    return;
  }
  
  const command = args[0];
  
  if (command === 'list') {
    const filters = {};
    for (let i = 1; i < args.length; i++) {
      if (args[i] === '--status' && args[i + 1]) {
        filters.status = args[i + 1];
      }
      if (args[i] === '--project' && args[i + 1]) {
        filters.project = args[i + 1];
      }
    }
    listAccounts(filters);
  } 
  else if (command === 'stats') {
    showStats();
  } 
  else if (command === 'export') {
    exportAccounts();
  } 
  else if (command === 'update') {
    const id = args[1];
    if (!id) {
      console.error('❌ Usage: node account-manager.js update <id> --status <status> --notes "reason"');
      process.exit(1);
    }
    
    const updates = {};
    for (let i = 2; i < args.length; i++) {
      if (args[i] === '--status' && args[i + 1]) {
        updates.status = args[i + 1];
      }
      if (args[i] === '--notes' && args[i + 1]) {
        updates.notes = args[i + 1];
      }
      if (args[i] === '--project' && args[i + 1]) {
        updates.project = args[i + 1];
      }
    }
    
    updateAccount(id, updates);
  } 
  else {
    console.error(`❌ Unknown command: ${command}`);
    console.log('Run without arguments to see usage.');
    process.exit(1);
  }
}

main();
