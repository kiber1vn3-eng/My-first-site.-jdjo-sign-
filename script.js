let selectedService = "";

function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}

function selectService(serviceName) {

    selectedService = serviceName;

    showScreen("registration");
}

function buyNow() {

    const name = document.getElementById("name").value;
    const surname = document.getElementById("surname").value;
    const phone = document.getElementById("phone").value;
    const guests = document.getElementById("guests").value;

    if (
        name === "" ||
        surname === "" ||
        phone === "" ||
        guests === ""
    ) {
        alert("Заполните все поля");
        return;
    }

    console.log({
        service: selectedService,
        name,
        surname,
        phone,
        guests
    });

    showScreen("success");
}