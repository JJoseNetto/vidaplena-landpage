# 🚀 Instruções de Instalação Rápida

## Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

## Passos para executar

1. **Instale as dependências:**
```bash
npm install
```

2. **Execute o projeto:**
```bash
npm run dev
```

3. **Acesse no navegador:**
```
http://localhost:5173
```

## 📦 Dependências Principais

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Lucide React

## ⚙️ Configuração do shadcn/ui

O projeto já está configurado com shadcn/ui. Os componentes estão em `src/components/ui/`.

Para adicionar novos componentes shadcn/ui, use:
```bash
npx shadcn-ui@latest add [component-name]
```

## 🎨 Personalização

- **Cores**: Edite `src/index.css` (variáveis CSS)
- **Componentes**: Modifique em `src/components/`
- **Estilos**: Use Tailwind CSS classes

## 🐛 Problemas Comuns

### Erro de módulo não encontrado
```bash
rm -rf node_modules package-lock.json
npm install
```

### Erro de TypeScript
```bash
npm run build
```

### Porta já em uso
Altere a porta no `vite.config.ts` ou use:
```bash
npm run dev -- --port 3000
```

