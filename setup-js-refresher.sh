#!/bin/bash

# JavaScript Refresher Setup Script
# Run with: bash setup-js-refresher.sh

echo "Setting up JavaScript Refresher folder structure..."

# Create main directory
mkdir -p js-refresher
cd js-refresher

# Create all subdirectories
mkdir -p 01-fundamentals
mkdir -p 02-data-structures
mkdir -p 03-array-methods
mkdir -p 04-functions
mkdir -p 05-oop
mkdir -p 06-async
mkdir -p 07-error-handling
mkdir -p 08-strings-regex
mkdir -p 09-utilities
mkdir -p 10-exercises

# Create all files
touch 01-fundamentals/es6-basics.js
touch 01-fundamentals/scope-and-hoisting.js
touch 01-fundamentals/type-coercion.js
touch 01-fundamentals/destructuring.js

touch 02-data-structures/arrays.js
touch 02-data-structures/objects.js
touch 02-data-structures/sets-and-maps.js
touch 02-data-structures/immutability.js

touch 03-array-methods/transformation.js
touch 03-array-methods/searching.js
touch 03-array-methods/manipulation.js
touch 03-array-methods/method-chaining.js

touch 04-functions/arrow-functions.js
touch 04-functions/closures.js
touch 04-functions/higher-order.js
touch 04-functions/this-binding.js
touch 04-functions/functional-patterns.js

touch 05-oop/classes.js
touch 05-oop/inheritance.js
touch 05-oop/getters-setters.js

touch 06-async/promises.js
touch 06-async/async-await.js
touch 06-async/promise-methods.js

touch 07-error-handling/try-catch.js
touch 07-error-handling/custom-errors.js

touch 08-strings-regex/string-methods.js
touch 08-strings-regex/regex.js

touch 09-utilities/json.js
touch 09-utilities/timing.js
touch 09-utilities/performance.js
touch 09-utilities/common-patterns.js

touch 10-exercises/arrays-practice.js
touch 10-exercises/objects-practice.js

# Create README
cat > README.md << 'EOF'
# JavaScript Refresher

A comprehensive review of modern JavaScript concepts organized by topic.

## Structure

```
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
```

## How to Use

1. Start with `01-fundamentals` and work through each folder in order
2. Run any file with: `node <filename>.js`
3. Modify examples to test your understanding
4. Complete exercises in `10-exercises/`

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

```bash
# Run a specific file
node 01-fundamentals/es6-basics.js

# Run all files in a folder
for file in 01-fundamentals/*.js; do node "$file"; done

# Search for a topic
grep -r "map" --include="*.js"
```

## Notes

- Each file is standalone and runnable
- Examples use `console.log` for output
- Modify and experiment freely
- Some async examples may log out of order
EOF

echo ""
echo "✅ Setup complete!"
echo ""
echo "📁 Created structure at: ./js-refresher/"
echo ""
echo "Next steps:"
echo "1. cd js-refresher"
echo "2. Copy code from the artifact into each file"
echo "3. Start with: node 01-fundamentals/es6-basics.js"
echo ""
echo "Happy learning! 🚀"