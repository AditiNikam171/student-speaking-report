fetch('data.json')
  .then(res => res.json())
  .then(data => {
    const overall = data.overall;
    const skills = data.skills;

    document.getElementById("overallScore").innerText = overall;
    document.getElementById("overallFeedback").innerText = getFeedback(overall);

    setBar("pronunciation", skills.pronunciation);
    setBar("fluency", skills.fluency);
    setBar("vocabulary", skills.vocabulary);
    setBar("grammar", skills.grammar);

    const feedbackList = document.getElementById("skillFeedback");
    for (let skill in skills) {
      const li = document.createElement("li");
      li.innerText = `${capitalize(skill)}: ${getFeedback(skills[skill])}`;
      feedbackList.appendChild(li);
    }

    createChart(skills);
  });

function setBar(id, score) {
  document.getElementById(id).style.width = (score / 9 * 100) + "%";
}

function getFeedback(score) {
  if (score >= 8) return "Excellent performance with strong control.";
  if (score >= 6) return "Good performance with minor inaccuracies.";
  return "Needs improvement.";
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function createChart(skills) {
  const ctx = document.getElementById('scoreChart');

  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Pronunciation', 'Fluency', 'Vocabulary', 'Grammar'],
      datasets: [{
        label: 'Score (out of 9)',
        data: [
          skills.pronunciation,
          skills.fluency,
          skills.vocabulary,
          skills.grammar
        ],
        backgroundColor: 'rgba(102, 126, 234, 0.2)',
        borderColor: '#667eea'
      }]
    },
    options: {
      scales: {
        r: {
          min: 0,
          max: 9
        }
      }
    }
  });
}
