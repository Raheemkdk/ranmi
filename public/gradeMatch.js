const form = document.querySelector("#gradeMatchForm");
let grdResult = document.querySelector("#gradeResult");

form.addEventListener("submit", (event) => {
    // Prevent it from reloading page after submitting form
    event.preventDefault();

    const country = document.querySelector("#country").value;
    const previousGrade = document.querySelector("#preGrade").value;
    const age = Number(document.querySelector("#age").value);

    console.log(country, previousGrade, age);

    fetch("/gradeMatch", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        country: country,
        preGrade: previousGrade,
        age: age
    })

    
    
}) 
.then(response => response.json())
    .then(data => {
        const gradeText = String(data.usGrade || '');
        const gradeNum = parseInt(gradeText.replace(/[^\d]/g, ''), 10);
        let schoolLevel = '—';
        if (/kinder|pre-?k|pk/i.test(gradeText)) schoolLevel = 'Elementary';
        else if (gradeNum >= 9 && gradeNum <= 12) schoolLevel = 'High School';
        else if (gradeNum >= 6 && gradeNum <= 8) schoolLevel = 'Middle School';
        else if (gradeNum >= 1 && gradeNum <= 5) schoolLevel = 'Elementary';

        grdResult.replaceChildren();

        const row = document.createElement('div');
        row.id = 'gradeMatchCards';

        const left = document.createElement('div');
        const leftLabel = document.createElement('p');
        leftLabel.textContent = `Your Grade (${country})`;
        const leftValue = document.createElement('p');
        leftValue.textContent = previousGrade;
        left.append(leftLabel, leftValue);

        const arrow = document.createElement('span');
        arrow.textContent = '→';

        const right = document.createElement('div');
        const rightLabel = document.createElement('p');
        rightLabel.textContent = 'U.S. Equivalent Grade';
        const rightValue = document.createElement('p');
        rightValue.textContent = data.usGrade || '—';
        right.append(rightLabel, rightValue);

        row.append(left, arrow, right);

        const meta = document.createElement('div');
        meta.id = 'gradeMatchMeta';

        const level = document.createElement('p');
        const levelLabel = document.createElement('span');
        levelLabel.textContent = 'School Level';
        const levelValue = document.createElement('strong');
        levelValue.textContent = schoolLevel;
        level.append(levelLabel, levelValue);

        const ageInfo = document.createElement('p');
        const ageLabel = document.createElement('span');
        ageLabel.textContent = 'Typical Age Range';
        const ageValue = document.createElement('strong');
        ageValue.textContent = data.typicalAgeRange || '—';
        ageInfo.append(ageLabel, ageValue);

        meta.append(level, ageInfo);
        grdResult.append(row, meta);
        console.log(data);
    })
    .catch(error => console.error(error))
});