function getId(id) {
    return document.getElementById(id);
}

// id with value
function getInputValue(id) {
    return parseInt(getId(id).value);
}

// id with innerText 
function getIdInnerText(id) {
    return parseInt(getId(id).innerText);
}

// toggle form fn
function toggleForm(showId) {
    const forms = ['add-money-form', 'cashout-form', 'transfer-money-form', 'get-bonous-form', 'pay-bill-form', 'transactions-cards'];
    forms.forEach(formId => {
        if (formId === showId) {
            getId(formId).classList.toggle('hidden');
        }
        else {
            getId(formId).classList.add('hidden');
        }
    });
}

//cards toggle
function toggleCards(showId) {
    const cards = ['add-money', 'cashout', 'transfer', 'bonous', 'pay-bill', 'transactions'];
    cards.forEach(cardId => {
        if (cardId === showId) {
            getId(cardId).classList.toggle('border-none');
            getId(cardId).classList.toggle('bg-blue-100');
            getId(cardId).classList.add('border', 'border-blue-500');

            getId(cardId).querySelector('h3').classList.toggle('text-blue-500');
            getId(cardId).querySelector('h3').classList.toggle('font-semibold');
        }
        else {
            getId(cardId).classList.add('border-none');
            getId(cardId).classList.remove('bg-blue-100');

            getId(cardId).querySelector('h3').classList.remove('text-blue-500', 'font-semibold');
        }
    });
}

//set innerText
function setInnerText(value) {
    const availableBalance = getId('amount');
    availableBalance.innerText = value;
}

const transactionData = [];

//add money toggle
getId('add-money').addEventListener('click', (e) => {
    toggleForm('add-money-form');
    toggleCards('add-money');
});

//add money
const addMoneyBtn = getId('btn-add');
addMoneyBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const pin = 1234;

    let balanceValue = getIdInnerText('amount');
    const bank = getId('bank');
    const accountNumberValue = getInputValue('account-number');
    const addAmount = getInputValue('withdraw-ammount');
    const pinValue = getInputValue('add-pin');

    if (bank.value === '') {
        getId('invalid-selection').style.display = 'block';
        return;
    }

    if (pinValue === pin && accountNumberValue.toString().length === 10) {
        const totalBalance = balanceValue + addAmount;
        setInnerText(totalBalance);

        getId('add-money-form').classList.add('hidden');

        getId('add-form').reset();

        const data = {
            name: 'Add Money',
            time: new Date().toLocaleTimeString()
        }
        transactionData.push(data);
    }
    else {
        getId('invalid').style.display = 'block';
    }

    if (addAmount <= 0) {
        alert('The amount must have to be greater than 0');
    }

});

//cashout tooggle
getId('cashout').addEventListener('click', (e) => {
    toggleForm('cashout-form');
    toggleCards('cashout');

});

//cashout
const cashoutBtn = getId('btn-cashout');
cashoutBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const pin = 1234;

    const agentNumberValue = getInputValue('agent-number');
    const amountValue = getInputValue('cashout-ammount');
    let balanceValue = getIdInnerText('amount');
    const pinValue = getInputValue('cashout-pin');

    if (pinValue === pin && agentNumberValue.toString().length === 10) {
        const totalBalance = balanceValue - amountValue;
        setInnerText(totalBalance);

        getId('cashout-form').classList.add('hidden');

        getId('out-form').reset();

        const data = {
            name: 'Cashout',
            time: new Date().toLocaleTimeString()
        }
        transactionData.push(data);
    }
    else {
        getId('cashout-invalid').style.display = 'block';
    }

    if(amountValue > balanceValue) {
        alert('Not Enough Coney');
    }


});

//Transfer Money toggle
getId('transfer').addEventListener('click', (e) => {
    toggleForm('transfer-money-form');
    toggleCards('transfer');
});

//transfer
const transferBtn = getId('btn-transfer');
transferBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const pin = 1234;
    const balanceValue = getIdInnerText('amount');
    const userNumber = getInputValue('user-number');
    const userAmount = getInputValue('transfer-ammount');
    const pinNumber = getInputValue('transfer-pin');

    if (userNumber.toString().length === 10 && pinNumber === pin) {
        const totalBalance = balanceValue - userAmount;
        setInnerText(totalBalance);

        getId('transfer-money-form').classList.add('hidden');
        getId('transfer-form').reset();

        const data = {
            name: 'Transfer Money',
            time: new Date().toLocaleTimeString()
        }
        transactionData.push(data);
    }
    else {
        getId('tranfer-invalid').style.display = 'block';
    }

    if(userAmount > balanceValue) {
        alert('Not Enough Money')
    }


});

//Get Bonous toggle
getId('bonous').addEventListener('click', (e) => {
    toggleForm('get-bonous-form');
    toggleCards('bonous');
});

//get Bonous
const bonousBtn = getId('btn-bonous');
bonousBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const value = getId('bonous-cupon').value;
    const balanceValue = getIdInnerText('amount');

    if (value === 'SAJID7756') {
        const totalBalance = balanceValue + 1000;
        setInnerText(totalBalance);

        getId('get-bonous-form').classList.add('hidden');
        getId('bonous-form').reset();

        const data = {
            name: 'Get Bonous',
            time: new Date().toLocaleTimeString()
        }
        transactionData.push(data);
    }
    else {
        getId('bonous-invalid').style.display = 'block';
    }


});

// Pay Bill toggle
getId('pay-bill').addEventListener('click', (e) => {
    toggleForm('pay-bill-form');
    toggleCards('pay-bill');
});

//pay bill
const payBillBtn = getId('btn-pay');
payBillBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const balanceValue = getIdInnerText('amount');
    const billerValue = getInputValue("biller-account-number");
    const payAmount = getInputValue('pay-ammount');
    const pin = getInputValue('add-pay-pin');
    const bankSelect = getId('pay-bill-select');

    if (bankSelect.value === '') {
        getId('invalid-selection-pay').style.display = 'block';
        return;
    }

    if (billerValue === 12345 && pin === 1234) {
        const totalBalance = balanceValue - payAmount;
        setInnerText(totalBalance);

        getId('pay-bill-form').classList.add('hidden');
        getId('pay-form').reset();

        const data = {
            name: 'Pay Bill',
            time: new Date().toLocaleTimeString()
        }
        transactionData.push(data);
    }
    else {
        getId('pay-invalid').style.display = 'block';
    }

    if(payAmount > balanceValue) {
        alert('Not Enough Money')
    }
});

// Transaction 
getId('transactions').addEventListener('click', (e) => {
    toggleForm('transactions-cards');
    toggleCards('transactions');

    const transactionContainer = getId('transactions-cards');
    transactionContainer.innerText = '';

    for (const data of transactionData) {
        const div = document.createElement('div');
        div.innerHTML =
            `
                        <div id="transaction-card" class="bg-white p-3 m-4 rounded-xl">
                            <div class="flex justify-between items-center">
                                <div class="flex gap-2">
                                    <div class="h-12 w-12 bg-gray-300 rounded-full flex items-center justify-center">
                                        <img src="./assets/wallet1.png" alt="">
                                    </div>
                                    <div class="cursor-pointer">
                                        <h3 id="elecetricity-bill" class="font-semibold text-gray-500">${data.name}</h3>
                                        <p class="text-xs text-gray-500"><span id="time">${data.time}</span></p>
                                    </div>
                                </div>
                                <div class="w-8 opacity-70 cursor-pointer">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                        <path
                                        d="M12 3C10.9 3 10 3.9 10 5C10 6.1 10.9 7 12 7C13.1 7 14 6.1 14 5C14 3.9 13.1 3 12 3ZM12 17C10.9 17 10 17.9 10 19C10 20.1 10.9 21 12 21C13.1 21 14 20.1 14 19C14 17.9 13.1 17 12 17ZM12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z">
                                        </path>
                                    </svg>
                                </div>
                            </div>
                        </div>
        `

        transactionContainer.appendChild(div);
    }
});

//log out
getId('log-out').addEventListener('click', () => {
    window.location.href = './index.html';
});

