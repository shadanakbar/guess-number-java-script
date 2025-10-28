let firstUI = document.querySelector(".firstUI")
let secondUI = document.querySelector(".secondUI")
let thirdUI = document.querySelector(".thirdUI")
let fourUI = document.querySelector(".fourUI")
let firstinput = document.querySelector(".firstinput")
let secondinput = document.querySelector(".secondinput")
let thirdinput = document.querySelector(".thirdinput")
let fourinput = document.querySelector(".fourinput")
let firsterror = document.querySelector(".firsterror")
let seconderror = document.querySelector(".seconderror")
let thirderror = document.querySelector(".thirderror")
let fourerror = document.querySelector(".fourerror")
let firstbtn = document.querySelector(".firstbtn")
let secondbtn = document.querySelector(".secondbtn")
let thirdbtn = document.querySelector(".thirdbtn")
let fourbtn = document.querySelector(".fourbtn")
let secondname = document.querySelector(".secondname")
let fourname = document.querySelector(".fourname")
let Over = document.querySelector(".Over")
let victory = document.querySelector(".victory")
let Chance = document.querySelector(".Chance")
let error = document.querySelector(".error")
let chances = 5;

let errorstop = setInterval(() => {
    error.innerHTML = ""
}, 1000);

let stop = setTimeout(() => {
    clearInterval(errorstop)
}, 2000)


firstbtn.addEventListener("click", () => {

    let value = Number(firstinput.value)

    if (value == "") {
        firsterror.innerHTML = "Please Fill The Box"
        stop
    } else if (value) {
        firsterror.innerHTML = "Please Enter Your Name"
        stop
    } else {
        firstUI.style.display = "none"
        secondname.innerHTML = "Hay! " + firstinput.value
        secondUI.style.display = "block"
    }
});


secondbtn.addEventListener("click", () => {

    let value = Number(secondinput.value)

    if (!value) {
        seconderror.innerHTML = "Please Enter Your Number"
        stop
    } else if (value == "") {
        seconderror.innerHTML = "Please Enter A Number"
        stop
    } else if (value > 10 || value < 1) {
        seconderror.innerHTML = "Please Enter A Number Between 1 to 10"
        stop
    } else {
        secondUI.style.display = "none"
        thirdUI.style.display = "block"
    }
});


thirdbtn.addEventListener("click", () => {

    let value = Number(thirdinput.value)

    if (value == "") {
        thirderror.innerHTML = "Please Fill The Box"
        stop
    } else if (value) {
        thirderror.innerHTML = "Please Enter Your Name"
        stop
    } else {
        thirdUI.style.display = "none"
        fourname.innerHTML = "Hay! " + thirdinput.value
        fourUI.style.display = "block"
    }
});


fourbtn.addEventListener("click", () => {

    let value = Number(fourinput.value)

    if (!value) {
        fourerror.innerHTML = "Please Enter Your Number"
        stop
    } else if (value == "") {
        fourerror.innerHTML = "Please Enter A Number"
        stop
    } else if (value > 10 || value < 1) {
        fourerror.innerHTML = "Please Enter A Number Between 1 to 10"
        stop
    } else {
        if (secondinput.value !== fourinput.value) {
            chances--
            Chance.innerHTML = "Your Chances: " + chances
            if (chances <= 0) {
                fourname.innerHTML = "Oh! " + thirdinput.value + " Youre Lose"
                Over.style.display = "block"
                Chance.innerHTML = ""
                fourinput.style.display = "none"
                fourbtn.style.display = "none"
            }
        } else {
            fourname.innerHTML = "Hay! " + thirdinput.value + " You win"
            victory.style.display = "block"
            Chance.innerHTML = ""
            fourinput.style.display = "none"
            fourbtn.style.display = "none"
        }
    }
    fourinput.value = ""
});