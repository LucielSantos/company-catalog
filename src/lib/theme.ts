/**
 * Configuração do tema personalizado para shadcn/ui
 * Baseado nas cores do design moderno (roxo, ciano, rosa)
 */

export const theme = {
  light: {
    background: "0 0% 100%",
    foreground: "222.2 84% 4.9%",
    card: "0 0% 100%",
    "card-foreground": "222.2 84% 4.9%",
    popover: "0 0% 100%",
    "popover-foreground": "222.2 84% 4.9%",
    primary: "262.1 83.3% 57.8%", // Roxo moderno
    "primary-foreground": "210 40% 98%",
    secondary: "210 40% 96%",
    "secondary-foreground": "222.2 84% 4.9%",
    muted: "210 40% 96%",
    "muted-foreground": "215.4 16.3% 46.9%",
    accent: "210 40% 96%",
    "accent-foreground": "222.2 84% 4.9%",
    destructive: "0 84.2% 60.2%",
    "destructive-foreground": "210 40% 98%",
    border: "214.3 31.8% 91.4%",
    input: "214.3 31.8% 91.4%",
    ring: "262.1 83.3% 57.8%",
    // Cores do gráfico - paleta moderna
    "chart-1": "262.1 83.3% 57.8%", // Roxo
    "chart-2": "197.1 71.2% 73.1%", // Ciano
    "chart-3": "330.4 81.2% 60.4%", // Rosa
    "chart-4": "142.1 76.2% 36.3%", // Verde
    "chart-5": "47.9 95.8% 53.1%", // Amarelo
  },
  dark: {
    background: "222.2 84% 4.9%",
    foreground: "210 40% 98%",
    card: "222.2 84% 4.9%",
    "card-foreground": "210 40% 98%",
    popover: "222.2 84% 4.9%",
    "popover-foreground": "210 40% 98%",
    primary: "197.1 71.2% 73.1%", // Ciano no dark
    "primary-foreground": "222.2 84% 4.9%",
    secondary: "217.2 32.6% 17.5%",
    "secondary-foreground": "210 40% 98%",
    muted: "217.2 32.6% 17.5%",
    "muted-foreground": "215 20.2% 65.1%",
    accent: "217.2 32.6% 17.5%",
    "accent-foreground": "210 40% 98%",
    destructive: "0 62.8% 30.6%",
    "destructive-foreground": "210 40% 98%",
    border: "217.2 32.6% 17.5%",
    input: "217.2 32.6% 17.5%",
    ring: "197.1 71.2% 73.1%",
    // Cores do gráfico - versão dark
    "chart-1": "197.1 71.2% 73.1%", // Ciano
    "chart-2": "262.1 83.3% 57.8%", // Roxo
    "chart-3": "330.4 81.2% 60.4%", // Rosa
    "chart-4": "142.1 76.2% 36.3%", // Verde
    "chart-5": "47.9 95.8% 53.1%", // Amarelo
  },
} as const;

export type Theme = typeof theme;

/**
 * Cores hexadecimais para referência rápida
 */
export const hexColors = {
  purple: "#8b5cf6", // 262.1 83.3% 57.8%
  cyan: "#06b6d4", // 197.1 71.2% 73.1%
  pink: "#ec4899", // 330.4 81.2% 60.4%
  green: "#10b981", // 142.1 76.2% 36.3%
  yellow: "#f59e0b", // 47.9 95.8% 53.1%
} as const;
