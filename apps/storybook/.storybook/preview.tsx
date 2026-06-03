import React from 'react'
import type { Preview, Decorator } from '@storybook/react-vite'
import { ThemeProvider } from '@darack/ui-core'
import '@darack/ui-core/styles'

const withTheme: Decorator = (Story, context) => (
  <ThemeProvider defaultTheme={context.globals['theme'] ?? 'light'}>
    <div style={{ padding: '1.5rem' }}>
      <Story />
    </div>
  </ThemeProvider>
)

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Global theme',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark',  title: 'Dark',  icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [withTheme],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date:  /Date$/i,
      },
    },
    a11y: { test: 'todo' },
  },
}

export default preview
