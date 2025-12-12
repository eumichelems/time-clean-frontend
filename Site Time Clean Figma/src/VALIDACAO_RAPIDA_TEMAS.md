# ⚡ Validação Rápida - Temas de Acessibilidade

## 🎯 Checklist de 5 Minutos

### ✅ Modo Normal
```
□ Abrir site
□ Verificar cores originais Time Clean
□ Confirmar que nada mudou
□ Testar navegação
```
**Resultado esperado:** Tudo igual ao design original

---

### ✅ Alto Contraste
```
□ Clicar no botão de acessibilidade (engrenagem)
□ Selecionar "Alto Contraste"
□ Verificar fundo preto total
□ Verificar texto branco em todos os elementos
□ Rolar a página inteira
□ Verificar botões (hover = inverter cores)
□ Testar formulário de contato
```

**Verificações críticas:**
- [ ] Fundo é #000 (preto puro)
- [ ] Texto é #FFF (branco puro)
- [ ] Títulos visíveis
- [ ] Botões com borda branca
- [ ] Inputs com fundo preto e texto branco
- [ ] Nenhum elemento invisível

---

### ✅ Modo Dark
```
□ Selecionar "Modo Escuro"
□ Verificar fundo azul escuro (#0f172a)
□ Verificar títulos brancos
□ Verificar textos cinza claro
□ Testar botão "Conheça nossos Serviços":
  □ Normal: texto branco
  □ Hover: fundo branco + texto PRETO ⚠️
□ Verificar navbar escura
□ Verificar footer escuro
```

**Verificações críticas:**
- [ ] Títulos (h1-h6) brancos (#FFF)
- [ ] Textos legíveis (#f1f5f9)
- [ ] Botão hover: texto preto sobre branco ✅
- [ ] Contraste adequado em todos os elementos
- [ ] Navbar visível
- [ ] Footer visível

---

## 🐛 Problemas Comuns e Soluções

### Problema: Tema não muda
**Causa:** localStorage bloqueado  
**Solução:**
```javascript
// No console do navegador
localStorage.clear();
window.location.reload();
```

### Problema: Botão hover ainda com problema
**Causa:** CSS não carregou  
**Solução:** Ctrl+F5 (hard refresh)

### Problema: Cores não aplicam
**Causa:** Especificidade CSS  
**Verificar:**
```javascript
console.log(document.documentElement.getAttribute('data-theme'));
// Deve retornar: 'default', 'alto-contraste' ou 'dark'
```

---

## 🎨 Teste Visual Rápido

### Alto Contraste - DEVE SER:
```
█████████████████████████  ← Fundo PRETO
                           
   TÍTULO BRANCO           ← Texto BRANCO
   Texto branco            
   Botão com borda branca  
                           
█████████████████████████  
```

### Dark Mode - DEVE SER:
```
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  ← Fundo AZUL ESCURO
                           
   TÍTULO BRANCO           ← Títulos BRANCOS
   Texto cinza claro       ← Textos CINZA CLARO
   [Botão] → hover preto   ← Hover TEXTO PRETO
                           
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  
```

---

## 🔍 Teste de Contraste (Ferramentas)

### Online (Rápido):
1. **WebAIM Contrast Checker**
   https://webaim.org/resources/contrastchecker/
   
   Alto Contraste:
   - Foreground: #FFFFFF
   - Background: #000000
   - Resultado esperado: 21:1 (AAA ✅)
   
   Dark Mode:
   - Foreground: #FFFFFF
   - Background: #0f172a
   - Resultado esperado: 15:1+ (AAA ✅)

### Browser DevTools:
```
1. F12 (abrir DevTools)
2. Inspecionar elemento de texto
3. Verificar "Computed" → "Accessibility"
4. Conferir "Contrast ratio"
```

---

## ⚙️ Comandos de Debug

### Ver tema atual:
```javascript
document.documentElement.getAttribute('data-theme')
```

### Ver localStorage:
```javascript
localStorage.getItem('site-theme')
```

### Resetar tudo:
```javascript
localStorage.removeItem('site-theme');
document.documentElement.setAttribute('data-theme', 'default');
location.reload();
```

### Testar temas manualmente:
```javascript
// Alto Contraste
document.documentElement.setAttribute('data-theme', 'alto-contraste');

// Dark
document.documentElement.setAttribute('data-theme', 'dark');

// Normal
document.documentElement.setAttribute('data-theme', 'default');
```

---

## 📱 Teste Mobile Rápido

### iOS Safari:
```
1. Abrir site no iPhone
2. Tocar botão de acessibilidade
3. Selecionar tema
4. Rolar página inteira
5. Testar botões e formulários
```

### Android Chrome:
```
1. Abrir site no Android
2. Tocar botão flutuante
3. Trocar entre temas
4. Verificar responsividade
5. Testar interações
```

---

## ✅ Aprovação Rápida

### Antes de aprovar, confirme:

**Alto Contraste:**
- [ ] Fundo 100% preto
- [ ] Texto 100% branco
- [ ] Zero elementos invisíveis
- [ ] Botões funcionais
- [ ] Formulários funcionais

**Dark Mode:**
- [ ] Títulos brancos
- [ ] Textos legíveis
- [ ] Botão hover CORRETO (texto preto)
- [ ] Navbar visível
- [ ] Footer visível

**Normal:**
- [ ] Design original intacto

---

## 🚀 Critérios de Produção

### ✅ PRONTO para produção se:
- Todos os checkboxes marcados
- Contraste WCAG AA/AAA atingido
- Testado em 2+ navegadores
- Testado em mobile
- Nenhum elemento invisível

### ⏸️ NÃO PRONTO se:
- Qualquer elemento invisível
- Contraste abaixo de 4.5:1
- Botão hover com problema
- Quebra de layout

---

## 📊 Relatório Final

Após validação, preencha:

```
Data: __/__/____
Testador: _______________

□ Modo Normal: OK / Problema: ___________
□ Alto Contraste: OK / Problema: ___________
□ Modo Dark: OK / Problema: ___________

Navegadores testados:
□ Chrome   □ Firefox   □ Safari   □ Edge

Dispositivos testados:
□ Desktop   □ Tablet   □ Mobile

Contraste validado:
□ Alto Contraste: 21:1 (AAA)
□ Dark Mode: 15:1+ (AAA)

Aprovado para produção: □ SIM   □ NÃO

Observações:
_________________________________
_________________________________
```

---

**Time Clean - Lavanderia Industrial**  
**Validação Rápida v1.0**
