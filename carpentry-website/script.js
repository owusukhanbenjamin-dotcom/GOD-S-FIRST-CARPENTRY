// Connect the enquiry form to WhatsApp

document.getElementById("enquiryForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const message = document.getElementById("customerMessage").value;

    const whatsappNumber = "233244927330";

    const whatsappMessage =
        "Hello God's First Carpentry Shop!" +
        "\nMy Name: " + name +
        "\nMy Phone Number: " + phone +
        "\nMy Enquiry: " + message;

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");

});
