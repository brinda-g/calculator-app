document.getElementById('equals').addEventListener('click', () => {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    const op = document.getElementById('op').value;
    let result = 0;
    switch(op) {
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/': result = b === 0 ? '∞' : a / b; break;
    }
    document.getElementById('result').textContent = result;
  });

// ------------------------------
// Dark Mode toggle logic
// ------------------------------
const toggle = document.getElementById('toggle-theme');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});