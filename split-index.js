#!/usr/bin/env node

/**
 * Script to split index.js into separate files based on FILE: comments
 * Usage: node split-index.js index.js
 */

const fs = require("fs");
const path = require("path");

// Check if index.js path is provided
const indexPath = process.argv[2];
if (!indexPath) {
  console.error("❌ Please provide the path to index.js");
  console.error("Usage: node split-index.js index.js");
  process.exit(1);
}

// Check if file exists
if (!fs.existsSync(indexPath)) {
  console.error(`❌ File not found: ${indexPath}`);
  process.exit(1);
}

console.log("🚀 Starting to split index.js...\n");

// Read the entire index.js file
const content = fs.readFileSync(indexPath, "utf8");

// Split by FILE: comments
const fileRegex = /\/\/ FILE: (.+?\.js)\n([\s\S]*?)(?=\/\/ FILE:|$)/g;
let match;
let filesCreated = 0;

// Create base directory if it doesn't exist
const baseDir = "js-refresher";
if (!fs.existsSync(baseDir)) {
  fs.mkdirSync(baseDir);
}

// Process each match
while ((match = fileRegex.exec(content)) !== null) {
  const filePath = match[1].trim();
  let fileContent = match[2].trim();

  // Full path including base directory
  const fullPath = path.join(baseDir, filePath);
  const dir = path.dirname(fullPath);

  // Create directory if it doesn't exist
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`📁 Created directory: ${dir}`);
  }

  // Add a newline at the end for clean files
  fileContent = fileContent + "\n";

  // Write the file
  fs.writeFileSync(fullPath, fileContent);
  console.log(`✅ Created: ${filePath}`);
  filesCreated++;
}

// Create README if it doesn't exist
const readmePath = path.join(baseDir, "README.md");
if (!fs.existsSync(readmePath)) {
  const readme = `# JavaScript Refresher

A comprehensive review of modern JavaScript concepts organized by topic.

## Structure

\`\`\`
js-refresher/
├── 01-fundamentals/       # ES6+, scope, types, destructuring
├── 02-data-structures/    # Arrays, objects, sets, maps
├── 03-array-methods/      # map, filter, reduce, etc.
├── 04-functions/          # Arrows, closures, this, FP
├── 05-oop/                # Classes, inheritance
├── 06-async/              # Promises, async/await
├── 07-error-handling/     # try-catch, custom errors
├── 08-strings-regex/      # String methods, regex
├── 09-utilities/          # JSON, timing, patterns
└── 10-exercises/          # Practice problems
\`\`\`

## How to Use

1. Start with \`01-fundamentals\` and work through each folder in order
2. Run any file with: \`node <filename>.js\`
3. Modify examples to test your understanding
4. Complete exercises in \`10-exercises/\`

## Recommended Learning Path

1. **01-fundamentals** - Foundation (start here)
2. **02-data-structures** + **03-array-methods** - Core skills
3. **04-functions** - Modern JS patterns
4. **05-oop** - When you need classes
5. **06-async** - Essential for real-world JS
6. **07-error-handling** - Production readiness
7. **08-strings-regex** + **09-utilities** - Common tasks
8. **10-exercises** - Practice throughout

## Quick Commands

\`\`\`bash
# Run a specific file
node 01-fundamentals/es6-basics.js

# Run all files in a folder
for file in 01-fundamentals/*.js; do node "$file"; done

# Search for a topic
grep -r "map" --include="*.js"
\`\`\`

## Notes

- Each file is standalone and runnable
- Examples use \`console.log\` for output
- Modify and experiment freely
- Some async examples may log out of order
`;

  fs.writeFileSync(readmePath, readme);
  console.log("\n📄 Created: README.md");
}

console.log(`\n✨ Successfully created ${filesCreated} files!`);
console.log(`\n📂 All files are in: ./${baseDir}/`);
console.log("\nNext steps:");
console.log(`  cd ${baseDir}`);
console.log("  node 01-fundamentals/es6-basics.js");
console.log("\nHappy learning! 🚀\n");
