// Sample memories (replace with your own)
const memories = [
  {
    photo: "/images/VFEN6990.JPG", // Replace with actual paths
    title: "Your first stop at Casablanca",
    description: "United kingdom here we come ",
    date: "June 2024",
  },

  {
    photo: "/images/background.JPG", // Replace with actual paths
    title: "Your First Birthday Selfie",
    description: "When you sent me this, I couldn’t stop smiling at your glow.",
    date: "June 2024",
  },

  {
    photo: "/images/RIBB9681.JPG",
    title: "Happy You",
    description:
      "You looked so happy here, it’s one of my favorite memory of you.",
    date: "July 2025",
  },
  {
    photo: "/images/bread seller.PNG",
    title: "Bread Seller",
    description: "This photo captures your joy perfectly. It’s contagious!",
    date: "June 2025",
  },
  {
    photo: "/images/UFVK3078.JPG",
    title: "Boss Lady",
    description:
      "Even you choose not to smile,beauty still plenty for the face ",
    date: "August 2025",
  },

  {
    photo: "/images/nysc.JPG",
    title: "Corper WEE",
    description:
      "You said 'finally them don post my NYSC pic ,delay is not denial ' ",
    date: "March 2025",
  },
  {
    photo: "/images/ed.JPG",
    title: "A MESSAGE FROM MY HEART ",
    description:
      "I know things haven't been easy for between us lately.We had our fights,silences,and moment that felt heavy.you mean so much to me than words can hold.i am not perfect ,i have made mistakes-but my heart is still yours forever.i still choose you everyday,i still belive in us.forgive all my transgression..i love you",
    date: "today 2025",
  },

  // Add 2-3 more for a fuller timeline
];

// Random love messages
const loveMessages = [
  "Your smile lights up my world, even from miles away.",
  "Every Text from you feels like a warm hug.",
  "I am counting the days until I can see you in person.",
  "You're my favorite person to think about, always.",
  // Add more personal messages
];

// Populate timeline
const timeline = document.querySelector(".timeline");
memories.forEach((memory, index) => {
  const item = document.createElement("div");
  item.classList.add("timeline-item");
  item.innerHTML = `
      <img src="${memory.photo}" alt="${memory.title}">
      <div class="content">
        <h3>${memory.title}</h3>
        <p>${memory.description}</p>
        <small>${memory.date}</small>
      </div>
    `;
  timeline.appendChild(item);

  // Animate items on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  observer.observe(item);

  // Open modal on click
  item.addEventListener("click", () => openModal(memory));
});

// Modal functionality
const modal = document.getElementById("memoryModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalDate = document.getElementById("modalDate");
const closeModal = document.getElementById("closeModal");

function openModal(memory) {
  modalImage.src = memory.photo;
  modalTitle.textContent = memory.title;
  modalDescription.textContent = memory.description;
  modalDate.textContent = memory.date;
  modal.style.display = "flex";
}

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Typing animation for love messages
const loveButton = document.getElementById("loveButton");
const messageBox = document.getElementById("messageBox");

function typeMessage(text) {
  messageBox.textContent = "";
  let i = 0;
  const speed = 50; // Typing speed in ms
  function type() {
    if (i < text.length) {
      messageBox.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  messageBox.style.opacity = 1;
  type();
}

loveButton.addEventListener("click", () => {
  const randomMessage =
    loveMessages[Math.floor(Math.random() * loveMessages.length)];
  messageBox.style.opacity = 0;
  setTimeout(() => typeMessage(randomMessage), 300);
});
