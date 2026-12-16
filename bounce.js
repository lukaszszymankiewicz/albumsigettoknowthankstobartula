var covers = [
  "ahmed-play-monk",
  "dying-fetus-reign-supreme",
  "electric-callboy-tanzneid",
  "gaza-i-dont-care-where-i-go-when-i-die",
  "genghis-tron-signal-fire",
  "honningbarna-soft-spot",
  "luxtorpeda-szukamy-guza",
  "maruja-pain-to-power",
  "monolord-v-nir",
  "neurosis-undying-love-for-a-burning-world",
  "sleep-hempispheres",
  "sumac-what-one-becomes",
  "today-is-the-day-willpower",
  "youth-code-a-place-to-stand"
];
var SIZE = 200;
var albums = [];

function overlap(a, b) {
  return a.x < b.x + SIZE && a.x + SIZE > b.x && a.y < b.y + SIZE && a.y + SIZE > b.y;
}

function randomSpeed() {
  var s = 0.5 + Math.random() * 0.7;
  return Math.random() < 0.5 ? -s : s;
}

covers.forEach(function (name) {
  var img = document.createElement("img");
  img.className = "album";
  img.src = "covers/" + name + ".jpg";
  img.alt = name;
  document.body.appendChild(img);

  var a = { img: img, x: 0, y: 0, vx: randomSpeed(), vy: randomSpeed() };

  // try to start without overlapping the others
  for (var tries = 0; tries < 200; tries++) {
    a.x = Math.random() * Math.max(0, window.innerWidth - SIZE);
    a.y = Math.random() * Math.max(0, window.innerHeight - SIZE);
    if (!albums.some(function (b) { return overlap(a, b); })) break;
  }
  albums.push(a);
});

function tick() {
  var w = window.innerWidth;
  var h = window.innerHeight;

  // move + bounce off the edges
  albums.forEach(function (a) {
    a.x += a.vx;
    a.y += a.vy;
    if (a.x < 0) { a.x = 0; a.vx = -a.vx; }
    if (a.x + SIZE > w) { a.x = Math.max(0, w - SIZE); a.vx = -a.vx; }
    if (a.y < 0) { a.y = 0; a.vy = -a.vy; }
    if (a.y + SIZE > h) { a.y = Math.max(0, h - SIZE); a.vy = -a.vy; }
  });

  // two albums collide: both turn around and step back out of each other
  for (var i = 0; i < albums.length; i++) {
    for (var j = i + 1; j < albums.length; j++) {
      var a = albums[i], b = albums[j];
      if (overlap(a, b)) {
        a.vx = -a.vx; a.vy = -a.vy;
        b.vx = -b.vx; b.vy = -b.vy;
        a.x += a.vx * 2; a.y += a.vy * 2;
        b.x += b.vx * 2; b.y += b.vy * 2;
      }
    }
  }

  albums.forEach(function (a) {
    a.img.style.left = a.x + "px";
    a.img.style.top = a.y + "px";
  });
  requestAnimationFrame(tick);
}

tick();
