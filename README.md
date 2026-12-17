# 🧠 Neurologia | Landing Page

<p align="center">
  <a href="docs/images/pagina-inicial.webp"><img src="docs/images/pagina-inicial.webp" alt="Página inicial do site de Neurologia com cabeçalho, menu e apresentação da teleconsulta" width="100%"></a>
</p>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Design-Responsivo-527866?style=for-the-badge)

## 📋 Sobre o projeto

A **Landing Page de Neurologia** apresenta o atendimento por telemedicina em neurologia e neurodesenvolvimento, com conteúdo pensado para quem está conhecendo a consulta online.

### Como funciona na prática

1. A página explica como escolher um horário, preparar o dispositivo e entrar na chamada. Também reúne áreas de atendimento e perguntas frequentes.
2. Os botões abrem uma demonstração do fluxo de agendamento, com campos de exemplo para o visitante conhecer a interface.

### Como o projeto é construído

A página usa HTML, CSS e JavaScript, com animações em GSAP e suporte à preferência de movimento reduzido. O conteúdo foi inspirado na [página de telemedicina da Neurológica](https://www.neurologica.com.br/telemedicina-consulta-online-com-neurologista/).

## 🎯 Objetivos

- Construir uma presença digital profissional e acolhedora.
- Organizar informações sobre neurologia e neurodesenvolvimento.
- Priorizar a experiência de navegação em dispositivos móveis.
- Facilitar o acesso às opções de agendamento.
- Desenvolver uma solução leve, sem dependências externas obrigatórias.

## ✨ Funcionalidades

- Apresentação profissional e informações sobre atendimento.
- Layout responsivo para computadores, tablets e smartphones.
- Menu de navegação adaptado a dispositivos móveis.
- Botões de chamada para ação (CTA) em destaque.
- Interface demonstrativa de agendamento.
- Perguntas frequentes interativas.
- Navegação entre seções e metadados básicos de SEO.

### Áreas de atenção

| Neurologia | Neurodesenvolvimento |
| --- | --- |
| Enxaqueca | Autismo (TEA) |
| Tontura | TDAH |
| Convulsões | Desenvolvimento |
| Memória | Linguagem |
| Tremores | TOD |
| Sono | |

## 🎨 Design e experiência do usuário

A identidade visual utiliza tons de turquesa, azul e branco, buscando transmitir tranquilidade e acolhimento. A organização do conteúdo prioriza hierarquia visual, legibilidade e acesso rápido às principais ações.

### Fotografias

As três fotografias ficam em `img/` e preservam o enquadramento sem rostos visíveis. A imagem de abertura tem prioridade de carregamento e as duas fotos em WebP usam carregamento sob demanda.

| Uso | Autor e foto original |
| --- | --- |
| Abertura | [Unsplash · Profissional com celular](https://images.unsplash.com/photo-1576091160399-112ba8d25d1d) |
| Abordagem | [Kaboompics · Acolhimento na consulta](https://www.pexels.com/photo/a-doctor-and-patient-doing-handshake-5206923/) |
| Neurodesenvolvimento | [Ivan S · Brincadeira com blocos de madeira](https://www.pexels.com/photo/kid-playing-wooden-toys-8504533/) |

As imagens são ilustrativas. Consulte as licenças do [Pexels](https://www.pexels.com/license/) e do [Unsplash](https://unsplash.com/license) para reutilizá-las.

### Animações e acessibilidade

- A sequência de abertura usa uma timeline do GSAP para apresentar a foto, o título, as ações de navegação.
- O ScrollTrigger anima os grupos de conteúdo uma vez ao entrarem na tela.
- A preferência de movimento reduzido do sistema desativa as animações e a rolagem suave.
- A página mantém os textos, os cartões e a navegação disponíveis se as bibliotecas de animação falharem.

## Tecnologias e estrutura

O site usa HTML, CSS e JavaScript. As cópias locais do [GSAP 3.13.0 e do ScrollTrigger](https://gsap.com/docs/v3/) permitem executar as animações offline. O desenvolvimento seguiu as [skills oficiais do GSAP](https://github.com/greensock/gsap-skills).

```text
neurologia/
├── index.html                    # Estrutura da página de telemedicina e do agendamento demonstrativo
├── css/                          # Estilos da página
│   └── style.css                 # Layout, identidade visual e responsividade
├── img/                          # Fotografias usadas no site
│   ├── acolhimento.webp          # Foto da seção sobre o atendimento
│   ├── desenvolvimento.webp      # Foto da seção de neurodesenvolvimento
│   └── teleconsulta.jpg          # Foto da abertura sobre consulta online
├── js/                           # Scripts da página
│   ├── script.js                 # Interações da página e animações
│   └── vendor/                   # Cópias locais das bibliotecas de animação
│       ├── gsap.min.js           # Biblioteca de animações
│       └── ScrollTrigger.min.js  # Plugin para animações durante a rolagem
├── docs/                         # Arquivos de apoio à documentação
│   └── images/                   # Capturas exibidas no README
│       └── pagina-inicial.webp   # Captura da página inicial com cabeçalho e menu
└── README.md                     # Documentação do projeto
```

## Como executar localmente

Abra `neurologia/index.html` no navegador. Não há etapa de compilação ou instalação de pacotes.

Para testar por HTTP, abra o terminal na pasta que contém `index.html` e execute com Python instalado.

```bash
python -m http.server 8000
```

Acesse [localhost:8000](http://localhost:8000).

## Publicação no GitHub Pages

1. Coloque o conteúdo de `neurologia/` na raiz do repositório, mantendo as pastas `css/`, `img/` e `js/` ao lado de `index.html`.
2. Em **Settings → Pages**, selecione **Deploy from a branch**.
3. Escolha a branch `main` e a pasta `/(root)`, depois clique em **Save**.

## 📌 Escopo e limitações

Este é um projeto de portfólio com arquitetura estática. A interface de agendamento não realiza reservas reais, não envia dados a um servidor e não possui integração com prontuários ou plataformas clínicas. Para utilização em produção, o conteúdo médico e as informações profissionais devem ser validados pelo responsável pelo atendimento.

## 🔮 Possíveis evoluções

- Integração com WhatsApp ou plataforma de agendamento.
- Integração com API para gerenciamento de consultas.
- Personalização da identidade visual e do conteúdo.
- Aprimoramento de acessibilidade, SEO e desempenho.
- Configuração de domínio personalizado.

## 👨‍💻 Desenvolvedor

**Cleverson dos Passos**

Desenvolvedor com foco em Python, desenvolvimento back-end, APIs REST, automação e soluções web.

- [GitHub](https://github.com/Cleverson10C)
- [App Motoristas](https://github.com/Cleverson10C/app_motorista)
- [LucroVision](https://github.com/Cleverson10C/LucroVision)

---

Desenvolvido por **Cleverson dos Passos** como parte do portfólio de desenvolvimento de software.
