const newsletterForm = document.querySelector("#newsletterForm");

newsletterForm.addEventListener(
    "submit",
    function (event) {
        event.preventDefault();

        const formData =
            new FormData(newsletterForm);

        const name =
            formData.get("name");

        const email =
            formData.get("email");

        console.log("Ім'я:", name);
        console.log("Email:", email);

        alert(
            `Дякуємо, ${name}! Ви успішно підписалися на розсилку.`
        );

        newsletterForm.reset();
    }
);
