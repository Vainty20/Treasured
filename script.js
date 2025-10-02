function goBack() {
  window.location.href = "index.html";
}

function addDigit(digit) {
  const input = document.getElementById("passwordInput");
  if (input.value.length < 6) {
    input.value += digit;
  }
}

function clearDigit() {
  const input = document.getElementById("passwordInput");
  input.value = input.value.slice(0, -1);
}

function checkPassword() {
  const password = document.getElementById("passwordInput").value;
  const errorMsg = document.getElementById("errorMsg");

  const correctPassword = "061125"; // Change this

  if (password === correctPassword) {
    window.location.href = "main.html";
  } else {
    errorMsg.textContent = "Incorrect password. Try again!";
    document.getElementById("passwordInput").value = "";
  }
}

function openModal(id) {
  document.getElementById(id).style.display = "block";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// Close modal when clicking outside of it
window.onclick = function(event) {
  const modals = document.querySelectorAll(".modal");
  modals.forEach(modal => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
}

const slides = document.querySelectorAll('.slides img');
let index = 0;
let forward = true; // direction

function showNext() {
  slides.forEach((slide, i) => {
    const offset = i - index;
    const scale = Math.max(0.7, 1 - Math.abs(offset) * 0.15); // smaller behind
    const translateX = offset * 50;                             // shift side images
    slide.style.transform = `translateX(calc(-50% + ${translateX}px)) scale(${scale})`;
    slide.style.zIndex = 100 - Math.abs(offset);               // front on top
  });

  // Ping-pong logic
  if (forward) {
    if (index < slides.length - 1) index++;
    else forward = false;
  } else {
    if (index > 0) index--;
    else forward = true;
  }
}

setInterval(showNext, 1000);

function openLetter() {
  document.getElementById("letterImageContainer").style.display = "none";
  const letterTextContainer = document.getElementById("letterTextContainer");
  letterTextContainer.style.display = "block";

  // Add bounce animation to the loveletter.jpg
  const letterImage = letterTextContainer.querySelector(".letter-content");
  letterImage.classList.remove("bounce"); // reset animation
  void letterImage.offsetWidth; // force reflow (so animation can restart)
  letterImage.classList.add("bounce");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.style.display = "none";

  // Reset ONLY if it's the letter modal
  if (modalId === "letterModal") {
    document.getElementById("letterImageContainer").style.display = "block";
    document.getElementById("letterTextContainer").style.display = "none";
  }
}

onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);
};




