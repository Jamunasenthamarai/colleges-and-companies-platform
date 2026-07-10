// Dashboard Data
const dashboard = {
    atsScore: 91,
    ranking: 12,
    totalResumes: 435,
    approved: 382
};

// Animate Numbers
function animateValue(id, start, end, duration, suffix = "") {
    const element = document.getElementById(id);

    let startTime = null;

    function animation(currentTime) {
        if (!startTime) startTime = currentTime;

        const progress = Math.min((currentTime - startTime) / duration, 1);

        const value = Math.floor(progress * (end - start) + start);

        element.innerHTML = value + suffix;

        if (progress < 1) {
            requestAnimationFrame(animation);
        }
    }

    requestAnimationFrame(animation);
}

// Load Dashboard
window.onload = function () {

    animateValue("atsScore", 0, dashboard.atsScore, 1500, "%");

    animateValue("ranking", 0, dashboard.ranking, 1500);

    animateValue("totalResumes", 0, dashboard.totalResumes, 1800);

    animateValue("approved", 0, dashboard.approved, 1800);

};

// View Report Button
function viewReport() {

    const message =
`Resume Analytics Report

ATS Score : ${dashboard.atsScore}%

Resume Ranking : #${dashboard.ranking}

Total Resumes : ${dashboard.totalResumes}

Approved Resumes : ${dashboard.approved}

Top Skills
✔ Java
✔ HTML
✔ CSS
✔ JavaScript
✔ React`;

    alert(message);
}

// Download Report Button
function downloadReport() {

    const report =
`=============================
Resume Analytics Report
=============================

ATS Score          : ${dashboard.atsScore}%

Resume Ranking     : #${dashboard.ranking}

Total Resumes      : ${dashboard.totalResumes}

Approved Resumes   : ${dashboard.approved}

Department Report
-----------------------------
Computer Science                         120
Mechanical Engineering                    95
Electrical Engineering                    85
Industrial Engineering                    70
Electronics & Communication Engineering   65

Skill Report
-----------------------------
Java          ★★★★★
HTML          ★★★★★
CSS           ★★★★☆
JavaScript    ★★★☆☆
React         ★★★☆☆

Generated Successfully.
`;

    const blob = new Blob([report], { type: "text/plain" });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "Resume_Analytics_Report.txt";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(link.href);
}