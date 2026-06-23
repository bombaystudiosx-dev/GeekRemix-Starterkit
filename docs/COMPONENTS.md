# Components Reference

## Core Components

### Button
```tsx
import { Button } from '@/components/core/Button';

<Button 
  onPress={() => {}}
  variant="primary"    // 'primary' | 'secondary' | 'danger' | 'ghost'
  size="md"           // 'sm' | 'md' | 'lg'
  disabled={false}
>
  Click Me
</Button>
```

### Card
```tsx
import { Card } from '@/components/core/Card';

<Card 
  variant="elevated"   // 'flat' | 'elevated' | 'glass'
  padding="md"        // 'sm' | 'md' | 'lg'
>
  Content here
</Card>
```

### Input
```tsx
import { Input } from '@/components/core/Input';

<Input 
  placeholder="Type here..."
  value={text}
  onChangeText={(value) => setText(value)}
  multiline={false}
  editable={true}
/>
```

### Section
```tsx
import { Section } from '@/components/core/Section';

<Section gap="md">  // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  <Text>Item 1</Text>
  <Text>Item 2</Text>
</Section>
```

### Screen
```tsx
import { Screen } from '@/components/core/Screen';

<Screen 
  scrollable={true}
  padding="lg"        // 'sm' | 'md' | 'lg'
>
  Content here
</Screen>
```

## Layout Components

### AppShell
(Coming in Phase 2)

### Sidebar
(Coming in Phase 2)

### Topbar
(Coming in Phase 2)

### PageHeader
(Coming in Phase 2)

### Grid / Stack
(Coming in Phase 2)

## Builder Components

### CommandCard
(Coming in Phase 2)

### PhonePreview
(Coming in Phase 2)

### BlueprintPanel
(Coming in Phase 2)

### TemplateCard
(Coming in Phase 2)

### BlockCard
(Coming in Phase 2)

## Using Tokens

```tsx
import { colors, spacing, typography, effects } from '@/theme/tokens';

// Colors
<Text style={{ color: colors.primary }}>Primary</Text>

// Spacing
<View style={{ padding: spacing.lg }}>Content</View>

// Typography
<Text style={{ fontSize: typography.fontSize2xl }}>Large text</Text>

// Effects
<View style={{ borderRadius: effects.borderRadiusLg }}>Rounded</View>
```

## Component Patterns

### Variant Pattern
All components support variants (appearance options):
```tsx
<Button variant="primary" />   // filled
<Button variant="secondary" /> // outline
<Button variant="danger" />    // destructive
<Button variant="ghost" />     // transparent
```

### Size Pattern
Consistent size options:
```tsx
<Button size="sm" />  // small
<Button size="md" />  // medium (default)
<Button size="lg" />  // large
```

### Padding Pattern
Cards and sections use consistent padding:
```tsx
padding="sm" // small padding
padding="md" // medium padding (default)
padding="lg" // large padding
```

## Creating Custom Components

Keep it simple:

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme/tokens';

interface MyComponentProps {
  title: string;
  children: React.ReactNode;
}

export function MyComponent({ title, children }: MyComponentProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: 12
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md
  }
});
```

## Rules for Components

1. Keep them small (< 100 lines if possible)
2. Use theme tokens, never hardcode values
3. Accept a `style` prop for overrides
4. Use TypeScript interfaces for props
5. No console logs or debugging code
6. No unnecessary dependencies
7. No app-specific logic (keep reusable)

---

See **ARCHITECTURE.md** for folder structure and **THEME_SYSTEM.md** for styling.
