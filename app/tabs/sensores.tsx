import { ScrollView, View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useMissao } from '../../context/MissaoContext';
import { COLORS, FONTS } from '../../constants/theme';

const W = Dimensions.get('window').width - 32;

function corStatus(status: string) {
  switch (status) {
    case 'CRÍTICO': return COLORS.red;
    case 'ATENÇÃO': return COLORS.orange;
    default: return COLORS.green;
  }
}

export default function Sensores() {
  const { state } = useMissao();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>PAINEL DE SENSORES</Text>

      {state.sensores.map(sensor => (
        <View key={sensor.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.sensorNome}>{sensor.nome}</Text>
              <Text style={[styles.sensorStatus, { color: corStatus(sensor.status) }]}>
                ● {sensor.status}
              </Text>
            </View>
            <View style={styles.valorBox}>
              <Text style={[styles.valor, { color: corStatus(sensor.status) }]}>
                {typeof sensor.valor === 'number' && sensor.valor > 999
                  ? sensor.valor.toLocaleString('pt-BR')
                  : sensor.valor}
              </Text>
              <Text style={styles.unidade}>{sensor.unidade}</Text>
            </View>
          </View>

          {sensor.historico.length > 1 && (
            <LineChart
              data={{
                labels: sensor.historico.map((_, i) => i === sensor.historico.length - 1 ? 'now' : ''),
                datasets: [{ data: sensor.historico }],
              }}
              width={W - 32}
              height={80}
              withDots={false}
              withInnerLines={false}
              withOuterLines={false}
              withVerticalLabels={false}
              withHorizontalLabels={false}
              chartConfig={{
                backgroundGradientFrom: COLORS.bgCard,
                backgroundGradientTo: COLORS.bgCard,
                color: () => corStatus(sensor.status),
                strokeWidth: 2,
                propsForBackgroundLines: { stroke: 'transparent' },
              }}
              bezier
              style={styles.chart}
            />
          )}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 32 },
  title: { fontSize: FONTS.label, color: COLORS.cyan, letterSpacing: 3, marginBottom: 16 },
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  sensorNome: { fontSize: FONTS.body, color: COLORS.white, fontWeight: '600' },
  sensorStatus: { fontSize: FONTS.small, letterSpacing: 1, marginTop: 4 },
  valorBox: { alignItems: 'flex-end' },
  valor: { fontSize: 22, fontWeight: 'bold' },
  unidade: { fontSize: FONTS.small, color: COLORS.gray },
  chart: { marginLeft: -16, borderRadius: 0 },
});
