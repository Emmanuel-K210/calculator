const textScreen = document.querySelector("#textScreen");

let nombre1 = ""
let nombre2 = "";
let resultat = "";
let flag = false
let Addition = false;
let Multiplication = false;
let Division = false;
let Soustraction = false;
let Comma = false;
let countClick = 0;

const bounce = document.querySelector("#bounce-toggle")
const slider = document.querySelector("#slide-box");

bounce.addEventListener("click", (evnt) => {
    countClick = countClick + 1;
    console.log(countClick)
    toggleTheme()
    setInterval(toggle() , 1000)

})

function toggle() {
    switch (countClick) {
        case 0: {
            document.documentElement.style.setProperty('--position-bounce', 'start');
            break;
        }
        case 1: {
            document.documentElement.style.setProperty('--position-bounce', 'center');
            break;
        }
        case 2: {
            document.documentElement.style.setProperty('--position-bounce', 'end');
            break;
        }
        default: {
            document.documentElement.style.setProperty('--position-bounce', 'start');
        }
    }

}

function toggleTheme() {
    if (countClick == 1) {
        document.body.classList.add("theme2")
    } else if (countClick == 2) {
        document.body.classList.add("theme3")
    } else if (countClick == 0) {
        if (document.body.classList.contains("theme3")) {
            document.body.classList.remove("theme3")
        }

        if (document.body.classList.contains("theme2")) {
            document.body.classList.remove("theme3")
        }
    } else {
        countClick = 0;
        resetTheme()
    }
}

function resetTheme() {
    document.body.classList.remove("theme3")
    document.body.classList.remove("theme2")
}

function handleClick(btn) {
    if (!flag) {
        nombre1 = addNombre(btn.textContent)
        textScreen.textContent = nombre1
        console.log(nombre1)
    } else {
        nombre2 = addNombre(btn.textContent)
        textScreen.textContent = nombre2
        console.log(nombre2)
    }
}

function addNombre(nombre) {
    if ((nombre1.includes(".") || nombre2.includes(".")) && nombre === ".") {
        if (flag) {
            return nombre2;
        }
        return nombre1;
    } else {
        if (!flag) {
            return nombre1 + nombre;
        } else {
            return nombre2 + nombre;
        }
    }

}


function delClick() {
    if (!flag) {
        nombre1 = nombre1.substring(0, nombre1.length - 1);
        textScreen.textContent = nombre1
    } else {
        nombre2 = nombre2.substring(0, nombre2.length - 1);
        textScreen.textContent = nombre2
    }

    if (Multiplication || Addition || Soustraction || Division) {
        textScreen = ""
    }
}

function operation(btn) {
    flag = true;
    switch (btn.textContent) {
        case "-": {
            Soustraction = true;
            break;
        }
        case "+": {
            Addition = true;
            console.log("Addition");
            break;
        }
        case "/": {
            Division = true;
            console.log("Division");
            break;
        }
        default: {
            Multiplication = true;
            console.log("Multiplication");
        }
    }
}

function reset() {
    nombre1 = ""
    nombre2 = "";
    resultat = "";
    flag = false
    Addition = false;
    Multiplication = false;
    Division = false;
    Soustraction = false;
    textScreen.textContent = ""
}

function result() {
    if (Multiplication) {
        let resultToScreen = parseNombreToFloat(nombre1) * parseNombreToFloat(nombre2)
        textScreen.textContent = resultToScreen.toString();
        flag = false;
        Multiplication = false;
        nombre1 = "";
        nombre2 = "";
    } else if (Addition) {
        let resultToScreen = parseNombreToFloat(nombre1) + parseNombreToFloat(nombre2)
        textScreen.textContent = resultToScreen.toString();
    } else if (Soustraction) {
        let resultToScreen = parseNombreToFloat(nombre1) - parseNombreToFloat(nombre2)
        textScreen.textContent = resultToScreen.toString();
    }

    else if (Division) {
        let resultToScreen = calculeDivision(parseNombreToFloat(nombre1), parseNombreToFloat(nombre2));
        textScreen.textContent = resultToScreen.toString();
    }
    miniReset()
}

function miniReset() {
    nombre1 = ""
    nombre2 = "";
    flag = false
    Addition = false;
    Multiplication = false;
    Division = false;
    Soustraction = false;
}

function calculeDivision(a, b) {
    try {
        return a / b;
    } catch (e) {
        alert("Vous ne pouvez pas divisez un nombre pas zero")
    }
}

function parseNombreToFloat(nombre) {
    return parseFloat(nombre);
}
