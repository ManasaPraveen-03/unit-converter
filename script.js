function convertUnit() {
  const value = parseFloat(document.getElementById("value").value);
  const type = document.getElementById("conversionType").value;
  const result = document.getElementById("result");

  if (isNaN(value)) {
    result.textContent = "Please enter a valid number.";
    return;
  }

  let convertedValue = 0;
  let unit = "";

  switch (type) {
    case "kmToMiles":
      convertedValue = value * 0.621371;
      unit = "miles";
      break;
    case "milesToKm":
      convertedValue = value / 0.621371;
      unit = "km";
      break;
    case "kgToPounds":
      convertedValue = value * 2.20462;
      unit = "pounds";
      break;
    case "poundsToKg":
      convertedValue = value / 2.20462;
      unit = "kg";
      break;
    case "cToF":
      convertedValue = (value * 9/5) + 32;
      unit = "°F";
      break;
    case "fToC":
      convertedValue = (value - 32) * 5/9;
      unit = "°C";
      break;
  }

  result.textContent = `Converted Value: ${convertedValue.toFixed(2)} ${unit}`;
}