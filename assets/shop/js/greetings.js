setTimeout(function () {
    const greeting = document.getElementById('greeting');
    if (null === greeting) {
        return;
    }

    greeting.innerHTML = greeting.dataset.greeting;
}, 1000);
