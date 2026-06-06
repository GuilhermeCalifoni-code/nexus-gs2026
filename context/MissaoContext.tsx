import React, { createContext, useContext, useEffect, useReducer } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

let _idCounter = 0;
function gerarId(): string {
  return `${Date.now()}-${++_idCounter}-${Math.random().toString(36).substr(2, 9)}`;
}

// ─── TIPOS ────────────────────────────────────────────────
export type SensorStatus = 'NOMINAL' | 'ATENÇÃO' | 'CRÍTICO' | 'OFFLINE';

export interface Sensor {
  id: string;
  nome: string;
  valor: number;
  unidade: string;
  status: SensorStatus;
  historico: number[];
}

export interface Alerta {
  id: string;
  sensorId: string;
  mensagem: string;
  nivel: 'info' | 'warning' | 'critical';
  timestamp: string;
  lido: boolean;
}

export interface MissaoState {
  nomeMissao: string;
  fase: string;
  tempoCorrido: number; // segundos
  sensores: Sensor[];
  alertas: Alerta[];
  darkMode: boolean;
  carregando: boolean;
}

// ─── ESTADO INICIAL ────────────────────────────────────────
const estadoInicial: MissaoState = {
  nomeMissao: 'ARTEMIS IV',
  fase: 'Orbita Lunar',
  tempoCorrido: 0,
  darkMode: true,
  carregando: false,
  alertas: [],
  sensores: [
    {
      id: 'temp_motor',
      nome: 'Temperatura Motor',
      valor: 312,
      unidade: '°C',
      status: 'NOMINAL',
      historico: [305, 308, 310, 309, 312],
    },
    {
      id: 'pressao_cabine',
      nome: 'Pressão Cabine',
      valor: 14.7,
      unidade: 'PSI',
      status: 'NOMINAL',
      historico: [14.8, 14.7, 14.7, 14.6, 14.7],
    },
    {
      id: 'nivel_oxigenio',
      nome: 'Nível O₂',
      valor: 20.9,
      unidade: '%',
      status: 'NOMINAL',
      historico: [21.0, 20.9, 20.9, 20.8, 20.9],
    },
    {
      id: 'velocidade',
      nome: 'Velocidade',
      valor: 28800,
      unidade: 'km/h',
      status: 'NOMINAL',
      historico: [28750, 28780, 28800, 28810, 28800],
    },
    {
      id: 'bateria',
      nome: 'Bateria',
      valor: 87,
      unidade: '%',
      status: 'NOMINAL',
      historico: [92, 91, 90, 88, 87],
    },
    {
      id: 'sinal',
      nome: 'Sinal NASA',
      valor: 94,
      unidade: '%',
      status: 'NOMINAL',
      historico: [96, 95, 94, 93, 94],
    },
  ],
};

// ─── REDUCER ──────────────────────────────────────────────
type Action =
  | { type: 'ATUALIZAR_SENSOR'; payload: { id: string; valor: number } }
  | { type: 'ADICIONAR_ALERTA'; payload: Alerta }
  | { type: 'MARCAR_ALERTA_LIDO'; payload: string }
  | { type: 'LIMPAR_ALERTAS' }
  | { type: 'TICK' }
  | { type: 'CARREGAR_ESTADO'; payload: Partial<MissaoState> }
  | { type: 'TOGGLE_DARK_MODE' };

function calcularStatus(sensor: Sensor, novoValor: number): SensorStatus {
  const limites: Record<string, { min: number; max: number; critico: number }> = {
    temp_motor:      { min: 200, max: 400, critico: 500 },
    pressao_cabine:  { min: 13.0, max: 16.0, critico: 10.0 },
    nivel_oxigenio:  { min: 19.5, max: 23.0, critico: 18.0 },
    velocidade:      { min: 25000, max: 32000, critico: 35000 },
    bateria:         { min: 20, max: 100, critico: 10 },
    sinal:           { min: 30, max: 100, critico: 10 },
  };
  const l = limites[sensor.id];
  if (!l) return 'NOMINAL';
  if (novoValor < l.critico || novoValor > l.critico * 1.2) return 'CRÍTICO';
  if (novoValor < l.min || novoValor > l.max) return 'ATENÇÃO';
  return 'NOMINAL';
}

function reducer(state: MissaoState, action: Action): MissaoState {
  switch (action.type) {
    case 'TICK':
      return { ...state, tempoCorrido: state.tempoCorrido + 1 };

    case 'ATUALIZAR_SENSOR': {
      const sensores = state.sensores.map(s => {
        if (s.id !== action.payload.id) return s;
        const novoValor = action.payload.valor;
        const novoStatus = calcularStatus(s, novoValor);
        return {
          ...s,
          valor: novoValor,
          status: novoStatus,
          historico: [...s.historico.slice(-9), novoValor],
        };
      });
      return { ...state, sensores };
    }

    case 'ADICIONAR_ALERTA':
      return { ...state, alertas: [action.payload, ...state.alertas].slice(0, 50) };

    case 'MARCAR_ALERTA_LIDO':
      return {
        ...state,
        alertas: state.alertas.map(a =>
          a.id === action.payload ? { ...a, lido: true } : a
        ),
      };

    case 'LIMPAR_ALERTAS':
      return { ...state, alertas: [] };

    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };

    case 'CARREGAR_ESTADO':
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

// ─── CONTEXT ──────────────────────────────────────────────
interface MissaoContextType {
  state: MissaoState;
  dispatch: React.Dispatch<Action>;
  alertasNaoLidos: number;
}

const MissaoContext = createContext<MissaoContextType | null>(null);

export function MissaoProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, estadoInicial);

  // Carrega do AsyncStorage
  useEffect(() => {
    async function carregar() {
      try {
        const saved = await AsyncStorage.getItem('@nexus:state');
        if (saved) {
          const parsed = JSON.parse(saved);
          dispatch({ type: 'CARREGAR_ESTADO', payload: parsed });
        }
      } catch {}
    }
    carregar();
  }, []);

  // Salva no AsyncStorage quando muda
  useEffect(() => {
    AsyncStorage.setItem('@nexus:state', JSON.stringify({
      nomeMissao: state.nomeMissao,
      fase: state.fase,
      darkMode: state.darkMode,
      alertas: state.alertas,
    })).catch(() => {});
  }, [state.nomeMissao, state.fase, state.darkMode, state.alertas]);

  // Tick do relógio
  useEffect(() => {
    const interval = setInterval(() => dispatch({ type: 'TICK' }), 1000);
    return () => clearInterval(interval);
  }, []);

  // Simula variações dos sensores
  useEffect(() => {
    const interval = setInterval(() => {
      state.sensores.forEach(sensor => {
        const variacao = (Math.random() - 0.5) * 0.02 * sensor.valor;
        const novoValor = parseFloat((sensor.valor + variacao).toFixed(1));
        dispatch({ type: 'ATUALIZAR_SENSOR', payload: { id: sensor.id, valor: novoValor } });

        // Gera alerta se status muda
        const novoStatus = calcularStatus(sensor, novoValor);
        if (novoStatus === 'CRÍTICO' && sensor.status !== 'CRÍTICO') {
          dispatch({
            type: 'ADICIONAR_ALERTA',
            payload: {
              id: gerarId(),
              sensorId: sensor.id,
              mensagem: `${sensor.nome} em nível CRÍTICO: ${novoValor}${sensor.unidade}`,
              nivel: 'critical',
              timestamp: new Date().toISOString(),
              lido: false,
            },
          });
        }
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [state.sensores]);

  const alertasNaoLidos = state.alertas.filter(a => !a.lido).length;

  return (
    <MissaoContext.Provider value={{ state, dispatch, alertasNaoLidos }}>
      {children}
    </MissaoContext.Provider>
  );
}

export function useMissao() {
  const ctx = useContext(MissaoContext);
  if (!ctx) throw new Error('useMissao deve ser usado dentro de MissaoProvider');
  return ctx;
}
