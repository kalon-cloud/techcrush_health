const $ = (id) => document.getElementById(id);

$('calc').addEventListener('click', () => {
  const kg = Number($('weight').value);
  const m = Number($('height').value) / 100;
  if (!(kg > 0 && m > 0)) {
    $('result').textContent = 'Enter a weight and height above zero.';
    return;
  }
  const bmi = kg / (m * m);
  const label = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy range' : bmi < 30 ? 'Overweight' : 'Obesity range';
  $('result').textContent = `Your BMI is ${bmi.toFixed(1)} (${label}).`;
});

let glasses = 0;
function setGlasses(n) {
  glasses = n;
  $('glasses').textContent = n;
  $('bar').value = n;
}
$('add').addEventListener('click', () => setGlasses(glasses + 1));
$('reset').addEventListener('click', () => setGlasses(0));
