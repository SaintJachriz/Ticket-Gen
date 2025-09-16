"use strict";

const btn = document.getElementById('btn');
const bigCon = document.getElementById('big-con');

btn.addEventListener('click', function(e) {
    e.preventDefault()
    debugger;

    console.log('clicked')
    const user = document.getElementById('user').value;
    const email = document.getElementById('email').value;
    const github = document.getElementById('github').value;
    const errorMsg = document.getElementsByClassName('error-msg');

    if(user === ""){
        errorMsg.textContent = 'Name is needed';
        errorMsg.style.display = 'block'
    }

    if(email === ""){
        errorMsg.textContent = 'Email required';
    }

    if(github === ""){
        errorMsg.textContent = 'User name needed'
    }

    const userName = document.getElementById('user-color');
    const emailName = document.getElementById('email-color');
    const name = document.getElementById('name');
    const gitUserName = document.getElementById('username')
    const ticketId = document.getElementById('ticket-id');
    function getRandom8Digit() {
      return Math.floor(10000000 + Math.random() * 90000000);
    }

    ticketId.textContent = `#${getRandom8Digit()}`;



    userName.textContent = user;
    emailName.textContent = email;
    name.textContent = user;
    gitUserName.textContent = github;

    bigCon.style.display = 'none'

    const footer = document.querySelector('footer');
    footer.style.display = 'block';
})

const inputFile = document.getElementById('inputFile');
const profilePic = document.getElementById('profilePic');

inputFile.onchange = function () {
    profilePic.src = URL.createObjectURL(inputFile.files[0]);
}


// console.log(getRandom8Digit()); // e.g. 48291357
