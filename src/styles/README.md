# Horse Racing Game Styles

## Styles Structure

### 1. `variables.css` - CSS Variables

Contains all main variables for:

- Colors (primary, background, text)
- Sizes and spacing
- Typography
- Breakpoints
- Z-index values
- Dark theme support

### 2. `utilities.css` - Utility Classes

Contains reusable styles:

- `.table-row`, `.col-pos`, `.col-name` - for tables
- `.btn` - for buttons
- Mobile adaptations

## Usage

### CSS Variables

```css
.my-component {
  background: var(--bg-primary);
  color: var(--text-primary);
  padding: var(--spacing-md);
  border-radius: var(--border-radius);
}
```

### Utility Classes

```html
<div class="table-row">
  <span class="col-pos">1</span>
  <span class="col-name">Horse Name</span>
</div>

<button class="btn">Click me</button>
```

## Mobile Adaptation

All components are adapted for mobile devices with a `768px` breakpoint:

- Vertical element layout
- Reduced padding and font sizes
- Optimized container heights
- Improved readability on small screens

## Dark Theme

Automatically detected through `prefers-color-scheme: dark` and overrides CSS variables.

## Recommendations

1. **Use CSS variables** instead of hardcoded values
2. **Apply utility classes** for common styles
3. **Test on mobile devices** when changing styles
4. **Follow DRY principle** - don't duplicate styles
