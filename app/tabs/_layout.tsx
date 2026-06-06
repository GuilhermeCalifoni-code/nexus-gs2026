import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/theme';
import { useMissao } from '../../context/MissaoContext';

function AlertaBadge() {
  const { alertasNaoLidos } = useMissao();
  if (!alertasNaoLidos) return null;
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{alertasNaoLidos > 9 ? '9+' : alertasNaoLidos}</Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: COLORS.bgNav,
          borderTopColor: COLORS.bgCard,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: COLORS.cyan,
        tabBarInactiveTintColor: COLORS.gray,
        headerStyle: { backgroundColor: COLORS.bgNav },
        headerTintColor: COLORS.white,
        headerTitleStyle: { fontWeight: 'bold', letterSpacing: 2 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'MISSÃO',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="planet-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="sensores"
        options={{
          title: 'SENSORES',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="pulse-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="telemetria"
        options={{
          title: 'TELEMETRIA',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="stats-chart-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="alertas"
        options={{
          title: 'ALERTAS',
          tabBarIcon: ({ color, size }) => (
            <View>
              <Ionicons name="warning-outline" size={size} color={color} />
              <AlertaBadge />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="config"
        options={{
          title: 'CONFIG',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: COLORS.red,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: 'bold',
  },
});
