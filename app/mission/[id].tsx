import { ScrollView, View, Text, StyleSheet, Dimensions } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { LineChart } from 'react-native-chart-kit';
import { useMissao } from '../../context/MissaoContext';
import { COLORS, FONTS } from '../../constants/theme';

const W = Dimensions.get('window').width - 32;

export default function SensorDetalhe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state } = useMissao();
  const sensor = state.sensores.find(s => s.id === id);

  if (!sensor) return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: COLORS.gray }}>Sensor não encontrado</Text>
    </View>
  );

  const cor = sensor.status === 'CRÍTICO' ? COLORS.red
    : sensor.status === 'ATENÇÃO' ? COLORS.orange : COLORS.green;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.nome}>{sensor.nome}</Text>
      <Text style={[styles.status, { color: cor }]}>● {sensor.status}</Text>

      <View style={[styles.valorCard, { borderColor: cor }]}>
        <Text style={styles.valorLabel}>LEITURA ATUAL</Text>
        <Text style={[styles.valor, { color: cor }]}>
          {typeof sensor.valor === 'number' && sensor.valor > 999
            ? sensor.valor.toLocaleString('pt-BR')
            : sensor.valor}
          <Text style={styles.unidade}> {sensor.unidade}</Text>
        </Text>
      </View>

      <Text style={styles.sectionTitle}>HISTÓRICO DE LEITURAS</Text>
      <View style={styles.chartCard}>
        <LineChart
          data={{
            labels: sensor.historico.map((_, i) =>
              i === 0 ? '-' + (sensor.historico.length - 1) + 's'
              : i === sensor.historico.length - 1 ? 'now' : ''),
            datasets: [{ data: sensor.historico }],
          }}
          width={W - 32}
          height={160}
          withDots
          withInnerLines={false}
          withVerticalLines={false}
          chartConfig={{
            backgroundGradientFrom: COLORS.bgCard,
            backgroundGradientTo: COLORS.bgCard,
            color: () => cor,
            labelColor: () => COLORS.gray,
            strokeWidth: 2,
            dotRadius: 3,
            propsForDots: { r: '3', strokeWidth: '1', stroke: cor },
          }}
          bezier
          style={styles.chart}
        />
      </View>

      <Text style={styles.sectionTitle}>ÚLTIMAS LEITURAS</Text>
      {[...sensor.historico].reverse().map((v, i) => (
        <View key={i} style={styles.leituraRow}>
          <Text style={styles.leituraIndex}>T-{i * 3}s</Text>
          <Text style={styles.leituraValor}>
            {typeof v === 'number' && v > 999 ? v.toLocaleString('pt-BR') : v} {sensor.unidade}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 32 },
  nome: { fontSize: 22, fontWeight: 'bold', color: COLORS.white, marginBottom: 4 },
  status: { fontSize: FONTS.body, letterSpacing: 2, marginBottom: 20 },
  valorCard: {
    backgroundColor: COLORS.bgCard, borderRadius: 12, padding: 20,
    alignItems: 'center', marginBottom: 24, borderWidth: 1,
  },
  valorLabel: { fontSize: FONTS.label, color: COLORS.gray, letterSpacing: 2, marginBottom: 8 },
  valor: { fontSize: 42, fontWeight: 'bold' },
  unidade: { fontSize: 16, fontWeight: 'normal', color: COLORS.gray },
  sectionTitle: { fontSize: FONTS.label, color: COLORS.cyan, letterSpacing: 3, marginBottom: 12 },
  chartCard: { backgroundColor: COLORS.bgCard, borderRadius: 12, padding: 16, marginBottom: 24 },
  chart: { marginLeft: -16 },
  leituraRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    backgroundColor: COLORS.bgCard, borderRadius: 8, padding: 10, marginBottom: 4,
  },
  leituraIndex: { fontSize: FONTS.body, color: COLORS.gray },
  leituraValor: { fontSize: FONTS.body, color: COLORS.white, fontWeight: '500' },
});
