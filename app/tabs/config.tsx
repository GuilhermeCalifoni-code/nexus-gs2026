import { ScrollView, View, Text, StyleSheet, TextInput, TouchableOpacity, Switch, Alert } from 'react-native';
import { useState } from 'react';
import { useMissao } from '../../context/MissaoContext';
import { COLORS, FONTS } from '../../constants/theme';

export default function Config() {
  const { state, dispatch } = useMissao();
  const [nomeMissao, setNomeMissao] = useState(state.nomeMissao);
  const [fase, setFase] = useState(state.fase);
  const [salvo, setSalvo] = useState(false);

  function salvar() {
    dispatch({ type: 'CARREGAR_ESTADO', payload: { nomeMissao, fase } });
    setSalvo(true);
    setTimeout(() => setSalvo(false), 2000);
  }

  function resetar() {
    Alert.alert('Resetar Missão', 'Isso vai limpar todos os alertas. Continuar?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Resetar', style: 'destructive', onPress: () => {
        dispatch({ type: 'LIMPAR_ALERTAS' });
        dispatch({ type: 'CARREGAR_ESTADO', payload: { tempoCorrido: 0 } });
      }},
    ]);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>CONFIGURAÇÕES</Text>

      {/* Dados da missão */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>DADOS DA MISSÃO</Text>

        <Text style={styles.label}>NOME DA MISSÃO</Text>
        <TextInput
          style={styles.input}
          value={nomeMissao}
          onChangeText={setNomeMissao}
          placeholder="Ex: ARTEMIS IV"
          placeholderTextColor={COLORS.gray}
          autoCapitalize="characters"
        />

        <Text style={styles.label}>FASE ATUAL</Text>
        <TextInput
          style={styles.input}
          value={fase}
          onChangeText={setFase}
          placeholder="Ex: Órbita Lunar"
          placeholderTextColor={COLORS.gray}
        />

        <TouchableOpacity style={[styles.btn, salvo && styles.btnSalvo]} onPress={salvar}>
          <Text style={styles.btnText}>{salvo ? '✓ SALVO!' : 'SALVAR CONFIGURAÇÕES'}</Text>
        </TouchableOpacity>
      </View>

      {/* Preferências */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>PREFERÊNCIAS</Text>

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Modo Escuro</Text>
          <Switch
            value={state.darkMode}
            onValueChange={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
            trackColor={{ false: COLORS.gray, true: COLORS.cyan }}
            thumbColor={COLORS.white}
          />
        </View>
      </View>

      {/* Info do sistema */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>INFORMAÇÕES</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Versão</Text>
          <Text style={styles.infoValor}>NEXUS v1.0.0</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Sensores ativos</Text>
          <Text style={styles.infoValor}>{state.sensores.length}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Alertas registrados</Text>
          <Text style={styles.infoValor}>{state.alertas.length}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Projeto</Text>
          <Text style={styles.infoValor}>FIAP GS 2026-1</Text>
        </View>
      </View>

      {/* Resetar */}
      <TouchableOpacity style={styles.btnPerigo} onPress={resetar}>
        <Text style={styles.btnPerigoText}>⚠ RESETAR MISSÃO</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 32 },
  title: { fontSize: FONTS.label, color: COLORS.cyan, letterSpacing: 3, marginBottom: 20 },
  section: { backgroundColor: COLORS.bgCard, borderRadius: 12, padding: 16, marginBottom: 16 },
  sectionTitle: { fontSize: FONTS.label, color: COLORS.gray, letterSpacing: 2, marginBottom: 14 },
  label: { fontSize: FONTS.small, color: COLORS.cyan, letterSpacing: 1, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.bg, borderRadius: 8, padding: 12,
    color: COLORS.white, fontSize: FONTS.body, marginBottom: 14,
    borderWidth: 1, borderColor: COLORS.bgNav,
  },
  btn: {
    backgroundColor: COLORS.cyan, borderRadius: 8, padding: 14,
    alignItems: 'center', marginTop: 4,
  },
  btnSalvo: { backgroundColor: COLORS.green },
  btnText: { color: COLORS.bg, fontWeight: 'bold', letterSpacing: 1 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  switchLabel: { fontSize: FONTS.body, color: COLORS.white },
  infoRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.bgNav,
  },
  infoLabel: { fontSize: FONTS.body, color: COLORS.gray },
  infoValor: { fontSize: FONTS.body, color: COLORS.white, fontWeight: '500' },
  btnPerigo: {
    borderWidth: 1, borderColor: COLORS.red, borderRadius: 8,
    padding: 14, alignItems: 'center',
  },
  btnPerigoText: { color: COLORS.red, fontWeight: 'bold', letterSpacing: 1 },
});
