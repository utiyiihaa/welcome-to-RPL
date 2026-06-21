/* TYPING EFFECT */

const text =
"HEY AWANG 💙";

let i = 0;

function ketik(){

if(i < text.length){

document.getElementById("typing")
.innerHTML += text.charAt(i);

i++;

setTimeout(ketik,100);

}

}

ketik();

/* TOMBOL PREDIKSI */

function prediksi(){

const hasil =
document.getElementById("hasil");

hasil.style.display = "block";

hasil.innerHTML = `

🔮 Sedang membaca masa depan...

<br><br>

💻 Kemungkinan belajar coding : 100%

<br>

☕ Kemungkinan begadang tugas : 87%

<br>

😂 Kemungkinan ketawa bareng teman : 100%

<br>

🎯 Kemungkinan masuk RPL : MASIH MISTERI

<br><br>

✨ Tapi semoga hasil terbaik datang buatmu.
`;

}

/* TOMBOL PESAN */

function pesan(){

const hasil =
document.getElementById("hasil");

hasil.style.display = "block";

hasil.innerHTML = `

💙 Hai Awang 💙

<br><br>

Apapun hasilnya nanti,
semoga kamu masuk ke tempat
yang memang paling cocok buatmu.

<br><br>

Tapi kalau ternyata langkahmu
berakhir di RPL...

<br><br>

Selamat datang.

Di sini ada coding,
project,
error,
revisi,
dan banyak cerita seru
yang mungkin bakal dikenang
bertahun-tahun nanti.

🌷✨

`;

}

/* TOMBOL MOTIVASI */

function motivasi(){

const hasil =
document.getElementById("hasil");

hasil.style.display = "block";

const quotes = [

"🚀 Programmer hebat juga pernah bingung sama titik koma.",

"💻 Semua orang mulai dari nol.",

"🔥 Jangan takut mencoba hal baru.",

"✨ Siapa tahu tahun depan kamu jadi anak RPL.",

"🎯 Hasil terbaik sedang menuju kamu.",

"🌟 Terus maju meski belum tahu hasil akhirnya."

];

const random =
Math.floor(Math.random()*quotes.length);

hasil.innerHTML = quotes[random];

}

/* MATRIX EFFECT */

const canvas =
document.getElementById("matrix");

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

const letters =
"01AWANGRPL";

const fontSize = 18;

const columns =
canvas.width / fontSize;

const drops = [];

for(let x=0;x<columns;x++){

drops[x]=1;

}

function draw(){

ctx.fillStyle =
"rgba(0,18,51,0.08)";

ctx.fillRect(
0,
0,
canvas.width,
canvas.height
);

ctx.fillStyle =
"#38bdf8";

ctx.font =
fontSize + "px monospace";

for(let i=0;i<drops.length;i++){

const text =
letters[Math.floor(
Math.random()*letters.length
)];

ctx.fillText(
text,
i*fontSize,
drops[i]*fontSize
);

if(
drops[i]*fontSize >
canvas.height &&
Math.random() > 0.975
){
drops[i]=0;
}

drops[i]++;

}

}

setInterval(draw,35);

window.addEventListener(
"resize",
()=>{

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

}
);