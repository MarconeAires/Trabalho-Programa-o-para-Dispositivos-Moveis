export const themes = {
  colors: {
    // Fundos e superfícies
    background: "#F9F7F6",       // Branco Gelo suavizado, levemente rosado
    surface: "#FFF5F2",           // Branco Rosado para cards, dá sensação de luxo
    backgroundDark: "#0D1117",
    surfaceDark: "#161B22",

    // Textos
    textPrimary: "#222222",       // Preto Sutil
    textSecondary: "#8C8C8C",     // Cinza suave para detalhes
    textLight: "#E5E7EB",         // Para desabilitados ou labels

    // Destaques e botões
    primary: "#B8860B",           // Dourado Opaco (detalhes, seleção)
    secondary: "#C7A589",         // Taupe / Bege-Dourado (cards, bordas)
    accent: "#986C6A",            // Rose Gold Envelhecido (call-to-action)

    // Gradientes para luxo
    gradientPrimary: ["#B8860B", "#C7A589"], // Gradiente dourado para cards ou botões
    gradientAccent: ["#986C6A", "#C17B73"],  // Gradiente rose gold para CTA

    border: "#EDE5E0",            
    borderDark: "#2D333B",

    hover: "#C7A589",             
    success: "#4CAF50",
    error: "#E57373",

    glass: "rgba(255, 255, 255, 0.15)",
  },

  radius: {
    sm: 10,
    md: 18,
    lg: 28,
    full: 999,
  },

  spacing: {
    xs: 6,
    sm: 12,
    md: 20,
    lg: 28,
    xl: 40,
  },

  shadow: {
    default: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.12,
      shadowRadius: 14,
      elevation: 6,
    },
    soft: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.08,
      shadowRadius: 10,
      elevation: 3,
    },
  },

  button: {
    height: 52,
    background: "linear-gradient(90deg, #986C6A, #C17B73)", // Rose Gold Gradiente
    text: "#FFFFFF",
    radius: 40,
  },

  card: {
    background: "linear-gradient(180deg, #FFF5F2, #FFEDE7)", // Card luxuoso
    borderRadius: 20,
    shadow: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
    },
  },
};
