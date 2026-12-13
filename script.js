// Quiz questions for the practice page
var questions = [
  {
    text: "What kind of paper works best?",
    options: ["Card stock", "Thin printer paper", "Newspaper"],
    answer: 1
  },
  {
    text: "When should you make the first center crease?",
    options: ["At the very start", "After folding the corners", "At the very end"],
    answer: 0
  },
  {
    text: "What should you do if the plane dives?",
    options: ["Throw harder", "Bend the back edges of the wings up", "Tape the nose"],
    answer: 1
  }
];

// Only run quiz code if this page has the quiz area
var quizArea = document.getElementById("quiz-area");

if (quizArea) {
  for (var i = 0; i < questions.length; i++) {
    var q = questions[i];
    var html = "<p><strong>" + (i + 1) + ". " + q.text + "</strong></p>";

    for (var j = 0; j < q.options.length; j++) {
      html += "<label><input type='radio' name='q" + i + "' value='" + j + "'> " + q.options[j] + "</label><br>";
    }

    quizArea.innerHTML += html;
  }
}

function checkQuiz() {
  var score = 0;

  for (var i = 0; i < questions.length; i++) {
    var picked = document.querySelector("input[name='q" + i + "']:checked");

    if (picked && Number(picked.value) === questions[i].answer) {
      score = score + 1;
    }
  }

  document.getElementById("quiz-result").innerHTML =
    "You got " + score + " out of " + questions.length + " correct.";
}

// Save checklist boxes so they stay checked after refresh
var boxes = document.querySelectorAll("input[type='checkbox']");

for (var k = 0; k < boxes.length; k++) {
  var box = boxes[k];

  // restore saved value
  if (localStorage.getItem(box.id) === "yes") {
    box.checked = true;
  }

  // save when clicked
  box.addEventListener("change", function () {
    if (this.checked) {
      localStorage.setItem(this.id, "yes");
    } else {
      localStorage.setItem(this.id, "no");
    }
  });
}