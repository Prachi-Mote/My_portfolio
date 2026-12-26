
// // CONTACT FORM FUNCTIONALITY

// const contactForm = document.getElementById("contactForm");

// if (contactForm) {

//     contactForm.addEventListener("submit", function(event) {

//         event.preventDefault();

//         // Get form values

//         const name = document.getElementById("contactName").value;

//         const email = document.getElementById("contactEmail").value;

//         const subject = document.getElementById("contactSubject").value;

//         const message = document.getElementById("contactMessage").value;

//         // Your email address

//         const receiverEmail = "your@email.com";

//         // Create email content

//         const emailBody =
//             "Name: " + name + "\n" +
//             "Email: " + email + "\n\n" +
//             "Message:\n" + message;

//         // Open default email application

//         const mailtoLink =
//             "mailto:" + receiverEmail +
//             "?subject=" + encodeURIComponent(subject) +
//             "&body=" + encodeURIComponent(emailBody);

//         window.location.href = mailtoLink;

//     });

// }



// CONTACT FORM FUNCTIONALITY

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        // Your actual email address
        const receiverEmail = "prachimote995@gmail.com";

        // Create email content
        const emailBody =
            "Name: " + name + "\n" +
            "Email: " + email + "\n\n" +
            "Message:\n" + message;

        // Create mailto link
        const mailtoLink =
            "mailto:" + receiverEmail +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(emailBody);

        // Open email application
        window.location.href = mailtoLink;

    });

}
