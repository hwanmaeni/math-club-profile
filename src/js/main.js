document.addEventListener('DOMContentLoaded', () => {
    const exploreButton = document.querySelector('.btn');

    if (exploreButton) {
        exploreButton.addEventListener('click', (event) => {
            event.preventDefault();
            alert('Explore more features coming soon!');
        });
    }

    // Additional interactivity can be added here
});