// Checks the answer if correct or not
function checkQuiz() {
  let score = 0;

  // Get all quiz cards
  const cards = document.querySelectorAll(".card-quizzes");

  // Reset borders before checking
  cards.forEach(card => card.style.border = "none");

  // Question 1
  let q1 = document.querySelector('input[name="q1"]:checked');
  if (q1) {
    if (q1.value === "a") {
      score++;
      cards[0].style.border = "3px solid green";
    } else {
      cards[0].style.border = "3px solid red";
    }
  }

  // Question 2
  let q2 = document.querySelector('input[name="q2"]:checked');
  if (q2) {
    if (q2.value === "c") {
      score++;
      cards[1].style.border = "3px solid green";
    } else {
      cards[1].style.border = "3px solid red";
    }
  }

  // Question 3
  let q3 = document.querySelector('input[name="q3"]:checked');
  if (q3) {
    if (q3.value === "b") {
      score++;
      cards[2].style.border = "3px solid green";
    } else {
      cards[2].style.border = "3px solid red";
    }
  }

    // Question 4
  let q4 = document.querySelector('input[name="q4"]:checked');
  if (q4) {
    if (q4.value === "c") {
      score++;
      cards[3].style.border = "3px solid green";
    } else {
      cards[3].style.border = "3px solid red";
    }
  }

    // Question 5
  let q5 = document.querySelector('input[name="q5"]:checked');
  if (q5) {
    if (q5.value === "c") {
      score++;
      cards[4].style.border = "3px solid green";
    } else {
      cards[4].style.border = "3px solid red";
    }
  }

  // Show result
  document.getElementById("result").innerHTML =
    "Your Score: " + score + " / 5";
}