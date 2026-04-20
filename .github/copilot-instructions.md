---
name: MyExpenditure Project Guidelines
description: "Code style and conventions for the MyExpenditure income & expense tracker. Use when: writing or modifying code in this project."
---

# MyExpenditure Project Guidelines

## Project Overview
MyExpenditure is an interactive web-based income and expense tracker. It features:
- Monthly income and expense data entry
- Real-time total calculations
- Chart visualization with Chart.js
- Bootstrap 5 UI framework
- Responsive, accessible design

## JavaScript Conventions

### Variable & Function Declarations
- **Always use `const`** for variables that won't be reassigned
- **Use `let`** only when reassignment is necessary
- **Never use `var`** — it causes scope-related bugs
- Example:
  ```javascript
  const months = ['Jan', 'Feb', 'Mar'];  // ✅ Good
  let currentMonth = 0;  // ✅ Good only if reassigned
  var oldStyle = 'avoid';  // ❌ Don't use
  ```

### Naming Conventions
- **Use camelCase** for all variable and function names
  ```javascript
  const calculateTotal = (values) => {...}  // ✅ Good
  const user_name = 'John';  // ❌ Don't use snake_case
  ```

### Function Documentation
- **Every function must have a JSDoc comment** with parameters and return type
- Include `@param` and `@returns` tags
- Example:
  ```javascript
  /**
   * Calculate the sum of income and expense for a month
   * @param {number} income - Monthly income value
   * @param {number} expense - Monthly expense value
   * @returns {number} Net income (income - expense)
   */
  const calculateNet = (income, expense) => income - expense;
  ```

### Modern JavaScript Patterns
- Use **arrow functions (`=>`)** for callbacks and simple functions
- Use `const` for function declarations when possible
- Prefer method chaining and functional patterns (`.map()`, `.filter()`, `.forEach()`)

## CSS Conventions

### Class Naming
- Use **kebab-case** for all CSS class names
  ```css
  .income-input { }  /* ✅ Good */
  .incomeInput { }   /* ❌ Don't use camelCase */
  ```

### Custom Properties (CSS Variables)
- Define reusable colors and values in `:root`
- Use descriptive names: `--primary-color`, `--income-color`, `--expense-color`
- Example:
  ```css
  :root {
    --primary-color: #0d6efd;
    --success-color: #198754;
  }
  ```

### Structure
- Group related styles with comments
- Use Bootstrap classes as base, extend with custom styles
- Keep selectors specific to prevent conflicts

## HTML Structure

### Semantics & Accessibility
- Use semantic HTML5 elements (`<nav>`, `<article>`, `<section>`, `<form>`)
- Always include `role`, `aria-controls`, and `aria-selected` attributes on interactive elements
- Example:
  ```html
  <button class="nav-link active" id="data-tab" 
          data-bs-toggle="tab" data-bs-target="#data-content" 
          role="tab" aria-controls="data-content" aria-selected="true">
    Data
  </button>
  ```

### Bootstrap Integration
- Use Bootstrap 5 classes for layout and components
- Combine Bootstrap utilities with custom CSS for styling
- Maintain responsive design (mobile-first approach)

## Code Quality Standards

### Organization
- Group related functions together with section comments
- Keep event listeners organized at the top of the file
- Place utility functions at the end of the file

### Comments
- Add section comments for major code blocks
- Use inline comments only for non-obvious logic
- Avoid over-commenting obvious code

### Best Practices
- Initialize all DOM references when the page loads (`DOMContentLoaded`)
- Use `querySelector` and `querySelectorAll` for DOM selection
- Always validate input values before calculations
- Use `parseFloat()` or `parseInt()` explicitly when converting strings to numbers

## What Not to Do
- ❌ Don't use `var` for variable declarations
- ❌ Don't use snake_case or PascalCase for variables/functions
- ❌ Don't create functions without JSDoc comments
- ❌ Don't mix Bootstrap classes with custom CSS unnecessarily
- ❌ Don't neglect accessibility features (ARIA labels, semantic HTML)
- ❌ Don't hardcode values — use CSS variables or JavaScript constants

## When Modifying Existing Code
1. Maintain the existing style and patterns
2. Add or update JSDoc comments if modifying function signatures
3. Use the established naming conventions
4. Test changes to ensure calculations and UI updates work correctly
5. Keep Bootstrap classes and custom CSS separated for clarity
