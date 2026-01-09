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
