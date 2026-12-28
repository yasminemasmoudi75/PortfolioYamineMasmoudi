var formulaireQuiz = document.getElementById("quizForm");
var panneauResultat = document.getElementById("panneauResultat");
var zoneResultat = document.getElementById("resultatQuiz");
var zoneIncorrectes = document.getElementById("reponsesIncorrectes");
var zoneCorrectes = document.getElementById("reponsesCorrectes");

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
  var texteIncorrectes = "";
  var texteCorrectes = "";

  panneauResultat.hidden = true;
  zoneResultat.value = "";
  zoneIncorrectes.value = "";
  zoneCorrectes.value = "";

  for (var i = 1; i <= 10; i++) {
    var boutonsRadio = document.getElementsByName("q" + i);
    var reponseChoisie = "";

    for (var j = 0; j < boutonsRadio.length; j++) {
      if (boutonsRadio[j].checked) {
        reponseChoisie = boutonsRadio[j].value;
      }
    }

    if (reponseChoisie == "") {
      alert("Répondez à toutes les questions avant de valider.");
      return;
    }

    var bonneReponse = reponsesCorrectes[i - 1];
    texteCorrectes += i + ". " + bonneReponse + "\n";

    if (reponseChoisie == bonneReponse) {
      score++;
    } else {
      texteIncorrectes += i + ". " + reponseChoisie + "\n";
    }
  }

  var message = "Votre résultat : " + score + " / 10\n";
  if (score == 10) {
    message += "Excellent, toutes les réponses sont correctes !";
  } else if (score >= 8) {
    message += "Très bon résultat, continue comme ça !";
  } else if (score >= 5) {
    message += "Bon travail, une petite révision te fera progresser.";
  } else {
    message += "Continue à réviser les notions du Web, tu vas progresser.";
  }

  zoneResultat.value = message;
  zoneIncorrectes.value = texteIncorrectes;
  zoneCorrectes.value = texteCorrectes;
  panneauResultat.hidden = false;
}

formulaireQuiz.onreset = function () {
  panneauResultat.hidden = true;
};
