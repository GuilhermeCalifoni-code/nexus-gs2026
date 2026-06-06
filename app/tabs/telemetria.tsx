import { ScrollView, View, Text, StyleSheet, Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { useMissao } from '../../context/MissaoContext';
import { COLORS, FONTS } from '../../constants/theme';

const W = Dimensions.get('window').width - 32;

export default function Telemetria() {
  const { state } = useMissao();

  // Normaliza valores para exibir no mesmo gráfico (% de 0-100)
  const normalizados = state.sensores.map(s => {
    const max = { temp_motor: 500, pressao_cabine: 20, nivel_oxigenio: 25,
                  velocidade: 35000, bateria: 100, sinal: 100 };
    const m = max[s.id as keyof typeof max] || 100;
    return Math.round((s.valor / m) * 100);
  });

  const corBarras = state.sensores.map(s => {
    if (s.status === 'CRÍTICO') return COLORS.red;
    if (s.status === 'ATENÇÃO') return COLORS.orange;
    return COLORS.cyan;
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>TELEMETRIA GERAL</Text>

      {/* Gráfico de barras normalizado */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>ÍNDICE DE SAÚDE DOS SISTEMAS (%)</Text>
        <BarChart
          data={{
            labels: state.sensores.map(s => s.nome.split(' ')[0].substring(0, 5)),
            datasets: [{ data: normalizados }],
          }}
          width={W - 32}
          height={180}
          yAxisLabel=""
          yAxisSuffix="%"
          chartConfig={{
            backgroundGradientFrom: COLORS.bgCard,
            backgroundGradientTo: COLORS.bgCard,
            color: (opacity = 1, index = 0) => corBarras[index] || COLORS.cyan,
            labelColor: () => COLORS.gray,
            barPercentage: 0.6,
          }}
          style={styles.chart}
          showValuesOnTopOfBars
          fromZero
        />
      </View>

      {/* Resumo numérico */}
      <Text style={styles.cardTitle}>VALORES ATUAIS</Text>
      {state.sensores.map(s => (
        <View key={s.id} style={styles.row}>
          <Text style={styles.rowLabel}>{s.nome}</Text>
          <View style={styles.rowRight}>
            <Text style={styles.rowValor}>
              {typeof s.valor === 'number' && s.valor > 999
                ? s.valor.toLocaleString('pt-BR')
                : s.valor} {s.unidade}
            </Text>
            <View style={[styles.chip, {
              backgroundColor: s.status === 'CRÍTICO' ? '#2A0A0A'
                : s.status === 'ATENÇÃO' ? '#2A1800' : '#0A2A14',
              borderColor: s.status === 'CRÍTICO' ? COLORS.red
                : s.status === 'ATENÇÃO' ? COLORS.orange : COLORS.green,
            }]}>
              <Text style={[styles.chipText, {
                color: s.status === 'CRÍTICO' ? COLORS.red
                  : s.status === 'ATENÇÃO' ? COLORS.orange : COLORS.green,
              }]}>{s.status}</Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 32 },
  title: { fontSize: FONTS.label, color: COLORS.cyan, letterSpacing: 3, marginBottom: 16 },
  card: { backgroundColor: COLORS.bgCard, borderRadius: 12, padding: 16, marginBottom: 16 },
  cardTitle: { fontSize: FONTS.label, color: COLORS.gray, letterSpacing: 2, marginBottom: 12 },
  chart: { marginLeft: -16, borderRadius: 0 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: COLORS.bgCard, borderRadius: 8, padding: 12, marginBottom: 6,
  },
  rowLabel: { fontSize: FONTS.body, color: COLORS.lightgray, flex: 1 },
  rowRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rowValor: { fontSize: FONTS.body, color: COLORS.white, fontWeight: '600' },
  chip: { borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2, borderWidth: 1 },
  chipText: { fontSize: 9, fontWeight: 'bold', letterSpacing: 1 },
});
