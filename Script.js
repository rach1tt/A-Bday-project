const button = document.getElementById("openButton");

button.addEventListener("click", function() {
    alert("For da biggest bhukkad ik ");
});

const captions = [
  "Goa 26'",
  "Cursed nilimbri",
  "The Beast and the GOAT",
  "Chill madi",
  "Accurate forehead",
  "Fav pic",
  "Bauni",
  "Gigachad Neelambari",
  "Ice cream paglu",
  "Traditional omg",
  "Pretty kurta",
  "Look how happy she is",
  "I dont even remember ye kab bheja tha"
];

document.querySelectorAll(".gallery img").forEach((img, i) => {
  const card = document.createElement("div");
  card.className = "photo-card";

  img.parentNode.insertBefore(card, img);
  card.appendChild(img);

  const caption = document.createElement("p");
  caption.className = "photo-caption";
  caption.textContent = captions[i];
  card.appendChild(caption);
});
