# Clínica VidaPlena - Landing Page React + shadcn/ui

Uma landing page profissional, moderna e altamente conversiva desenvolvida com **React**, **TypeScript**, **Vite** e **shadcn/ui** para apresentar a Clínica VidaPlena.

## 🚀 Tecnologias

- **React 18** - Biblioteca JavaScript para interfaces
- **TypeScript** - Tipagem estática
- **Vite** - Build tool rápida
- **shadcn/ui** - Componentes UI modernos e acessíveis
- **Tailwind CSS** - Framework CSS utility-first
- **Framer Motion** - Animações suaves
- **Lucide React** - Ícones modernos

## 📋 Funcionalidades

- ✅ Design moderno e responsivo
- ✅ Animações suaves com Framer Motion
- ✅ Componentes shadcn/ui (Button, Card, Input, etc.)
- ✅ Formulários funcionais com validação
- ✅ Navegação suave entre seções
- ✅ Menu mobile responsivo
- ✅ Sistema de notificações (Toast)
- ✅ Contador animado de estatísticas
- ✅ Máscara de telefone automática

## 🛠️ Instalação

1. **Instale as dependências:**
```bash
npm install
```

2. **Execute o projeto em desenvolvimento:**
```bash
npm run dev
```

3. **Build para produção:**
```bash
npm run build
```

4. **Preview da build:**
```bash
npm run preview
```

## 📁 Estrutura do Projeto

```
clinica-vidaplena/
├── src/
│   ├── components/          # Componentes React
│   │   ├── ui/              # Componentes shadcn/ui
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Sobre.tsx
│   │   ├── Especialidades.tsx
│   │   ├── Tecnologia.tsx
│   │   ├── Depoimentos.tsx
│   │   ├── Agendamento.tsx
│   │   ├── Localizacao.tsx
│   │   ├── Contato.tsx
│   │   └── Footer.tsx
│   ├── contexts/            # Contextos React
│   │   └── ToastContext.tsx
│   ├── lib/                 # Utilitários
│   │   └── utils.ts
│   ├── App.tsx             # Componente principal
│   ├── main.tsx            # Entry point
│   └── index.css           # Estilos globais
├── public/                 # Arquivos estáticos
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── components.json         # Configuração shadcn/ui
```

## 🎨 Componentes shadcn/ui Utilizados

- `Button` - Botões com variantes
- `Card` - Cards para conteúdo
- `Input` - Campos de entrada
- `Label` - Labels para formulários
- `Select` - Seletores dropdown
- `Textarea` - Áreas de texto
- `Badge` - Badges e tags
- `Toast` - Notificações

## 📱 Seções da Landing Page

1. **Hero** - Apresentação principal com CTAs
2. **Sobre** - Missão, visão e valores
3. **Especialidades** - Cards das especialidades médicas
4. **Tecnologia** - Estrutura e equipamentos
5. **Depoimentos** - Testemunhos de pacientes
6. **Agendamento** - Formulário de agendamento
7. **Localização** - Informações de contato
8. **Contato** - Formulário de contato
9. **Footer** - Rodapé completo

## 🎯 Personalização

### Cores

As cores podem ser personalizadas no arquivo `src/index.css` nas variáveis CSS:

```css
:root {
  --primary: 217 91% 60%;      /* Azul */
  --secondary: 142 76% 36%;    /* Verde */
  /* ... */
}
```

### Componentes

Todos os componentes estão em `src/components/` e podem ser facilmente modificados.

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run preview` - Preview da build
- `npm run lint` - Executa o linter

## 🌐 Deploy

O projeto pode ser deployado em qualquer plataforma que suporte aplicações React:

- **Vercel** (recomendado)
- **Netlify**
- **GitHub Pages**
- **AWS Amplify**

## 📄 Licença

Este projeto foi criado para fins de portfólio e demonstração.

---

**Desenvolvido com ❤️ usando React + shadcn/ui**
