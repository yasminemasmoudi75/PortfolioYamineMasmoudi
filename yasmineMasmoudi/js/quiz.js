var formulaireQuiz = document.getElementById("quizForm");
var panneauResultat = document.getElementById("panneauResultat");
var zoneResultat = document.getElementById("resultatQuiz");
var zoneIncorrectes = document.getElementById("reponsesIncorrectes");
var zoneCorrectes = document.getElementById("reponsesCorrectes");
var questionsQuiz = [
  formulaireQuiz.q1,
  formulaireQuiz.q2,
  formulaireQuiz.q3,
  formulaireQuiz.q4,
  formulaireQuiz.q5,
  formulaireQuiz.q6,
  formulaireQuiz.q7,
  formulaireQuiz.q8,
  formulaireQuiz.q9,
  formulaireQuiz.q10
];
var reponsesCorrectes = [
  "Gérer et organiser le contenu d'une page",
  "<h1>",
  "href",
  "<img>",
  "<tr>",
  "#nom",
  "color",
  "De changer l'apparence au survol",
  "alert()",
  "if"
];

function validerQuiz() {
  var score = 0;
  var reponsesIncorrectes = "";
  var listeCorrectes = "";
  panneauResultat.hidden = true;
  zoneResultat.value = "";
  zoneIncorrectes.value = "";
  zoneCorrectes.value = "";

  for (var i = 0; i < questionsQuiz.length; i++) {
    var reponse = "";

    for (var j = 0; j < questionsQuiz[i].length; j++) {
      if (questionsQuiz[i][j].checked == true) {
        reponse = questionsQuiz[i][j].value;
      }
    }

    if (reponse == "") {
      alert("Répondez à toutes les questions avant de valider.");
      return;
    }

    listeCorrectes += (i + 1) + ". " + reponsesCorrectes[i] + "\n";

    if (reponse == reponsesCorrectes[i]) {
      score++;
    } else {
      reponsesIncorrectes += (i + 1) + ". " + reponse + "\n";
    }
  }

  var message = "Votre résultat : " + score + " / " + questionsQuiz.length + "\n";

  if (score == questionsQuiz.length) {
    message += "Excellent, toutes les réponses sont correctes !";
  } else if (score >= 8) {
    message += "Très bon résultat, continue comme ça !";
  } else if (score >= 5) {
    message += "Bon travail, une petite révision te fera progresser.";
  } else {
    message += "Continue à réviser les notions du Web, tu vas progresser.";
  }

  zoneResultat.value = message;
  zoneIncorrectes.value = reponsesIncorrectes;
  zoneCorrectes.value = listeCorrectes;
  panneauResultat.hidden = false;
}

formulaireQuiz.onreset = function () {
  panneauResultat.hidden = true;
};
