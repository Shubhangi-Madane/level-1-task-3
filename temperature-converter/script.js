function convertTemperature() {
    let temp = document.getElementById("tempValue").value;
    let unit = document.getElementById("tempUnit").value;
    let output = document.getElementById("output");

    // Input validation
    if (temp === "" || isNaN(temp)) {
        output.innerHTML = "Please enter a valid number";
        return;
    }

    temp = parseFloat(temp);
    let result = "";

    if (unit === "celsius") {
        let f = (temp * 9/5) + 32;
        let k = temp + 273.15;
        result = f.toFixed(2) + " °F , " + k.toFixed(2) + " K";
    }
    else if (unit === "fahrenheit") {
        let c = (temp - 32) * 5/9;
        let k = c + 273.15;
        result = c.toFixed(2) + " °C , " + k.toFixed(2) + " K";
    }
    else {
        let c = temp - 273.15;
        let f = (c * 9/5) + 32;
        result = c.toFixed(2) + " °C , " + f.toFixed(2) + " °F";
    }

    output.innerHTML = result;
}