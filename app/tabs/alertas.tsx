import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useMissao } from '../../context/MissaoContext';
import { COLORS, FONTS } from '../../constants/theme';

function corNivel(nivel: string) {
  switch (nivel) {
    case 'critical': return COLORS.red;
    case 'warning': return COLORS.orange;
    default: return COLORS.cyan;
  }
}

function iconeNivel(nivel: string) {
  switch (nivel) {
    case 'critical': return 'alert-circle';
    case 'warning': return 'warning';
    default: return 'information-circle';
  }
}

function formatarHora(iso: string) {
  try {
    return new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  } catch { return '--:--'; }
}

export default function Alertas() {
  const { state, dispatch, alertasNaoLidos } = useMissao();

  function confirmarLimpar() {
    Alert.alert('Limpar Alertas', 'Deseja apagar todos os alertas?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Limpar', style: 'destructive', onPress: () => dispatch({ type: 'LIMPAR_ALERTAS' }) },
    ]);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>CENTRAL DE ALERTAS</Text>
        {state.alertas.length > 0 && (
          <TouchableOpacity onPress={confirmarLimpar}>
            <Text style={styles.limpar}>LIMPAR</Text>
          </TouchableOpacity>
        )}
      </View>

      {alertasNaoLidos > 0 && (
        <View style={styles.badge}>
          <Ionicons name="alert-circle" size={16} color={COLORS.red} />
          <Text style={styles.badgeText}>{alertasNaoLidos} alerta(s) não lido(s)</Text>
        </View>
      )}

      {state.alertas.length === 0 ? (
        <View style={styles.vazio}>
          <Ionicons name="checkmark-circle-outline" size={48} color={COLORS.green} />
          <Text style={styles.vazioText}>Nenhum alerta ativo</Text>
          <Text style={styles.vazioSub}>Todos os sistemas nominais</Text>
        </View>
      ) : (
        state.alertas.map(alerta => (
          <TouchableOpacity
            key={alerta.id}
            style={[styles.card, { borderLeftColor: corNivel(alerta.nivel), opacity: alerta.lido ? 0.5 : 1 }]}
            onPress={() => dispatch({ type: 'MARCAR_ALERTA_LIDO', payload: alerta.id })}
          >
            <View style={styles.cardHeader}>
              <Ionicons name={iconeNivel(alerta.nivel) as any} size={20} color={corNivel(alerta.nivel)} />
              <Text style={[styles.nivel, { color: corNivel(alerta.nivel) }]}>
                {alerta.nivel.toUpperCase()}
              </Text>
              <Text style={styles.hora}>{formatarHora(alerta.timestamp)}</Text>
              {alerta.lido && <Text style={styles.lido}>✓ LIDO</Text>}
            </View>
            <Text style={styles.mensagem}>{alerta.mensagem}</Text>
            {!alerta.lido && (
              <Text style={styles.toque}>Toque para marcar como lido</Text>
            )}
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 32 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: FONTS.label, color: COLORS.cyan, letterSpacing: 3 },
  limpar: { fontSize: FONTS.small, color: COLORS.red, letterSpacing: 1 },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#2A0A0A', borderRadius: 8, padding: 10,
    marginBottom: 12, borderWidth: 1, borderColor: COLORS.red,
  },
  badgeText: { fontSize: FONTS.body, color: COLORS.red, fontWeight: '600' },
  vazio: { alignItems: 'center', paddingTop: 60, gap: 12 },
  vazioText: { fontSize: 18, color: COLORS.white, fontWeight: '600' },
  vazioSub: { fontSize: FONTS.body, color: COLORS.gray },
  card: {
    backgroundColor: COLORS.bgCard, borderRadius: 10, padding: 14,
    marginBottom: 8, borderLeftWidth: 3,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  nivel: { fontSize: FONTS.small, fontWeight: 'bold', letterSpacing: 1 },
  hora: { fontSize: FONTS.small, color: COLORS.gray, marginLeft: 'auto' },
  lido: { fontSize: FONTS.small, color: COLORS.green, letterSpacing: 1 },
  mensagem: { fontSize: FONTS.body, color: COLORS.offwhite, lineHeight: 20 },
  toque: { fontSize: FONTS.small, color: COLORS.gray, marginTop: 6, fontStyle: 'italic' },
});
