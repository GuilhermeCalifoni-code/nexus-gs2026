# NEXUS — Space Mission Control

> React Native & Expo · Simulated telemetry and dashboards · FIAP team project.

> **FIAP Global Solution 2026-1 | Space Connect**
> Disciplina: Cross-Platform Application Development
> Professor: Hercules Lima Ramos
> Turma: 2CCPO | Prazo: 09/06/2026 23h55

---

## 👥 Grupo
| Nome | RM |
|---|---|
| Guilherme Domingues Califoni | 565157 |
| Enzo Ribeiro Domingues Piazentin | 564216 |
| Bento Donato Garcia | 561621 |

---

## 🛰️ Sobre o Projeto

**NEXUS** é um painel de controle de missão espacial desenvolvido em React Native + Expo. O app simula o sistema de monitoramento de telemetria da missão ARTEMIS IV, exibindo dados de sensores em tempo real, alertas automáticos e dashboards interativos.

Conecta-se ao tema **Space Connect** da Global Solution ao trazer para o celular a experiência de controle de missão espacial — democratizando o acesso a tecnologias usadas pela NASA.

---

## 📱 Funcionalidades

### 5 Dashboards
1. **Missão** — visão geral com status dos sistemas, tempo de missão e contadores
2. **Sensores** — painel com gráficos de linha para cada sensor em tempo real
3. **Telemetria** — gráfico de barras com índice de saúde dos sistemas
4. **Alertas** — central de alertas com badge de notificação
5. **Config** — configurações da missão com formulário e validação

### Funcionalidades Técnicas
- ✅ **Context API** — estado global da missão compartilhado entre telas
- ✅ **Expo Router** — navegação por arquivo com tabs e rotas dinâmicas
- ✅ **AsyncStorage** — persiste configurações e alertas entre sessões
- ✅ **Formulário + validação** — tela de config com inputs e salvamento
- ✅ **Sistema de alertas** — geração automática + badge + marcar como lido
- ✅ **Dados em tempo real** — sensores atualizam a cada 3 segundos
- ✅ **Tema espacial dark** — visual imersivo com cores de missão

---

## 🚀 Como rodar

### Pré-requisitos
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go no celular (Android/iOS)

### Instalação
```bash
git clone https://github.com/GuilhermeCalifoni-code/nexus-gs2026
cd nexus-gs2026
npm install
npx expo start
```

### Executar
```bash
# Escanear QR Code com Expo Go (recomendado)
npx expo start

# Android
npx expo start --android

# iOS
npx expo start --ios
```

---

## 🏗️ Arquitetura

```
nexus/
├── app/
│   ├── _layout.tsx          # Layout raiz + Provider
│   ├── tabs/
│   │   ├── _layout.tsx      # Configuração das tabs
│   │   ├── index.tsx        # Dashboard Missão
│   │   ├── sensores.tsx     # Dashboard Sensores
│   │   ├── telemetria.tsx   # Dashboard Telemetria
│   │   ├── alertas.tsx      # Central de Alertas
│   │   └── config.tsx       # Configurações
│   └── mission/
│       └── [id].tsx         # Detalhe do sensor (rota dinâmica)
├── context/
│   └── MissaoContext.tsx    # Context API + useReducer
├── constants/
│   └── theme.ts             # Cores e fontes
└── components/              # Componentes reutilizáveis
```

---

## 📊 Sensores Monitorados

| Sensor | Unidade | Status Normal |
|---|---|---|
| Temperatura Motor | °C | 200–400°C |
| Pressão Cabine | PSI | 13–16 PSI |
| Nível O₂ | % | 19.5–23% |
| Velocidade | km/h | 25.000–32.000 |
| Bateria | % | > 20% |
| Sinal NASA | % | > 30% |

---

## 🛠️ Stack Tecnológica

| Tecnologia | Uso |
|---|---|
| React Native | Framework mobile |
| Expo ~51 | Toolchain e build |
| Expo Router ~3.5 | Navegação por arquivo |
| AsyncStorage | Persistência local |
| Context API + useReducer | Estado global |
| react-native-chart-kit | Gráficos |
| @expo/vector-icons | Ícones Ionicons |
| TypeScript | Tipagem estática |

---

## 🎥 Vídeo de Apresentação
[Link do vídeo — adicionar após gravação]

---

## 🔗 Links
- Repositório: https://github.com/GuilhermeCalifoni-code/nexus-gs2026
- Global Solution: https://www.fiap.com.br/graduacao/global-solution/
