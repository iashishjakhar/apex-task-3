// ===== IMAGE CAROUSEL =====

let images = [
    "https://picsum.photos/800/400?random=1",
    "https://picsum.photos/800/400?random=2",
    "https://picsum.photos/800/400?random=3",
    "https://picsum.photos/800/400?random=4"
];

let currentIndex = 0;

function showImage(index) {
    const imageElement = document.getElementById("carouselImage");
    imageElement.src = images[index];
}

function nextImage() {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    showImage(currentIndex);
}

function previousImage() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    showImage(currentIndex);
}

// ===== FETCH DATA FROM API =====

async function getJoke() {
    const jokeText = document.getElementById("jokeText");
    jokeText.innerText = "Loading...";

    try {
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await response.json();

        jokeText.innerText = data.setup + " 🤔 " + data.punchline;
    } catch (error) {
        jokeText.innerText = "Failed to load joke. Please try again.";
    }
}