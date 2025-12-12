# Sistema de Acessibilidade Time Clean

## Visão Geral

O componente `ToggleAcessibilidade` implementa um sistema completo de acessibilidade para o site Time Clean, permitindo aos usuários alternar entre três modos de visualização:

1. **Modo Normal** - Aparência padrão do site
2. **Alto Contraste** - Fundo preto, texto branco, bordas fortes e destaques em amarelo
3. **Modo Escuro** - Dark mode tradicional com tons de cinza

## Características

### ✅ Toggle Animado
- Botão flutuante no canto inferior direito
- Ícone de engrenagem (Settings) que muda para X quando aberto
- Animação suave de hover e scale
- Z-index 9999 para ficar sempre visível

### ✅ Painel de Opções
- Três opções de tema claramente definidas
- Cada opção tem:
  - Ícone descritivo (Sun, Contrast, Moon)
  - Título e descrição
  - Toggle switch animado (bolinha deslizante)
  - Indicação visual de seleção (borda verde)

### ✅ Persistência
- Salva a preferência do usuário no `localStorage`
- Carrega automaticamente a preferência salva ao acessar o site
- Chave: `timeclean-theme`

### ✅ Acessibilidade (WCAG)
- Atributos ARIA adequados (`role`, `aria-label`, `aria-pressed`)
- Navegação por teclado (Enter e Space)
- Focus visible para todos os elementos interativos
- Feedback visual de estado

### ✅ Responsividade
- Funciona perfeitamente em desktop e mobile
- Overlay escuro em mobile ao abrir o painel
- Painel posicionado corretamente em todas as resoluções

## Como Funciona

### 1. Aplicação do Tema

Quando o usuário seleciona um tema, o sistema:

```javascript
// Remove todos os temas anteriores
document.documentElement.removeAttribute('data-theme');
document.documentElement.classList.remove('dark', 'alto-contraste');

// Aplica o novo tema
if (newTheme === 'dark') {
  document.documentElement.classList.add('dark');
  document.documentElement.setAttribute('data-theme', 'dark');
} else if (newTheme === 'alto-contraste') {
  document.documentElement.classList.add('alto-contraste');
  document.documentElement.setAttribute('data-theme', 'alto-contraste');
}
```

### 2. Estilos CSS

Os estilos são definidos em `/styles/globals.css`:

**Modo Normal:**
- Usa as variáveis CSS padrão definidas em `:root`

**Modo Escuro (.dark):**
- Variáveis CSS com tons escuros
- Background escuro, texto claro
- Já existia no projeto

**Alto Contraste (.alto-contraste):**
- Background: #000000 (preto puro)
- Foreground: #ffffff (branco puro)
- Bordas: #ffffff (brancas fortes)
- Destaques: #ffff00 (amarelo para CTAs)
- Filtros de contraste em imagens
- Sublinhado amarelo em links e botões

### 3. Integração

O componente é importado e usado no `App.tsx`:

```jsx
import { ToggleAcessibilidade } from "./components/ToggleAcessibilidade";

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <ToggleAcessibilidade />
      {/* resto do conteúdo */}
    </div>
  );
}
```

## Estrutura de Arquivos

```
/components/ToggleAcessibilidade.tsx    # Componente principal
/styles/globals.css                      # Estilos dos temas
/App.tsx                                 # Integração do componente
```

## Personalização

### Alterar Cores do Alto Contraste

Edite as variáveis em `.alto-contraste` no `globals.css`:

```css
.alto-contraste {
  --background: #000000;     /* Fundo */
  --foreground: #ffffff;     /* Texto */
  --accent: #ffff00;         /* Destaques */
  /* ... */
}
```

### Adicionar Novo Tema

1. Adicione o novo tipo em `ToggleAcessibilidade.tsx`:
```typescript
type ThemeMode = 'default' | 'alto-contraste' | 'dark' | 'seu-novo-tema';
```

2. Crie a lógica de aplicação em `applyTheme()`
3. Adicione os estilos CSS em `globals.css`
4. Adicione a opção visual no painel

## Compatibilidade

✅ Chrome, Firefox, Safari, Edge  
✅ iOS Safari, Chrome Mobile  
✅ Todas as resoluções (mobile, tablet, desktop)  
✅ Teclado e screen readers  

## Notas Importantes

- O componente **NÃO** sobrescreve estilos existentes do site
- Usa apenas classes Tailwind e CSS nativas
- Mantém compatibilidade com o dark mode já existente
- Z-index alto (9999) garante que sempre fica visível
- Animações suaves (300ms transitions)

## Exemplo de Uso

O usuário pode:
1. Clicar no botão flutuante de acessibilidade
2. Escolher entre os três modos disponíveis
3. O site muda imediatamente
4. A preferência é salva automaticamente
5. Na próxima visita, o tema escolhido é aplicado automaticamente

---

**Desenvolvido para Time Clean - Lavanderia Industrial**  
Mantendo os padrões de acessibilidade WCAG 2.1 AA
