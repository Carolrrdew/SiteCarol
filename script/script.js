// Pergunta 1
function checkAnswer1() {
  const answer = document.getElementById('answer1').value.trim().toLowerCase();
  const error = document.querySelector('#q1 .error');
  if(answer === "caroline rocha rodrigues") {
    document.getElementById('q1').classList.remove('active');
    document.getElementById('q2').classList.add('active');
  } else {
    error.style.display = 'block';
  }
}

// Pergunta 2
function checkAnswer2() {
  const answer = document.getElementById('answer2').value;
  const error = document.querySelector('#q2 .error');
  if(answer === "4") { // meses
    document.getElementById('q2').classList.remove('active');
    document.getElementById('q3').classList.add('active');
  } else {
    error.style.display = 'block';
  }
}

// Pergunta 3
function checkAnswer3() {
  document.getElementById('q3').classList.remove('active');
  document.getElementById('q4').classList.add('active');
}

// Pergunta 4
function hoverWrong(btn) {
  const message = btn.parentElement.nextElementSibling;
  message.textContent = "Ainda não 😘";
}

function wrongClick(btn) {
  const message = btn.parentElement.nextElementSibling;
  message.textContent = "Ainda não 😘";
}

function nextCard(id) {
  document.getElementById('q4').classList.remove('active');
  document.getElementById(id).classList.add('active');
}
