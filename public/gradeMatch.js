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
    grdResult.innerText = `Your previous grade level ${previousGrade} is equivalent to ${data.usGrade} where the typical age range is ${data.typicalAgeRange}`
        console.log(data)})
    .catch(error => console.error(error))
});