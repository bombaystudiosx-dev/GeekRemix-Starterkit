import { Stack } from 'expo-router';
import { colors } from '@/theme/tokens';
import { BuilderProvider } from '@/lib/builder/BuilderContext';

export default function RootLayout() {
  return (
    <BuilderProvider>
      <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.surfaceElevated
        },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontWeight: '600',
          color: colors.textPrimary
        },
        contentStyle: {
          backgroundColor: colors.metalDark
        }
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'GeekRemix-Starterkit',
          headerShown: false
        }}
      />
      <Stack.Screen
        name="builder"
        options={{
          title: 'Builder',
          headerBackTitle: 'Back'
        }}
      />
      <Stack.Screen
        name="preview"
        options={{
          title: 'Preview',
          headerBackTitle: 'Back'
        }}
      />
      <Stack.Screen
        name="blueprint"
        options={{
          title: 'Blueprint',
          headerBackTitle: 'Back'
        }}
      />
      <Stack.Screen
        name="templates"
        options={{
          title: 'Templates',
          headerBackTitle: 'Back'
        }}
      />
      <Stack.Screen
        name="export"
        options={{
          title: 'Export',
          headerBackTitle: 'Back'
        }}
      />
      <Stack.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          headerBackTitle: 'Back'
        }}
      />
      <Stack.Screen
        name="settings"
        options={{
          title: 'Settings',
          headerBackTitle: 'Back'
        }}
      />
      </Stack>
    </BuilderProvider>
  );
}
