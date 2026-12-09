const schoolInfo = document.querySelector('#schoolInfo')
const schoolId = schoolInfo.dataset.id
const saveButton = document.querySelector('#saveSchool');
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

            fetch('api/districts', {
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
                    if(data.isSaved){
                        saveButton.innerText = 'Unsaved'
                    }
                    else{
                         saveButton.innerText = 'Saved'
                    }
                })
                .catch(error => console.error(error));

        })

        document.getElementById('schoolName').innerText = school.name;
        document.querySelector('#schoolDistrict').innerText = school.district.name;
        document.getElementById('schoolAddress').innerText = `${school.address.street}, ${school.address.city}, ${school.address.state} ${school.address.zip}`;
        document.getElementById('schoolGrades').innerText = `${school.grades.low} - 
    ${school.grades.high}`;

        document.getElementById('schoolPhone').innerText = school.phone;
        document.getElementById('schoolWebsite').innerText = school.website;
        document.getElementById('schoolEnrollment').innerText = school.enrollment.total;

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
            grdBtn.innerText = year;

            grdBtn.addEventListener('click', () => {
                console.log(year);
            })
            grades.appendChild(grdBtn);

        })

    })


    .catch(error => console.error(error))