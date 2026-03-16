# 🏋️ WKList

> **Uma playlist para seus treinos.** Monte sua sequência de exercícios, configure o tempo de cada um e deixe o app guiar sua sessão — sem precisar olhar pro celular a cada série.

<br/>

## ✨ Funcionalidades

- 📋 **Playlist de exercícios** — adicione, organize e remova exercícios da sua sessão
- ⏱️ **Timer por exercício** — configure o tempo de cada série individualmente
- 🔁 **Sequência automática** — ao terminar um exercício, o próximo inicia após um descanso
- 🔔 **Avisos sonoros** — beeps nos últimos segundos do descanso e ao iniciar o próximo
- 🏆 **Conclusão de treino** — mensagem ao finalizar todos os exercícios da playlist
- 💾 **Persistência local** — tudo salvo no `localStorage`, sem necessidade de conta ou internet

<br/>

## 📸 Screenshots

> ![Print 1](images-git/wkplaylist-1.png)
> ![Print 2](images-git/wkplaylist-2.png)
> ![Print 3](images-git/wkplaylist-3.png)

<br/>

## 🔄 Como funciona

```
Adicione seus exercícios
        ↓
Configure o tempo de cada série (padrão: 30s)
        ↓
Clique ▶ no primeiro exercício
        ↓
Ao terminar → descanso de 10s com contagem regressiva
        ↓
Próximo exercício inicia automaticamente
        ↓
🏆 Treino concluído!
```

<br/>

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| React 19 | Interface e gerenciamento de estado |
| TypeScript | Tipagem estática |
| React Router | Navegação entre páginas |
| Web Audio API | Beeps sonoros nativos |
| localStorage | Persistência de dados |
| Vite | Build e dev server |

<br/>

## 🚀 Rodando localmente

```bash
# Clone o repositório
git clone https://github.com/Eduard0-code/WorkoutPlayList.git
# Navegue até a pasta do projeto
cd .\wkplaylist\

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

<br/>

## 🎯 Objetivo

O WKList nasceu de uma necessidade simples: **não perder o ritmo durante o treino**.

Em vez de ficar olhando pro celular pra saber qual exercício vem a seguir ou cronometrar manualmente cada série, a ideia é montar uma playlist antes de começar e deixar o app tomar conta da sequência — igual uma playlist de músicas, mas para exercícios.

O projeto também serve como **PoC de aprendizado**, explorando React + TypeScript com foco em estado global, roteamento, timers assíncronos e persistência local.

<br/>

## 👨‍💻 Autor

**Eduardo Costa Silva**
Estudante de Análise e Desenvolvimento de Sistemas — PUC Minas

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/eduardo-silva-322753172/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Eduard0-code)

---

<p align="center">Feito com inteligência e TypeScript</p>