const moods = {
  sad: {
    emoji: "🥹", title: "Hoje é dia de sentir tudo, Carol",
    quote: "Carol, se for para sofrer, que seja com produção cinematográfica. A Taylor já separou o lenço, a ponte de dez minutos e o close na janela. 💔",
    song: "All Too Well (10 Minute Version)", album: "Red (Taylor's Version)", search: "Taylor Swift All Too Well 10 Minute Version official music video"
  },
  love: {
    emoji: "😍", title: "A era apaixonadinha chegou!",
    quote: "Carol, eu e a Taylor aprovamos esse romance! Que nunca faltem borboletas no estômago e alguém que te escolha em todas as eras. 💗",
    song: "Lover", album: "Lover", search: "Taylor Swift Lover official music video"
  },
  angry: {
    emoji: "😡", title: "Atenção: Carol entrou na era Reputation",
    quote: "Respira, Carol. Não precisa mandar indireta: a Taylor já transformou sua raiva em hit. E lembre-se: a reputação é sua, o problema é dos outros. 🐍",
    song: "Look What You Made Me Do", album: "reputation", search: "Taylor Swift Look What You Made Me Do official music video"
  },
  power: {
    emoji: "💅", title: "Quem precisa de validação quando tem brilho próprio?",
    quote: "Carol, você não é figurante no clipe de ninguém. Bota o salto, pega sua coroa e vai brilhar: hoje é dia de Bejeweled! ✨",
    song: "Bejeweled", album: "Midnights", search: "Taylor Swift Bejeweled official music video"
  },
  main: {
    emoji: "✨", title: "A protagonista dessa história é você",
    quote: "Carol, se a vida fosse uma turnê, esse seria seu momento no palco, com pulseiras brilhando e todo mundo cantando seu nome. Nunca duvide da sua própria era! 💫",
    song: "You're On Your Own, Kid", album: "Midnights", search: "Taylor Swift You're On Your Own Kid official audio"
  },
  happy: {
    emoji: "🥳", title: "Carol está oficialmente na era 22!",
    quote: "Hoje o roteiro é: rir alto, dançar sem motivo e agir como se estivesse no melhor dia da turnê. Se alguém perguntar, você está se sentindo 22! 🎉",
    song: "22", album: "Red", search: "Taylor Swift 22 official music video"
  },
  miss: {
    emoji: "😭", title: "Alguém desbloqueou uma memória, né?",
    quote: "Carol, não vamos voltar no tempo… mas podemos colocar a trilha sonora, olhar pela janela e fingir que estamos num clipe em câmera lenta. A Taylor entende. 🍂",
    song: "Back to December", album: "Speak Now", search: "Taylor Swift Back to December official music video"
  },
  tired: {
    emoji: "🥱", title: "Carol, até a Taylor precisa de uma pausa",
    quote: "Você já enfrentou eras, pontes, regravações e muita coisa nessa vida. Hoje sua única missão é descansar. Amanhã a gente volta a ser a indústria musical. 🛌",
    song: "Anti-Hero", album: "Midnights", search: "Taylor Swift Anti-Hero official music video"
  }
};

const keys = Object.keys(moods);
const result = document.getElementById("result");

function showMood(key) {
  const item = moods[key];
  document.getElementById("resultEmoji").textContent = item.emoji;
  document.getElementById("resultTitle").textContent = item.title;
  document.getElementById("resultQuote").textContent = item.quote;
  document.getElementById("songTitle").textContent = item.song;
  document.getElementById("songAlbum").textContent = item.album;
  document.getElementById("watchLink").href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(item.search);
  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth", block: "center" });
}

document.querySelectorAll(".mood").forEach(button => {
  button.addEventListener("click", () => showMood(button.dataset.mood));
});
document.getElementById("randomBtn").addEventListener("click", () => {
  const key = keys[Math.floor(Math.random() * keys.length)];
  showMood(key);
});
document.getElementById("againBtn").addEventListener("click", () => {
  result.classList.add("hidden");
  document.getElementById("inicio").scrollIntoView({ behavior: "smooth" });
});
