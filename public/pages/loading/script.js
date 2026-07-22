const progressBar = document.querySelector(".progress-bar");

const progress = [];

// cria 50 barrinhas de loading.
for (let i = 0; i < 50; i++) {
  const bar = document.createElement("div");
  bar.classList.add("bar");
  progressBar.appendChild(bar);
  progress.push(bar);
}

let current = 0;

const interval = setInterval(() => {
  if (current >= progress.length) {
    window.location.href = "/home";
    clearInterval(interval);
    return;
  }

  console.log(current);
  progress[current].classList.add("active");
  current++;
 
}, 100);