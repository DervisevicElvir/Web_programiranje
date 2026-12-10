const board = document.getElementById("board");
const colors = ["color1", "color2", "color3", "color4", "color5", "color6"];
const sampleImages = ["slike/slika1.png", "slike/slika2.png", "slike/slika3.jpg", "slike/slika4.png"];
const sampleQuotes = [
  "“Svaka dovoljno napredna tehnologija jednaka je magiji.” – Arthur C. Clarke",
  "“Tehnologija je riječ koja opisuje nešto što još ne funkcionira.” – Douglas Adams",
  "“Ne osnivate zajednice. Zajednice već postoje.” – Mark Zuckerberg"
];
function makeDraggable(el) {
  let offsetX, offsetY;
  let delBtn = el.querySelector(".delete-btn");
  if (!delBtn) {
    delBtn = document.createElement("button");
    delBtn.textContent = "📌";
    delBtn.className = "delete-btn";
    el.appendChild(delBtn);
  }
  delBtn.addEventListener("click", (e) => { e.stopPropagation(); el.remove(); });
  el.addEventListener("mousedown", (e) => {
    if (e.target === delBtn) return;
    offsetX = e.clientX - el.offsetLeft;
    offsetY = e.clientY - el.offsetTop;
    function drag(ev) { ev.preventDefault(); el.style.left = ev.clientX - offsetX + "px"; el.style.top = ev.clientY - offsetY + "px"; }
    function dragEnd() { document.removeEventListener("mousemove", drag); document.removeEventListener("mouseup", dragEnd); }
    document.addEventListener("mousemove", drag);
    document.addEventListener("mouseup", dragEnd);
  });
}
document.getElementById("addNoteBtn").addEventListener("click", () => {
  const note = document.createElement("div");
  note.className = "note " + colors[Math.floor(Math.random() * colors.length)];
  note.contentEditable = "true";
  note.style.left = Math.random() * 500 + "px";
  note.style.top = Math.random() * 300 + "px";
  note.textContent = "Napiši nešto...";
  makeDraggable(note);
  board.appendChild(note);
});
document.getElementById("addImageBtn").addEventListener("click", () => {
  const div = document.createElement("div");
  div.className = "pinned-img";
  div.style.left = Math.random() * 400 + "px";
  div.style.top = Math.random() * 250 + "px";
  const img = document.createElement("img");
  img.src = sampleImages[Math.floor(Math.random() * sampleImages.length)];
  div.appendChild(img);
  makeDraggable(div);
  board.appendChild(div);
});
document.getElementById("addQuoteBtn").addEventListener("click", () => {
  const q = document.createElement("div");
  q.className = "quote";
  q.textContent = sampleQuotes[Math.floor(Math.random() * sampleQuotes.length)];
  q.style.left = Math.random() * 400 + "px";
  q.style.top = Math.random() * 250 + "px";
  q.contentEditable = "true";
  makeDraggable(q);
  board.appendChild(q);
});
document.getElementById("saveBtn").addEventListener("click", () => {
  const items = [];
  document.querySelectorAll("#board > div").forEach((el) => {
    items.push({
      type: el.classList.contains("note") ? "note" : el.classList.contains("quote") ? "quote" : "image",
      className: el.className,
      html: el.innerHTML,
      left: el.style.left,
      top: el.style.top
    });
  });
  localStorage.setItem("visionBoardItems", JSON.stringify(items));
  alert("Board saved!");
});
const data = localStorage.getItem("visionBoardItems");
if (data) {
  JSON.parse(data).forEach((item) => {
    const div = document.createElement("div");
    div.className = item.className;
    div.style.left = item.left;
    div.style.top = item.top;
    div.innerHTML = item.html;
    if (item.type !== "image") div.contentEditable = "true";
    makeDraggable(div);
    board.appendChild(div);
  });
}
document.getElementById("clearBtn").addEventListener("click", () => {
  if (confirm("Clear the board?")) { board.innerHTML = ""; localStorage.removeItem("visionBoardItems"); }
});