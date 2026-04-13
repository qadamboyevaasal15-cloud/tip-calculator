let bill = 100000, tipPercent = 15, people = 2;
function setTip(p) { tipPercent = p; document.querySelectorAll('.tip-btn').forEach(b => b.classList.remove('active')); event.target.classList.add('active'); calculate(); }
function changePeople(n) { people = Math.max(1, people + n); document.getElementById('people').textContent = people; calculate(); }
function calculate() {
    bill = parseInt(document.getElementById('bill').value) || 0;
    const customTip = parseInt(document.getElementById('customTip').value) || 0;
    const percent = customTip || tipPercent;
    const tip = Math.round(bill * percent / 100);
    const total = bill + tip;
    const perPerson = Math.round(total / people);
    document.getElementById('tipAmount').textContent = tip.toLocaleString();
    document.getElementById('totalAmount').textContent = total.toLocaleString();
    document.getElementById('perPerson').textContent = perPerson.toLocaleString();
}
calculate();