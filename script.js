// Function to highlight the active link in the navbar
function highlightActiveLink(event) {
    // Get all the links in the navbar
    const links = document.querySelectorAll('.navbar-nav .nav-link');
    
    // Remove active class from all links
    links.forEach(link => link.classList.remove('active'));

    // Add active class to the clicked link
    event.target.classList.add('active');
}
// JavaScript function to handle button click
function buttonClicked() {
    alert("Button was clicked!");
}
 