
function onInstructionsToggle(detailsElement) {

  if (detailsElement.open) {
    console.log("Instructions panel opened.");
  } else {
    console.log("Instructions panel closed.");
  }
}


function calcHeatIndex() {

  var status = "";
  var description = "";
  var cssClass = "";

  var tempRaw = document.getElementById("tempInput").value;
  var humRaw  = document.getElementById("humInput").value;

  if (tempRaw === "" || humRaw === "") {

    window.alert("Please enter both temperature and humidity values.");
    return; // 
  }


  var temperature = parseFloat(tempRaw); // 
  var humidity    = parseFloat(humRaw);  // 


  if (isNaN(temperature) || isNaN(humidity)) {
    window.alert("Please enter valid numeric values only.");
    return;
  }


  if (humidity < 0 || humidity > 100) {
    window.alert("Humidity must be between 0% and 100%.");
    return;
  }

  var heatIndex = temperature + (0.33 * humidity) - 4;


  heatIndex = Math.round(heatIndex * 10) / 10;



  if (heatIndex <= 27) {

    status      = "Comfortable / Cool";
    description = "Conditions are pleasant. No heat-related health concerns expected.";
    cssClass    = "status-comfortable";

  } else if (heatIndex <= 32) {

    status      = "Warm";
    description = "Mild discomfort may be felt during prolonged outdoor activity. Stay hydrated.";
    cssClass    = "status-warm";

  } else if (heatIndex <= 37) {

    status      = "Hot";
    description = "Fatigue is possible with prolonged exposure. Drink water frequently and rest in shade.";
    cssClass    = "status-hot";

  } else if (heatIndex <= 41) {

    status      = "Very Hot / Caution";
    description = "Heat cramps and heat exhaustion are possible. Limit outdoor activities and seek cool areas.";
    cssClass    = "status-very-hot";

  } else {

    status      = "Extreme Heat / Danger";
    description = "Heat stroke is highly likely. Avoid all outdoor activity. Seek cool shelter immediately and stay hydrated.";
    cssClass    = "status-extreme";
  }


  document.getElementById("hiValue").innerHTML = "Heat Index: " + heatIndex + " &deg;C";


  document.getElementById("hiStatus").innerHTML = status;


  document.getElementById("hiDesc").innerHTML = description;


  var resultBox = document.getElementById("resultBox");

  resultBox.className = "result-box " + cssClass;

  resultBox.style.display = "block";

  console.log("Temperature entered: " + temperature + " °C");
  console.log("Humidity entered: " + humidity + "%");
  console.log("Calculated Heat Index: " + heatIndex + " °C");
  console.log("Status: " + status);

} 