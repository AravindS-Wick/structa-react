import type { Preview, Decorator } from '@storybook/react';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { ThemeProvider } from '@structa/ui-react';
import './preview.css';
import '../../aravindhan-ui/dist/index.css';
import '../../aravindhan-ui/dist/themes/light.css';
import '../../aravindhan-ui/dist/themes/dark.css';
import '../../aravindhan-ui/dist/themes/forest.css';
import '../../aravindhan-ui/dist/themes/ocean.css';
import '../../aravindhan-ui/dist/themes/professional.css';
import '../../aravindhan-ui/dist/themes/corporate.css';

const ThemeDecorator: Decorator = (Story, context) => {
  const theme = ((context.globals['theme'] as string) ?? 'light').toLowerCase();
  return (
    <ThemeProvider theme={theme as never}>
      <div
        data-av-theme={theme}
        style={{
          padding: '1.5rem',
          minHeight: '100vh',
          color: 'var(--av-theme-color-text-primary, #0f172a)',
          backgroundColor: 'var(--av-theme-color-surface, #ffffff)',
          transition: 'background-color 0.2s ease, color 0.2s ease',
        }}
      >
        <Story />
      </div>
    </ThemeProvider>
  );
};

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute({
      themes: {
        Light: 'light',
        Dark: 'dark',
        Forest: 'forest',
        Ocean: 'ocean',
        Professional: 'professional',
        Corporate: 'corporate',
      },
      defaultTheme: 'Light',
      attributeName: 'data-av-theme',
    }),
    ThemeDecorator,
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'padded',
    backgrounds: { disable: true },
    docs: {
      toc: true,
    },
  },
};

export default preview;
