/*
Generate all conversions when the user clicks "Convert"
Round the numbers down to three decimal places
*/
const convertBtn = document.getElementById("convert-btn");
const lengthEl = document.getElementById("length");
const volumeEl = document.getElementById("volume");
const massEl = document.getElementById("mass");

convertBtn.addEventListener("click", function () {
  const valueEl = document.getElementById("value");
  let value = Number(valueEl.value);
  lengthEl.textContent = `${value} meters = ${convertFeet(
    value
  )} feet | ${value} feet = ${convertMeter(value)} meters`;
  volumeEl.textContent = `${value} liters = ${convertGallons(
    value
  )} gallons | ${value} gallons = ${convertLiters(value)} liters`;
  massEl.textContent = `${value} kilos = ${convertPounds(
    value
  )} pounds | ${value} pounds = ${convertKilos(value)} kilos`;
});

function convertFeet(value) {
  return (value * 3.281).toFixed(3);
}
function convertMeter(value) {
  return (value / 3.281).toFixed(3);
}
function convertLiters(value) {
  return (value * 3.785).toFixed(3);
}
function convertGallons(value) {
  return (value / 3.785).toFixed(3);
}
function convertPounds(value) {
  return (value * 2.205).toFixed(3);
}
function convertKilos(value) {
  return (value / 2.205).toFixed(3);
}
