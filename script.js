function toggle(el){
  el.classList.toggle("active");
}

let songs = [
  {title:"Shinunoga E-Wa", artist:"Fujii Kaze", src:"song11.mp3", cover:"song1.jpg"},
  {title:"Multo", artist:"Cup of Joe", src:"song22.mp3", cover:"song2.jpg"},
  {title:"Glue Song", artist:"beabadoobee", src:"song44.mp3", cover:"song4.jpg"},
  {title:"Gabriella", artist:"katseye", src:"song33.mp3", cover:"song3.jpg"}
];

let audio = document.getElementById("audio");
let title = document.getElementById("title");
let artist = document.getElementById("artist");
let cover = document.getElementById("cover");
let playBtn = document.getElementById("playBtn");
let progress = document.getElementById("progress");
let nowPlaying = document.getElementById("nowPlaying");

let index = 0;

function loadSong(i){
  let song = songs[i];

  title.innerText = song.title;
  artist.innerText = song.artist;
  audio.src = song.src;
  cover.src = song.cover;

  progress.value = 0;

  if(nowPlaying){
    nowPlaying.innerText = song.title + " - " + song.artist;
  }
}

loadSong(index);

function playPause(){
  if(audio.paused){
    audio.play();
    playBtn.innerText = "⏸";
  } else {
    audio.pause();
    playBtn.innerText = "▶";
  }
}

function next(){
  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
  playBtn.innerText = "⏸";
}

function prev(){
  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  audio.play();
  playBtn.innerText = "⏸";
}

audio.addEventListener("timeupdate", () => {
  if(!audio.duration) return;

  let percent = (audio.currentTime / audio.duration) * 100;
  progress.value = percent;
});

progress.addEventListener("input", () => {
  if(!audio.duration) return;

  audio.currentTime = (progress.value / 100) * audio.duration;
});

audio.addEventListener("ended", () => {
  next();
});

setInterval(() => {
  if(!audio.paused && audio.duration){
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
}, 300);