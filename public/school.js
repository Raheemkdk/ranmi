const schoolInfo = document.querySelector('#schoolInfo')
const schoolId = schoolInfo.dataset.id
const saveButton = document.querySelector('#saveSchool');
const gradeSubject = document.getElementById('grdSubject');
const subjectUnits = document.getElementById('subjectUnits');
console.log(schoolId)
// request to back end
// Would need to declare some variables outside of the fecth to get what I want
// might need to make the fecth an async
fetch(`/api/schools/${schoolId}`)
    .then(res => res.json())
    .then(data => {
        // wayyy better to have a variable name for your data

        const school = data.data;
        console.log(school)

        saveButton.disabled = false;

        saveButton.addEventListener('click', () => {
            console.log(schoolId);
            console.log(school.name);
            console.log(school.enrollment.total);
            console.log(school.address);

            fetch('/saveSchool', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    'schoolId': schoolId,
                    'schoolName': school.name,
                    'schoolEnrollment': school.enrollment.total,
                    'schoolAddress': school.address
                })
            })
                .then(res => {
                    // if (!res.ok) {
                    //     throw new Error('Unable to save school');
                    // }

                    return res.json();
                })
                .then(data => {
                    console.log(data);
                    // dont need to compare boolean to true
                    if (data.isSaved) {
                        saveButton.innerText = 'Unsave'
                    }
                    else {
                        saveButton.innerText = 'Save'
                    }
                })
                .catch(error => console.error(error));

        })

        document.getElementById('schoolName').innerText = school.name;
        document.getElementById('schoolNameCrumb').innerText = school.name;
        document.getElementById('schoolAddress').innerText =
            `${school.address.street}, ${school.address.city}, ${school.address.state} ${school.address.zip}`;
        document.getElementById('schoolGrades').innerText =
            `Grades ${school.grades.low} - ${school.grades.high}`;

        document.getElementById('schoolPhone').innerText = school.phone;


        // Created an array for grades so I can fill in the gap from 'KG - 04' and use array methods
        const allGrades =
            [
                "PK", "KG", "01", "02", "03",
                "04", "05", "06", "07", "08",
                "09", "10", "11", "12"
            ];
        // needed to put this in a var to use it
        const avalGrades = allGrades.slice(allGrades.indexOf(school.grades.low), allGrades.indexOf(school.grades.high) + 1)

        const grades = document.getElementById('gradeBtn')
        avalGrades.forEach(year => {
            const grdBtn = document.createElement('button')
            grdBtn.classList.add('gradeBtn');
            grdBtn.innerText = year;

            grdBtn.addEventListener('click', () => {
                grades.querySelector('.is-active')?.classList.remove('is-active');
                grdBtn.classList.add('is-active');

                // used an itenary operator to replace get rid of the 0 infront of grae to match what I am getting from my other Api
                const grade = year === "KG" ? "K" : year.replace(/^0/, "");
                console.log(grade);

                fetch(`/curriculum/${grade}`)
                    .then(res => res.json())
                    .then(data => {
                        console.log(data);

                        gradeSubject.innerHTML = '';

                        data.forEach(item => {
                            const btn = document.createElement('button');
                            
                            btn.classList.add('gradeBtn');
                            btn.innerText = item.subject;

                            btn.addEventListener('click', () => {
                                console.log(item.units);
                                gradeSubject.querySelector('.is-active')?.classList.remove('is-active');
                                btn.classList.add('is-active');
                                

                                    subjectUnits.replaceChildren();

                                    item.units.forEach(unit => {
                                        const unitCard = document.createElement('div');
                                        unitCard.classList.add('unitCard');

                                        const title = document.createElement('h3');
                                        title.innerText = unit.title;

                                        const period = document.createElement('h4');
                                        period.innerText = unit.period;

                                        const description = document.createElement('p');
                                        description.innerText = unit.description;

                                        const topicList = document.createElement('ul');

                                        unit.topics.forEach(topic => {
                                            const li = document.createElement('li');
                                            li.innerText = topic;

                                            topicList.appendChild(li);
                                        });

                                        unitCard.appendChild(title);
                                        unitCard.appendChild(period);
                                        unitCard.appendChild(description);
                                        unitCard.appendChild(topicList);

                                        subjectUnits.appendChild(unitCard);
                                    
                                    })
                            });

                            gradeSubject.appendChild(btn);
                        })


                    })
                    .catch(error => console.error(error));


            })
            grades.appendChild(grdBtn);
        })



    })
    .catch(error => console.error(error))