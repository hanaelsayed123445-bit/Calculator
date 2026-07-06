let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");
let equal = document.getElementById("equal");
let clear = document.getElementById("clear");
buttons.forEach(btn => {

    btn.onclick = function () {
        let value = btn.textContent;
        if (value === "=" || value === "C") return;
        display.value += value;
    }
    equal.onclick = function () {
        try{
            display.value = eval(display.value);
        } catch (error) {
            display.value = "Error";
        }
        
    }
    clear.onclick = function () {
        display.value = "";
    }
})






