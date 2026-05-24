# @structa/ui-react

**Structa UI for React — Professional components with MUI-style API**

React 18 component library with fully typed TypeScript props, semantic HTML, and zero-config theming. Built for teams that need production-ready components without the configuration overhead.

---

## Install

```bash
npm install @structa/ui-react @structa/ui
```

## CSS Setup

Import the Structa UI stylesheet once in your app entry point:

```ts
import '@structa/ui/css';
```

---

## Quick Start

```tsx
import { ThemeProvider, Button, Modal, useDisclosure } from '@structa/ui-react';

function App() {
  return (
    <ThemeProvider theme="professional">
      <MyPage />
    </ThemeProvider>
  );
}

function MyPage() {
  const { isOpen, open, close } = useDisclosure();

  return (
    <>
      <Button variant="primary" size="md" onClick={open}>
        Open Modal
      </Button>

      <Modal isOpen={isOpen} onClose={close} title="Welcome to Structa UI">
        <p>Professional components, zero drama.</p>
        <Button variant="outline" onClick={close}>Close</Button>
      </Modal>
    </>
  );
}
```

---

## Components

### Layout
`Box` · `Container` · `Grid` · `GridItem` · `Stack` · `Divider` · `Section` · `Paper` · `AspectRatio` · `ScrollArea`

### Typography
`Typography` · `Link` · `Kbd` · `Code`

### Forms
`Button` · `ButtonGroup` · `IconButton` · `ToggleButton` · `ToggleButtonGroup` · `TextField` · `Textarea` · `NumberInput` · `PasswordInput` · `SearchInput` · `Select` · `Checkbox` · `Radio` · `RadioGroup` · `Switch` · `Slider` · `Rating` · `OTPInput` · `FileUpload` · `Combobox` · `MaskedInput` · `ColorPicker`

### Form Utilities
`Form` · `FormField` · `FormLabel` · `FormInput` · `FormSelect` · `FormTextarea` · `FormCheck` · `FormHelperText` · `InputGroup` · `InputGroupText` · `FormProvider`

### Feedback
`Alert` · `Spinner` · `Skeleton` · `Progress` · `ProgressBar` · `toast` · `ToastContainer`

### Data Display
`Table` · `DataTable` · `List` · `ListItem` · `Card` · `CardHeader` · `CardBody` · `CardFooter` · `Stat` · `StatGroup` · `Badge` · `Chip` · `ChipGroup` · `Tag` · `TagGroup` · `Avatar` · `AvatarGroup` · `Image` · `Icon` · `EmptyState`

### Navigation
`Navbar` · `NavbarNav` · `NavItem` · `NavLink` · `Breadcrumb` · `BreadcrumbItem` · `Tabs` · `Pagination` · `Stepper` · `Menu` · `MenuItem` · `Sidenav` · `SidenavItem` · `SidenavGroup`

### Overlays
`Modal` · `Drawer` · `Dropdown` · `DropdownItem` · `Popover` · `Tooltip`

### Date & Time
`DatePicker` · `DateRangePicker` · `TimePicker` · `DateTimePicker` · `Clock` · `Countdown`

### Utility
`ThemeProvider` · `ThemeToggle` · `VisuallyHidden` · `Portal` · `CopyButton` · `TreeView` · `Accordion` · `Timeline`

### Hooks
`useDisclosure` · `useFocusTrap` · `useMediaQuery` · `useLocalStorage` · `useDebounce` · `useDebouncedCallback` · `useClickOutside`

---

## TypeScript

All props are fully typed. Example:

```tsx
import type { ButtonProps, Size, Variant } from '@structa/ui-react';

function MyButton({ size = 'md', variant = 'primary', ...props }: ButtonProps) {
  return <Button size={size} variant={variant} {...props} />;
}
```

Available shared types: `Variant` · `Size` · `ColorScheme` · `Placement` · `ToastPosition`

---

## Themes

Six built-in themes, switchable at runtime:

```tsx
// Available: 'light' | 'dark' | 'forest' | 'ocean' | 'professional' | 'corporate'
<ThemeProvider theme="professional">
  <App />
</ThemeProvider>
```

Runtime switching:

```tsx
import { useTheme } from '@structa/ui-react';

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Toggle theme
    </button>
  );
}
```

---

## Links

- **Website:** [structa.io](https://structa.io)
- **GitHub:** [AravindS-Wick/structa-ui](https://github.com/AravindS-Wick/structa-ui)
- **npm:** [@structa/ui-react](https://www.npmjs.com/package/@structa/ui-react)

---

## License

MIT
