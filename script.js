let stock = localStorage.getItem('savdo_stock') ? parseInt(localStorage.getItem('savdo_stock')) : 0;
let history = JSON.parse(localStorage.getItem('savdo_history')) || [];

function updateApp() {
    document.getElementById('stockCount').innerText = stock;
    localStorage.setItem('savdo_stock', stock);
    localStorage.setItem('savdo_history', JSON.stringify(history));

    const list = document.getElementById('historyList');
    list.innerHTML = '';
    history.slice().reverse().slice(0, 10).forEach(item => {
        let li = document.createElement('li');
        li.innerText = item;
        list.appendChild(li);
    });
}

document.getElementById('sellBtn').onclick = () => {
    let amount = parseInt(document.getElementById('sellAmount').value);
    if (stock >= amount && amount > 0) {
        stock -= amount;
        let time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        history.push(`-${amount} ta sotildi (${time})`);
        updateApp();
    } else {
        alert("Omborda yetarli emas yoki xato son!");
    }
};

function setStock() {
    let val = parseInt(document.getElementById('newStock').value);
    if (!isNaN(val)) {
        stock = val;
        history.push(`Ombor yangilandi: ${val}`);
        document.getElementById('newStock').value = '';
        updateApp();
    }
}

function clearHistory() {
    if(confirm("Tarixni tozalash?")) {
        history = [];
        updateApp();
    }
}

updateApp();