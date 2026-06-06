import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { MissaoProvider } from '../context/MissaoContext';
import { COLORS } from '../constants/theme';

export default function RootLayout() {
  return (
    <MissaoProvider>
      <StatusBar style="light" backgroundColor={COLORS.bg} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.bgNav },
          headerTintColor: COLORS.white,
          headerTitleStyle: { fontWeight: 'bold', letterSpacing: 2 },
          contentStyle: { backgroundColor: COLORS.bg },
        }}
      >
        <Stack.Screen name="tabs" options={{ headerShown: false }} />
        <Stack.Screen
          name="mission/[id]"
          options={{ title: 'DETALHE DO SENSOR', headerBackTitle: '' }}
        />
        <Stack.Screen
          name="alerts/index"
          options={{ title: 'CENTRAL DE ALERTAS', headerBackTitle: '' }}
        />
      </Stack>
    </MissaoProvider>
  );
}
