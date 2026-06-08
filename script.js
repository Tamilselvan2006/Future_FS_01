/* =========================
script.js
========================= */

const form =
document.getElementById(
"contactForm"
);

form.addEventListener(
"submit",
function(e){

    e.preventDefault();

    const name =
    document.getElementById(
    "name"
    ).value;

    const email =
    document.getElementById(
    "email"
    ).value;

    const message =
    document.getElementById(
    "message"
    ).value;

    const newMessage = {

        name,
        email,
        message,
        date: new Date()

    };

    let messages =
    JSON.parse(
        localStorage.getItem(
            "messages"
        )
    ) || [];

    messages.push(newMessage);

    localStorage.setItem(
        "messages",
        JSON.stringify(messages)
    );

    document.getElementById(
        "responseMessage"
    ).innerHTML =
    "Message Saved Successfully";

    form.reset();

});

/* SHOW SAVED MESSAGES */

console.log(

    JSON.parse(
        localStorage.getItem(
            "messages"
        )
    )

);