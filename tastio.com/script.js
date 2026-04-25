// Wait until the page is fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // Find all the state buttons
    const buttons = document.querySelectorAll('.cate-btn');

    // For each button, add a click event
    buttons.forEach(function(button) {
        button.addEventListener('click', function() {

            // Step 1: Hide ALL food lists
            const allLists = document.querySelectorAll('.food-list');
            allLists.forEach(function(list) {
                list.classList.add('hidden');
            });

            // Step 2: Get which state was clicked (tamil, kerala, etc.)
            const state = button.getAttribute('data-state');

            // Step 3: Show the correct food list
            const selectedList = document.getElementById(state + '-food');
            selectedList.classList.remove('hidden');

            // Optional: Highlight the clicked button
            // Remove highlight from all buttons
            buttons.forEach(btn => btn.classList.remove('active'));
            // Add highlight to the clicked one
            button.classList.add('active');
        });
    });
});