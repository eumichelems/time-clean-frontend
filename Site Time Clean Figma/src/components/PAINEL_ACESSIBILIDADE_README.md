# PainelAcessibilidade - Guia Rápido

## 🚀 Uso Básico

```jsx
import { PainelAcessibilidade } from "./components/PainelAcessibilidade";

<PainelAcessibilidade />
```

## 🎨 Temas Disponíveis

| Tema | data-theme | Descrição |
|------|------------|-----------|
| Normal | `default` | Mantém design original intacto |
| Alto Contraste | `alto-contraste` | Preto/branco puro (21:1) |
| Escuro | `dark` | Dark mode suave e harmônico |

## 🔧 Como Funciona

1. **Alteração de tema:**
```javascript
document.documentElement.setAttribute('data-theme', 'dark');
```

2. **Persistência:**
```javascript
localStorage.setItem('site-theme', 'dark');
const saved = localStorage.getItem('site-theme');
```

3. **CSS encapsulado:**
```css
[data-theme="dark"] {
  --background: #0f172a;
  --foreground: #f1f5f9;
}
```

## 📁 Arquivos

- `/components/PainelAcessibilidade.tsx` - Componente React
- `/styles/globals.css` - Estilos dos temas
- `/App.tsx` - Importação e uso

## ⚙️ Personalização

### Mudar cores do Dark Mode

```css
/* Em /styles/globals.css */
[data-theme="dark"] {
  --background: #SEU_FUNDO;
  --foreground: #SEU_TEXTO;
  --primary: #SUA_COR_PRIMARIA;
}
```

### Mudar chave do localStorage

```typescript
// Em /components/PainelAcessibilidade.tsx
localStorage.setItem('MINHA_CHAVE', theme);
```

## ✅ Checklist de Acessibilidade

- [x] Contraste WCAG AA (4.5:1)
- [x] Navegação por teclado (Tab, Enter, Space, Esc)
- [x] ARIA labels e roles
- [x] Foco visível
- [x] Estados comunicados (aria-pressed)
- [x] Responsivo mobile-first

## 🎹 Atalhos de Teclado

- **Tab** - Navegar entre opções
- **Enter / Space** - Selecionar tema
- **Esc** - Fechar painel

## 📱 Responsividade

- **Desktop:** Painel flutuante 340px
- **Mobile:** Largura responsiva + overlay

## ⚠️ Regras Importantes

✅ **SEMPRE use `[data-theme="..."]` para encapsular estilos**  
❌ **NUNCA altere `:root` (modo normal)**  
✅ **TESTE contraste de cores (use WCAG tools)**  
❌ **NÃO remova atributos ARIA**

## 🔍 Debug

### Verificar tema atual
```javascript
console.log(document.documentElement.getAttribute('data-theme'));
```

### Verificar localStorage
```javascript
console.log(localStorage.getItem('site-theme'));
```

### Resetar tema
```javascript
localStorage.removeItem('site-theme');
window.location.reload();
```

## 📦 Dependências

- React 18+
- Tailwind CSS
- lucide-react (ícones)
- TypeScript

## 🎯 Estrutura do Componente

```typescript
type ThemeMode = 'default' | 'alto-contraste' | 'dark';

// Estados
const [isOpen, setIsOpen] = useState(false);
const [theme, setTheme] = useState<ThemeMode>('default');

// Funções principais
applyTheme(newTheme) → Aplica data-theme no <html>
handleThemeChange(newTheme) → Muda tema + salva localStorage
```

## 💡 Dicas

1. **Testar todos os temas** em cada página do site
2. **Validar contraste** usando DevTools ou ferramentas online
3. **Considerar modo automático** baseado em preferências do SO
4. **Analytics** para saber qual tema é mais usado

---

**Desenvolvido para Time Clean | v1.0.0 | Dez 2024**
