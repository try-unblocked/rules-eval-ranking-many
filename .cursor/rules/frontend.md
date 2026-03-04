# Frontend Rules

## Component Patterns
- **Must** use functional components with hooks — class components are not allowed
- **Must** provide a unique `key` prop when rendering lists with `.map()`

## Styling
- **Must** use CSS modules or styled-components — inline styles are forbidden

## Accessibility
- **Should** include ARIA labels on all interactive elements (buttons, links, inputs)

## State Management
- **Must** use `useCallback` or `useMemo` for functions/values passed as props to child components to prevent unnecessary re-renders
