
let saldo = parseFloat(prompt("Para começar, qual o seu saldo inicial?")) || 0;

const balanceDisplay = document.getElementById('balance-display');
const historyList = document.getElementById('history-list');
const amountInput = document.getElementById('amount-input');


updateDisplay();

function updateDisplay() {
    balanceDisplay.innerText = `R$ ${saldo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
}

function addHistory(type, value) {
    const li = document.createElement('li');
    const color = type === 'Depósito' ? '#2ecc71' : '#e74c3c';
    const signal = type === 'Depósito' ? '+' : '-';
    
    li.innerHTML = `<span>${type}:</span> <span style="color: ${color}">${signal} R$ ${value.toFixed(2)}</span>`;
    historyList.prepend(li);
}

function depositar() {
    const valor = parseFloat(amountInput.value);
    if (valor > 0) {
        saldo += valor;
        addHistory('Depósito', valor);
        updateDisplay();
        amountInput.value = '';
    } else {
        alert("Digite um valor válido para depósito.");
    }
}

function pagarPix() {
    const valor = parseFloat(amountInput.value);
    if (valor > 0 && valor <= saldo) {
        saldo -= valor;
        addHistory('Saque', valor);
        updateDisplay();
        amountInput.value = '';
    } else {
        alert("Saldo insuficiente ou valor inválido.");
    }
}