const schoolInfo = document.querySelector('#schoolInfo')
const schoolId = schoolInfo.dataset.id

console.log(schoolId)
// request to back end
fetch(`/api/schools/${schoolId}`)
    .then(res => res.json())
    .then(data => {
        // wayyy better to have a variable name for your data
        
        const school = data.data;
console.log(school)
    document.getElementById('schoolName').innerText = school.name;
    document.querySelector('#schoolDistrict').innerText = school.district.name;
    document.getElementById('schoolAddress').innerText = `${school.address.street}, ${school.address.city}, ${school.address.state} ${school.address.zip}`;
    document.getElementById('schoolGrades').innerText = `${school.grades.low} - 
    ${school.grades.high}`;
    
    document.getElementById('schoolPhone').innerText = school.phone;
    document.getElementById('schoolWebsite').innerText = school.website;
    document.getElementById('schoolEnrollment').innerText = school.enrollment.total;
    })
    .catch(error => console.error(error))