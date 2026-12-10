let visInformation = document.querySelector('#output');
let schInformation = document.querySelector('#schOutput');

let url = 'https://api.districtapi.dev'

document.querySelector('#searchDistrict').addEventListener('click', school);

function school(e) {
  e.preventDefault()
  const userInput = document.querySelector('input').value;
// Fetch returns a promise and is the way you send things to the server
  fetch('api/districts', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        'districtName': userInput
      })
    })
  // console.log(userInput)
  .then(res =>res.json())
  .then(data => {
    console.log(data)
    console.log(data.schoolData)
    console.log(data.schIdData)
    console.log(data.data.data.address);
console.log(Array.isArray(data.data.data));
    // console.log(data.data.data)
    visInformation.innerHTML = '';

data.data.data.forEach(district => {

    const districtButton = document.createElement('button');

    districtButton.classList.add('districtCard');
    districtButton.type = 'button';

    const schoolImg = document.createElement('img');
    schoolImg.src = 'img/littleSchool.jpg';
    schoolImg.alt = '';

    const districtName = document.createElement('h3');
    districtName.innerText = district.name;

    const city = district.address?.city || district.county || '';
    const state = district.address?.state || district.state || '';
    const place = [city, state].filter(Boolean).join(', ');

    const enrollment = district.enrollmentTotal != null
        ? Number(district.enrollmentTotal).toLocaleString('en-US')
        : (district.enrollment?.total != null
            ? Number(district.enrollment.total).toLocaleString('en-US')
            : null);

    const schoolCount = district.schoolsCount ?? district.schoolCount ?? district.numberOfSchools;

    const districtMeta = document.createElement('p');

    function setDetails(count) {
        districtMeta.innerText = [
            place,
            count != null ? `${count} Schools` : null,
            enrollment != null ? `${enrollment} Students` : null
        ].filter(Boolean).join('  •  ');
    }

    setDetails(schoolCount);

    console.log(district.address)

    const textWrap = document.createElement('div');
    textWrap.appendChild(districtName);
    textWrap.appendChild(districtMeta);

    districtButton.appendChild(schoolImg);
    districtButton.appendChild(textWrap);

    if (schoolCount == null && district.ncesId) {
        fetch(`/districts/${district.ncesId}/schools`)
            .then(res => res.json())
            .then(schoolData => {
                const schools = Array.isArray(schoolData?.data)
                    ? schoolData.data
                    : Array.isArray(schoolData)
                        ? schoolData
                        : [];
                setDetails(schools.length);
            })
            .catch(error => console.error(error));
    }

    districtButton.addEventListener('click', () => {

    const districtId = district.ncesId;

    getDistrictInfo(districtId);

});

    visInformation.appendChild(districtButton);
});



  })
}

function getDistrictInfo(districtId) {

    Promise.all([
        fetch(`/districts/${districtId}/schools`).then(res => {
            if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
            return res.json();
        }),
        fetch('/api/savedSchoolIds')
            .then(res => res.ok ? res.json() : { ids: [] })
            .catch(() => ({ ids: [] }))
    ])
        .then(([data, saved]) => {

            const schools = data.data;
            const savedIds = new Set(saved.ids || []);

            console.log(schools);

            schInformation.innerText =
                `Total Schools in District: ${schools.length}`;

            visInformation.innerHTML = '';

            const bookmarkSvg =
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M128 128C128 92.7 156.7 64 192 64L448 64C483.3 64 512 92.7 512 128L512 545.1C512 570.7 483.5 585.9 462.2 571.7L320 476.8L177.8 571.7C156.5 585.9 128 570.6 128 545.1L128 128zM192 112C183.2 112 176 119.2 176 128L176 515.2L293.4 437C309.5 426.3 330.5 426.3 346.6 437L464 515.2L464 128C464 119.2 456.8 112 448 112L192 112z"/></svg>';

            schools.forEach(school => {

                const schoolCard = document.createElement('div');
                schoolCard.classList.add('districtCard');

                const schoolLink = document.createElement('a');
                schoolLink.href = `/school/${school.ncesId}`;

                const schoolName = document.createElement('h3');
                schoolName.innerText = school.name;

                const schoolAddy = document.createElement('p');
                schoolAddy.innerText = school.address
                    ? `${school.address.street}, ${school.address.city}, ${school.address.state} ${school.address.zip}`
                    : 'Address unavailable';

                schoolLink.appendChild(schoolName);
                schoolLink.appendChild(schoolAddy);

                const saveBtn = document.createElement('button');
                saveBtn.type = 'button';
                saveBtn.classList.add('saveBtn');
                saveBtn.setAttribute('aria-label', 'Save school');
                saveBtn.innerHTML = bookmarkSvg;

                if (savedIds.has(school.ncesId)) {
                    saveBtn.classList.add('is-saved');
                }

                saveBtn.addEventListener('click', (event) => {
                    event.preventDefault();
                    event.stopPropagation();

                    fetch('/saveSchool', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            schoolId: school.ncesId,
                            schoolName: school.name,
                            schoolEnrollment: school.enrollment?.total,
                            schoolTotEnroll: school.enrollment?.total,
                            street: school.address?.street,
                            city: school.address?.city,
                            state: school.address?.state,
                            zip: school.address?.zip,
                            schoolAddress: school.address
                        })
                    })
                        .then(res => res.json())
                        .then(result => {
                            saveBtn.classList.toggle('is-saved', result.isSaved);
                        })
                        .catch(error => console.error(error));
                });

                schoolCard.appendChild(schoolLink);
                schoolCard.appendChild(saveBtn);
                visInformation.appendChild(schoolCard);

            });

        })
        .catch(error => console.error(error));
}
