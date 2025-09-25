# 🎨 Tema Moderno - shadcn/ui

## Visão Geral

Este tema personalizado foi criado para o shadcn/ui baseado nas cores do design moderno do projeto Company Catalog. O tema utiliza uma paleta de cores consistente com roxo, ciano, rosa, verde e amarelo.

## 🎯 Características do Tema

### **Cores Principais**

- **Roxo** (`#8b5cf6`): Cor primária, utilizada para elementos principais
- **Ciano** (`#06b6d4`): Cor de destaque, utilizada para acentos
- **Rosa** (`#ec4899`): Cor de gráficos e elementos especiais
- **Verde** (`#10b981`): Cor de sucesso
- **Amarelo** (`#f59e0b`): Cor de aviso

### **Modos de Tema**

- **Light Mode**: Fundo claro com texto escuro
- **Dark Mode**: Fundo escuro com texto claro
- **Transição suave** entre os modos

## 🛠️ Como Usar

### 1. **Importar o Tema**

```typescript
import { theme } from "@/lib/theme";
```

### 2. **Usar as Cores Hexadecimais**

```typescript
import { hexColors } from "@/lib/theme";

// Exemplo de uso
const purpleColor = hexColors.purple; // #8b5cf6
const cyanColor = hexColors.cyan; // #06b6d4
```

### 3. **Aplicar Classes Tailwind**

```jsx
// Botão com cor primária
<Button className="bg-primary text-primary-foreground">
  Botão Primário
</Button>

// Card com tema aplicado
<Card className="bg-card text-card-foreground border-border">
  <CardContent>
    Conteúdo do card
  </CardContent>
</Card>
```

## 📋 Componentes Suportados

O tema foi configurado para funcionar com todos os componentes do shadcn/ui:

- ✅ **Button** - Botões com todas as variações
- ✅ **Card** - Cards e containers
- ✅ **Input** - Campos de entrada
- ✅ **Badge** - Etiquetas e badges
- ✅ **Alert** - Alertas e notificações
- ✅ **Progress** - Barras de progresso
- ✅ **Select** - Seletores dropdown
- ✅ **Checkbox** - Caixas de seleção
- ✅ **Switch** - Interruptores
- ✅ **Separator** - Separadores
- ✅ **Label** - Rótulos de formulário
- ✅ **Textarea** - Áreas de texto

## 🎨 Paleta de Cores Detalhada

### **Light Mode**

```css
--primary: 262.1 83.3% 57.8%; /* Roxo */
--secondary: 210 40% 96%; /* Cinza claro */
--accent: 197.1 71.2% 73.1%; /* Ciano */
--background: 0 0% 100%; /* Branco */
--foreground: 222.2 84% 4.9%; /* Preto */
```

### **Dark Mode**

```css
--primary: 197.1 71.2% 73.1%; /* Ciano */
--secondary: 217.2 32.6% 17.5%; /* Cinza escuro */
--accent: 262.1 83.3% 57.8%; /* Roxo */
--background: 222.2 84% 4.9%; /* Preto */
--foreground: 210 40% 98%; /* Branco */
```

## 🚀 Demonstração

Para ver o tema em ação, acesse:

- **Página Principal**: `/` - Background moderno com gradientes
- **Demo do Tema**: `/theme` - Demonstração completa dos componentes

## 🔧 Personalização

### **Alterar Cores Primárias**

```typescript
// Em src/lib/theme.ts
export const theme = {
  light: {
    primary: "262.1 83.3% 57.8%", // Altere aqui
    // ... outras cores
  },
};
```

### **Adicionar Novas Cores**

```typescript
// Adicione novas cores ao objeto hexColors
export const hexColors = {
  purple: "#8b5cf6",
  cyan: "#06b6d4",
  pink: "#ec4899",
  green: "#10b981",
  yellow: "#f59e0b",
  // Adicione novas cores aqui
  orange: "#f97316",
} as const;
```

## 📱 Responsividade

O tema foi desenvolvido com responsividade em mente:

- **Mobile First**: Otimizado para dispositivos móveis
- **Breakpoints**: Suporte completo aos breakpoints do Tailwind
- **Flexibilidade**: Adapta-se a diferentes tamanhos de tela

## 🎯 Boas Práticas

1. **Use as variáveis CSS** em vez de cores hardcoded
2. **Mantenha consistência** com a paleta definida
3. **Teste em ambos os modos** (light/dark)
4. **Use as classes utilitárias** do Tailwind quando possível
5. **Documente mudanças** no tema para a equipe

## 🔄 Atualizações

Para atualizar o tema:

1. Modifique as cores em `src/lib/theme.ts`
2. Atualize as variáveis CSS em `src/app/globals.css`
3. Teste todos os componentes
4. Documente as mudanças

---

**Criado com ❤️ para o Company Catalog**
