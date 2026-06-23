import { Stack } from 'expo-router';
import { mv1Skin } from '../../theme/skins/mv1';

export default function MV1Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: mv1Skin.background.deep,
        },
        headerTintColor: mv1Skin.text.primary,
        headerTitleStyle: {
          color: mv1Skin.text.primary,
          fontWeight: '700',
        },
        contentStyle: {
          backgroundColor: mv1Skin.background.deepest,
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Metallic V1 Builder',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="builder"
        options={{
          title: 'App Builder',
        }}
      />
      <Stack.Screen
        name="preview"
        options={{
          title: 'Preview',
        }}
      />
      <Stack.Screen
        name="blueprint"
        options={{
          title: 'Blueprint',
        }}
      />
      <Stack.Screen
        name="templates"
        options={{
          title: 'Templates',
        }}
      />
      <Stack.Screen
        name="export"
        options={{
          title: 'Export',
        }}
      />
    </Stack>
  );
}
