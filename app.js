const images = ['1.jpeg', '2.jpeg', '3.jpeg', '4.jpeg'];
const targetImage = document.querySelector('.profile-image img');
let i = 1;

targetImage.addEventListener('click', () => {

    targetImage.style.opacity = '0';

    setTimeout(() => {

        if (i === images.length) {
            i = 0;
        }

        targetImage.src = 'images/' + images[i];
        i++;

        targetImage.style.opacity = '1';

    }, 200);

});


// CV andmed JSON-failist

const fNameSpan = document.querySelector('#fName');
const lNameSpan = document.querySelector('#lName');
const ageSpan = document.querySelector('#age');
const emailSpans = document.querySelectorAll('.email');
const skillsList = document.querySelector('#skills');
const languagesList = document.querySelector('#languages');

window.onload = () => {

    fetch('person.json')
    .then(response => response.json())
    .then(data => {

        console.log(data);

        fNameSpan.textContent = data.fName;
        lNameSpan.textContent = data.lName;
        ageSpan.textContent = data.age;

        for (let i = 0; i < emailSpans.length; i++) {
            emailSpans[i].textContent = data.email;
        }

        for (let i = 0; i < data.skills.length; i++) {
            let li = document.createElement('li');
            li.innerHTML = data.skills[i];
            skillsList.appendChild(li);
        }

        for (let i = 0; i < data.languages.length; i++) {
            let li = document.createElement('li');
            li.innerHTML = data.languages[i];
            languagesList.appendChild(li);
        }
    })

}
