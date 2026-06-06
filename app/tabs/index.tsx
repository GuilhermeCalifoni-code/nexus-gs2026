import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useMissao } from '../../context/MissaoContext';
import { COLORS, FONTS } from '../../constants/theme';

function formatarTempo(segundos: number) {
  const h = Math.floor(segundos / 3600).toString().padStart(2, '0');
  const m = Math.floor((segundos % 3600) / 60).toString().padStart(2, '0');
  const s = (segundos % 60).toString().padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function corStatus(status: string) {
  switch (status) {
    case 'CRÍTICO': return COLORS.red;
    case 'ATENÇÃO': return COLORS.orange;
    case 'OFFLINE': return COLORS.gray;
    default: return COLORS.green;
  }
}

export default function DashboardMissao() {
  const { state, alertasNaoLidos } = useMissao();
  const router = useRouter();

  const criticos = state.sensores.filter(s => s.status === 'CRÍTICO').length;
  const atencao = state.sensores.filter(s => s.status === 'ATENÇÃO').length;
  const nominais = state.sensores.filter(s => s.status === 'NOMINAL').length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* Header da missão */}
      <View style={styles.header}>
        <View>
          <Text style={styles.labelSmall}>MISSÃO ATIVA</Text>
          <Text style={styles.nomeMissao}>{state.nomeMissao}</Text>
          <Text style={styles.fase}>{state.fase}</Text>
        </View>
        <View style={styles.tempoBox}>
          <Text style={styles.labelSmall}>T+</Text>
          <Text style={styles.tempo}>{formatarTempo(state.tempoCorrido)}</Text>
        </View>
      </View>

      {/* Linha de status */}
      <View style={styles.statusRow}>
        <View style={[styles.statusChip, { borderColor: COLORS.green }]}>
          <Text style={[styles.statusNum, { color: COLORS.green }]}>{nominais}</Text>
          <Text style={styles.statusLabel}>NOMINAIS</Text>
        </View>
        <View style={[styles.statusChip, { borderColor: COLORS.orange }]}>
          <Text style={[styles.statusNum, { color: COLORS.orange }]}>{atencao}</Text>
          <Text style={styles.statusLabel}>ATENÇÃO</Text>
        </View>
        <View style={[styles.statusChip, { borderColor: COLORS.red }]}>
          <Text style={[styles.statusNum, { color: COLORS.red }]}>{criticos}</Text>
          <Text style={styles.statusLabel}>CRÍTICOS</Text>
        </View>
        <TouchableOpacity
          style={[styles.statusChip, { borderColor: COLORS.cyan }]}
          onPress={() => router.push('/tabs/alertas')}
        >
          <Text style={[styles.statusNum, { color: COLORS.cyan }]}>{alertasNaoLidos}</Text>
          <Text style={styles.statusLabel}>ALERTAS</Text>
        </TouchableOpacity>
      </View>

      {/* Sensores principais */}
      <Text style={styles.sectionTitle}>SISTEMAS CRÍTICOS</Text>

      {state.sensores.map(sensor => (
        <TouchableOpacity
          key={sensor.id}
          style={styles.sensorCard}
          onPress={() => router.push(`/mission/${sensor.id}`)}
        >
          <View style={styles.sensorLeft}>
            <View style={[styles.statusDot, { backgroundColor: corStatus(sensor.status) }]} />
            <View>
              <Text style={styles.sensorNome}>{sensor.nome}</Text>
              <Text style={[styles.sensorStatus, { color: corStatus(sensor.status) }]}>
                {sensor.status}
              </Text>
            </View>
          </View>
          <View style={styles.sensorRight}>
            <Text style={styles.sensorValor}>
              {typeof sensor.valor === 'number' && sensor.valor > 999
                ? sensor.valor.toLocaleString('pt-BR')
                : sensor.valor}
              <Text style={styles.sensorUnidade}> {sensor.unidade}</Text>
            </Text>
            <Ionicons name="chevron-forward" size={16} color={COLORS.gray} />
          </View>
        </TouchableOpacity>
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 32 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.cyan,
  },
  labelSmall: { fontSize: FONTS.label, color: COLORS.cyan, letterSpacing: 2, marginBottom: 4 },
  nomeMissao: { fontSize: 24, fontWeight: 'bold', color: COLORS.white, letterSpacing: 1 },
  fase: { fontSize: FONTS.body, color: COLORS.lightgray, marginTop: 2 },
  tempoBox: { alignItems: 'flex-end' },
  tempo: { fontSize: 20, fontWeight: 'bold', color: COLORS.cyan, fontVariant: ['tabular-nums'] },
  statusRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  statusChip: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
  },
  statusNum: { fontSize: 22, fontWeight: 'bold' },
  statusLabel: { fontSize: 8, color: COLORS.gray, letterSpacing: 1, marginTop: 2 },
  sectionTitle: {
    fontSize: FONTS.label,
    color: COLORS.cyan,
    letterSpacing: 3,
    marginBottom: 12,
  },
  sensorCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sensorLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
  sensorNome: { fontSize: FONTS.body, color: COLORS.white, fontWeight: '500' },
  sensorStatus: { fontSize: FONTS.small, letterSpacing: 1, marginTop: 2 },
  sensorRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sensorValor: { fontSize: 16, fontWeight: 'bold', color: COLORS.offwhite },
  sensorUnidade: { fontSize: FONTS.small, color: COLORS.gray, fontWeight: 'normal' },
});
