
/* Kipzapp — game data and rendering */
const GAMES = [

  { id:"torturelab", title:"TortureLab", category:"Horror", tagline:"A dark experiment where every choice leaves a mark. Not for the faint-hearted.", featured:true, soon:false, url:"https://y2kmahz.github.io/tormentlab/", image:"./images/torturelab.jpg", palette:["#be3c30","#4a1a1b","#0b0808"] },

  { id:"grave-shift", title:"Grave Shift", category:"Horror", tagline:"Stack the dead, keep your nerve, and put your name on the leaderboard. 18+.", featured:true, soon:false, url:"https://y2kmahz.github.io/Grave-Shift/", image:"./images/grave-shift.jpg", palette:["#ff3d8b","#4a1f45","#07030f"] },

 { id:"limit-rush", title:"Limit Rush", category:"Arcade", tagline:"Push your limits. How far can you go?", featured:true, soon:false, url:"https://y2kmahz.github.io/limit-rush/", image:"./images/limit-rush.jpg", palette:["#c7f36b","#426b3b","#101311"] },

{ id:"moonlit-keys", title:"Moonlit Keys", category:"Music", tagline:"Play piano under the stars, or follow falling notes while a band plays along. No pressure.", featured:true, soon:false, url:"https://y2kmahz.github.io/moonlit-keys/", image:"./images/moonlit-keys.jpg", palette:["#f6c86a","#4a2390","#080c22"] },
  
  { id:"the-quiet-garden", title:"The Quiet Garden", category:"Relaxing", tagline:"Tend a slow, ambient garden at your own pace. No timers, no pressure.", featured:true, soon:false, url:"https://y2kmahz.github.io/the-quiet-garden/", image:"./images/quiet-garden.jpg", palette:["#d6ecc4","#3f7d65","#10201c"] },
  
  { id:"soon-adventure", title:"Coming soon", category:"Adventure", tagline:"A new world to explore is on its way.", featured:false, soon:true, url:"", image:"", palette:["#f0b86e","#2d6a72","#12171a"] },
  { id:"soon-puzzle", title:"Coming soon", category:"Puzzle", tagline:"A thoughtful puzzle experience is on its way.", featured:false, soon:true, url:"", image:"", palette:["#a796ec","#3a3a7a","#0f0e1a"] },
  { id:"soon-simulation", title:"Coming soon", category:"Simulation", tagline:"A new simulation is on its way.", featured:false, soon:true, url:"", image:"", palette:["#82beeb","#2a4f7a","#0d131a"] },
  { id:"soon-relaxing", title:"Coming soon", category:"Relaxing", tagline:"Another calm corner is on its way.", featured:false, soon:true, url:"", image:"", palette:["#e6d9b0","#5a7a52","#12180f"] }
];

const state={query:"",category:"All"};
const $=id=>document.getElementById(id);

function esc(value){
  const el=document.createElement("div");
  el.textContent=value==null?"":String(value);
  return el.innerHTML;
}

function artStyle(game){
  if(game.image)return "background-image:url('"+encodeURI(game.image)+"');background-size:cover;background-position:center;";
  const [hi,mid,deep]=game.palette;
  return "background:radial-gradient(circle at 72% 26%,"+hi+"e6 0,transparent 16%),radial-gradient(ellipse at 22% 92%,"+mid+" 0,transparent 62%),radial-gradient(ellipse at 82% 72%,"+mid+"99 0,transparent 55%),linear-gradient(170deg,"+mid+"55,"+deep+"),"+deep;
}

function featuredCard(g){
  return '<a class="fcard" href="'+esc(g.url||"#browse")+'" aria-label="Play '+esc(g.title)+'"><div class="art" style="'+artStyle(g)+'"></div><div class="shade"></div><div class="body"><span class="tag">'+esc(g.category)+'</span><h2>'+esc(g.title)+'</h2><p>'+esc(g.tagline)+'</p><span class="play">Play now <span aria-hidden="true">↗</span></span></div></a>';
}

function renderFeatured(){
  const playable=GAMES.filter(g=>g.featured&&!g.soon);
  $("featured-grid").innerHTML=playable.map(featuredCard).join("");
  $("game-count").textContent=playable.length+" games to play";
}

renderFeatured();
