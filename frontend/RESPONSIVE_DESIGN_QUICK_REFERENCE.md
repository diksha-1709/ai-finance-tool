# Responsive Design Quick Reference

## Breakpoints at a Glance

| Device | Width | Layout | Navigation |
|--------|-------|--------|------------|
| Mobile | < 640px | 1 column | Hamburger menu |
| Tablet | 640px - 1024px | 2 columns | Standard nav |
| Desktop | > 1024px | Multi-column | Full nav bar |

## Touch Target Sizes

| Element | Minimum Size | Implementation |
|---------|-------------|----------------|
| Buttons | 44x44px | `min-height: 44px; min-width: 44px;` |
| Links | 44x44px | `min-height: 44px; display: flex;` |
| Form inputs | 44px height | `min-height: 44px;` |
| Icon buttons | 44x44px | `min-width: 44px; min-height: 44px;` |

## Font Sizes for Mobile

| Element | Mobile | Desktop | Reason |
|---------|--------|---------|--------|
| Form inputs | 16px | 1rem | Prevents iOS zoom |
| Body text | 0.95rem | 1rem | Better readability |
| Buttons | 0.95rem | 1rem | Touch-friendly |
| Chart labels | 10px | 12px | Space optimization |

## Grid Patterns

### Dashboard Metrics
```css
/* Desktop */
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));

/* Tablet */
grid-template-columns: repeat(2, 1fr);

/* Mobile */
grid-template-columns: 1fr;
```

### Expense Summary
```css
/* Desktop/Tablet */
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));

/* Mobile */
grid-template-columns: 1fr;
```

## Common Responsive Patterns

### Flex to Stack
```css
/* Desktop */
display: flex;
gap: 1.5rem;

/* Mobile */
@media (max-width: 640px) {
  flex-direction: column;
  gap: 1rem;
}
```

### Hide/Show Elements
```css
/* Show on desktop, hide on mobile */
.desktop-only {
  display: block;
}

@media (max-width: 640px) {
  .desktop-only {
    display: none;
  }
}
```

### Hamburger Menu
```css
/* Hide by default */
.hamburger-btn {
  display: none;
}

/* Show on mobile */
@media (max-width: 768px) {
  .hamburger-btn {
    display: flex;
  }
}
```

## Chart Responsive Settings

| Screen Size | Aspect Ratio (Pie) | Aspect Ratio (Bar) | Legend Position |
|-------------|-------------------|-------------------|-----------------|
| Mobile | 1.2 | 1 | Bottom |
| Desktop | 2 | 1.5 | Right |

## Spacing Scale

| Size | Mobile | Desktop |
|------|--------|---------|
| XS | 0.25rem | 0.25rem |
| SM | 0.5rem | 0.5rem |
| MD | 0.75rem | 1rem |
| LG | 1rem | 1.5rem |
| XL | 1.5rem | 2rem |

## Color Palette

### Primary Colors
- Primary Blue: `#3498db`
- Primary Dark: `#2980b9`
- Success Green: `#27ae60`
- Danger Red: `#e74c3c`
- Warning Orange: `#f39c12`

### Neutral Colors
- Dark Text: `#2c3e50`
- Medium Text: `#7f8c8d`
- Light Text: `#95a5a6`
- Border: `#e0e0e0`
- Background: `#f5f7fa`

### Category Colors
- Food: `#FF6384`
- Travel: `#36A2EB`
- Bills: `#FFCE56`
- Shopping: `#9966FF`
- Health: `#4BC0C0`
- Others: `#95A5A6`

## Animation Timings

| Animation | Duration | Easing |
|-----------|----------|--------|
| Hover effects | 0.3s | ease |
| Menu slide | 0.3s | ease-in-out |
| Fade in | 0.2s | ease-out |
| Transform | 0.2s | ease |

## Accessibility Checklist

- [ ] All interactive elements are 44x44px minimum
- [ ] Focus indicators are visible (2px solid outline)
- [ ] Color contrast meets WCAG AA standards
- [ ] Keyboard navigation works
- [ ] ARIA labels on icon buttons
- [ ] Form inputs have associated labels
- [ ] Error messages are announced
- [ ] Loading states are indicated

## Common CSS Classes

### Buttons
- `.btn` - Base button style
- `.btn-primary` - Primary action button
- `.btn-secondary` - Secondary action button
- `.btn-danger` - Destructive action button
- `.btn-outline` - Outlined button

### Layout
- `.card` - Card container
- `.empty-state` - Empty state message
- `.loading-spinner` - Loading indicator
- `.error-message` - Error display

### Utilities
- `.sr-only` - Screen reader only text
- `.text-ellipsis` - Truncate text with ellipsis

## Testing Quick Commands

### Check Mobile View
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select device or set custom dimensions
4. Test at 375px, 768px, 1024px, 1440px

### Test Touch Targets
1. Enable "Show rulers" in DevTools
2. Measure interactive elements
3. Verify minimum 44x44px
4. Check spacing between targets

### Test Keyboard Navigation
1. Tab through all interactive elements
2. Verify focus indicators are visible
3. Test Enter/Space on buttons
4. Test Escape to close modals

## File Organization

```
frontend/src/
├── App.css                    # Layout, navigation
├── index.css                  # Global styles
└── styles/
    ├── SharedComponents.css   # Reusable components
    ├── AuthPages.css         # Auth pages
    ├── DashboardPage.css     # Dashboard
    ├── ExpensesPage.css      # Expenses
    └── BudgetPage.css        # Budget
```

## Import Order

```javascript
// In App.jsx
import './App.css';
import './styles/SharedComponents.css';
```

## Browser DevTools Shortcuts

| Action | Chrome/Edge | Firefox |
|--------|-------------|---------|
| Toggle DevTools | F12 | F12 |
| Device Toolbar | Ctrl+Shift+M | Ctrl+Shift+M |
| Inspect Element | Ctrl+Shift+C | Ctrl+Shift+C |
| Responsive Design | Ctrl+Shift+M | Ctrl+Shift+M |

## Common Issues & Solutions

### Issue: iOS Zoom on Input Focus
**Solution:** Set font-size to 16px minimum
```css
input {
  font-size: 16px;
}
```

### Issue: Horizontal Scroll on Mobile
**Solution:** Check for fixed widths, use max-width instead
```css
/* Bad */
width: 1200px;

/* Good */
max-width: 1200px;
width: 100%;
```

### Issue: Touch Targets Too Small
**Solution:** Add minimum dimensions
```css
button {
  min-width: 44px;
  min-height: 44px;
}
```

### Issue: Menu Not Closing on Mobile
**Solution:** Add route change listener
```javascript
useEffect(() => {
  setMobileMenuOpen(false);
}, [location]);
```
