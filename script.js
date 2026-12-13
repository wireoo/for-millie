document.addEventListener("DOMContentLoaded", function () {

const audioFiles = [
    "audio/message1.m4a",
    "audio/message2.m4a",
    "audio/message3.m4a",
    "audio/message4.m4a",
    "audio/message5.m4a"
];

    let currentAudio = null;

    for (let i = 1; i <= 5; i++) {
        const button = document.getElementById(`button${i}`);
        console.log(`Checking button${i}:`, button);
        const audio = new Audio(audioFiles[i - 1]);

        if (!button) {
    console.log(`Could not find button${i}`);
    continue;
}

button.addEventListener("click", function () {

            if (currentAudio === audio) {
                audio.pause();
                audio.currentTime = 0;
                currentAudio = null;
                return;
            }

            if (currentAudio) {
                currentAudio.pause();
                currentAudio.currentTime = 0;
            }

            audio.play();
            currentAudio = audio;
        });
    }

});