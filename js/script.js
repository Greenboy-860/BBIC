
    function hamburgerToggle(x) {
        x.classList.toggle("change");
        const linkList = document.querySelector(".link-list");
        if (linkList.style.display == "block") {
            linkList.style.display = "none"
        } else {
            linkList.style.display = "block"
        }

    }


document.addEventListener("DOMContentLoaded", function () {
    const headers = document.querySelectorAll(".booking-form h2");

    headers.forEach(header => {
        header.addEventListener("click", () => {
            const group = header.nextElementSibling;
            const isOpen = group.style.display === "block";

            // Close all groups
            document.querySelectorAll(".checkbox-group").forEach(g => {
                g.style.display = "none";
            });
            headers.forEach(h => h.classList.remove("active"));

            // If the clicked one was not open, open it
            if (!isOpen) {
                group.style.display = "block";
                header.classList.add("active");
            }
        });
    });
});





document.getElementById("whatsappBooking").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    //   const phone = document.getElementById("phone").value;
    const start = document.getElementById("start").value;
    const end = document.getElementById("end").value;
    const notes = document.getElementById("notes").value;

    // Collect checked equipment
    const selectedEquipment = [];
    document.querySelectorAll('input[name="equipment[]"]:checked, input[name="equipment"]:checked').forEach(item => {
        selectedEquipment.push(item.value);
    });

    const gearList = selectedEquipment.length > 0 ? selectedEquipment.join(", ") : "None";

    const message = `Hello BBIC, I'm ${name} %0AI would like to book the following Gear from  ${start} to  ${end}:%0A
  Gear: ${gearList}%0A%0A
  Notes: ${notes}`;

    const phoneNumber = "2348053354470"; // change to your WhatsApp number
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
});

