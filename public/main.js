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
    // console.log(data.data.data[0].ncesId)
    visInformation.innerText = data.data.data[0].ncesId
    schInformation.innerText = `Total School in District: ${data.schoolData.length}`

 let sectionSee = document.getElementById('pepSee')
    data.schoolData.forEach(school=>{
        let schoolCard = document.createElement('a');
        // route to my other ejs for the specific school people click on
        schoolCard.setAttribute("href", `/school/${school.ncesId}`)
          let schoolnames = document.createElement('dt')
          schoolnames.innerText = school.name
          let schooladdy = document.createElement('dd')
          schooladdy.innerText = `${school.address.street},${school.address.city},${school.address.state},${school.address.zip}`
          // schInformation.innerText += school.name
          // document.getElementById('pepSee').appendChild(schoolnames,schooladdy)
        //   const googly = document.createDocumentFragment();
        //   googly.appendChild(schoolnames);
        //   googly.appendChild(schooladdy);
        // schoolCard.appendChild(googly)
          schoolCard.appendChild(schoolnames);
          schoolCard.appendChild(schooladdy);
        sectionSee.appendChild(schoolCard)
    }
    )


  })
}
// const thumbUp = document.getElementsByClassName("fa-thumbs-up");
// const unpaid = document.getElementsByClassName("unpaidBtn");
// const thumbDown = document.getElementsByClassName("fa-thumbs-down");
// const trash = document.getElementsByClassName("fa-trash-o");


// Array.from(unpaid).forEach(function (element) {
//   element.addEventListener('click', function () {

//     // element.innerText = element.innerText === 'Paid' ? 'Unpaid' : 'Paid'
//     // // need a : after the green
//     // element.style.background = element.innerText === 'Paid' ? 'green' : ''
//     const id = element.dataset.id
//     // const unpaidStat = element.innerText === 'Unpaid' ? true : false;
//     // console.log(unpaidStat)
//     // const msg = this.parentNode.parentNode.childNodes[3].innerText
//     // const thumbUp = parseFloat(this.parentNode.parentNode.childNodes[5].innerText)
//     fetch('messages', {
//       method: 'put',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         // 'unpaid': unpaidStat,
//         'id': id
//       })
//     })
//       .then(response => {
//         if (response.ok) return response.json()
//       })
//       .then(data => {
//         console.log(data)
//         window.location.reload(true)
//       })
//   });
// });

// // Array.from(thumbUp).forEach(function(element) {
// //       element.addEventListener('click', function(){
// //         const name = this.parentNode.parentNode.childNodes[1].innerText
// //         const msg = this.parentNode.parentNode.childNodes[3].innerText
// //         const thumbUp = parseFloat(this.parentNode.parentNode.childNodes[5].innerText)
// //         fetch('messages', {
// //           method: 'put',
// //           headers: {'Content-Type': 'application/json'},
// //           body: JSON.stringify({
// //             'name': name,
// //             'msg': msg,
// //             'thumbUp':thumbUp
// //           })
// //         })
// //         .then(response => {
// //           if (response.ok) return response.json()
// //         })
// //         .then(data => {
// //           console.log(data)
// //           window.location.reload(true)
// //         })
// //       });
// // });

// Array.from(thumbDown).forEach(function (element) {
//   element.addEventListener('click', function () {
//     const name = this.parentNode.parentNode.childNodes[1].innerText
//     const msg = this.parentNode.parentNode.childNodes[3].innerText
//     const thumbDown = parseFloat(this.parentNode.parentNode.childNodes[5].innerText)
//     fetch('direction', {
//       method: 'put',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         'name': name,
//         'msg': msg,
//         'thumbUp': thumbDown
//       })
//     })
//       .then(response => {
//         if (response.ok) return response.json()
//       })
//       .then(data => {
//         console.log(data)
//         window.location.reload(true)
//       })
//   });
// });

// Array.from(trash).forEach(function (element) {
//   element.addEventListener('click', function () {
//     console.log('Seth was here')
//     const name = this.parentNode.parentNode.childNodes[1].innerText
//     const msg = this.parentNode.parentNode.childNodes[3].innerText
//     fetch('messages', {
//       method: 'delete',
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify({
//         'name': name,
//         'msg': msg
//       })
//     }).then(function (response) {
//       window.location.reload()
//     })
//   });
// });
