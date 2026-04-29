function changeText() {
    document.querySelector("#demo").innerHTML = "Hello World!";
}

document.querySelector('#myForm').addEventListener('submit', function(event) {
    event.preventDefault(); 

    console.log(event.target.email.value);
    console.log(event.target.name.value); 

    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;

    document.querySelector('#popupData').innerHTML= `Name: ${name}<br>Email: ${email}`;

    document.querySelector('#popup').style.display = 'block';
});

document.querySelector('#closePopup').addEventListener('click', function() {
    document.querySelector('#popup').style.display = 'none';
});
