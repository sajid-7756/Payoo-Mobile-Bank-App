document.getElementById('btn-login').addEventListener('click', (e) => {
    e.preventDefault();
    
    const number = 1234;
    const pass = 1234;

    const mobileNumber = document.getElementById('mobile-number');
    const pin = document.getElementById('pin');
    if (parseInt(mobileNumber.value) === number && parseInt(pin.value) === pass) {
        window.location.href ='./home.html';
    }
    else {
        const invalid = document.getElementById('invalid');
        invalid.style.display = 'block';
    }

    //for random acces (mane jekono user pass diye dhoka jabe)
    // if (mobileNumber.value.length === 11 && !isNaN(mobileNumber.value)) {
    //     console.log(mobileNumber.value);
    // }
    // else {
    //     const invalid = document.getElementById('invalid');
    //     invalid.style.display = 'block';
    // }

    // const pin = document.getElementById('pin');
    // console.log(pin.value)
    // if (pin.value.length === 4 && !isNaN(pin.value)) {
    //     console.log(pin.value);
    // }
    // else {
    //     invalid.style.display = 'block';
    // }
});


