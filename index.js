var input = document.getElementById('number')
input.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault()
            check()
        }
    }
)

var computer = Math.round(Math.random() * 1024)
while (true) {
    if (computer >= 1 && computer <= 1024) {
        break
    }
    computer = Math.round(Math.random() * 1024)
}

var test = 0

console.log(computer)

var counter = 11
document.getElementById("state").innerHTML = `You have ${counter - 1} times for guess.`

function check() {
    if (input.value != "") {
        counter--
        if (input.value == computer) {
            var time_ = massage()
            alert(`Exellent. you have complete the game in ${counter - 1} ${time_}. Let's have new game.`)
            location.reload()
            test = 1
        }
        else if (input.value < computer) {
            var time_ = massage()
            document.getElementById("state").innerHTML = `Low. You have to enter a higher number. You have ${counter - 1} ${time_} for guess.`
        }
        else if (input.value > computer) {
            var time_ = massage()
            document.getElementById("state").innerHTML = `High. You have to enter a lower number. You have ${counter - 1} ${time_} for guess.`
        }
    }
    if (counter - 1 == 0 && test == 0) {
        document.getElementById("state").innerHTML = "You lose!"
        alert("Sorry! You can't complete the game!")
        location.reload()
    }
}

function massage() {
    if ((counter - 1) > 1) {
        return "times"
    }
    else {
        return "time"
    }
}