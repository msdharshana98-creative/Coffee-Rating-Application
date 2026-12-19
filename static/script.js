const coffeeContainer = document.getElementById("coffeeContainer");
const leader = document.getElementById("leader");
const message = document.getElementById("message");


// Load coffee items
async function loadCoffees() {

    try {

        const response = await fetch("/items");

        if (!response.ok) {
            throw new Error("Unable to load coffees");
        }

        const data = await response.json();

        displayCoffees(data.items);

    } catch (error) {

        coffeeContainer.innerHTML =
            "<p>Unable to load coffee items. Please refresh.</p>";

    }

}


// Display coffee cards
function displayCoffees(items) {

    coffeeContainer.innerHTML = "";

    if (items.length === 0) {
        coffeeContainer.innerHTML = "<p>No coffees available.</p>";
        leader.textContent = "No votes yet.";
        return;
    }

    const highestVotes = Math.max(
        ...items.map(item => item.votes)
    );

    if (highestVotes === 0) {
        leader.textContent = "No votes yet. Be the first to vote!";
    } else {

        const leaders = items.filter(
            item => item.votes === highestVotes
        );

        leader.textContent = leaders
            .map(item => item.name)
            .join(" and ") + " 🏆";
    }

    items.forEach(item => {

        const card = document.createElement("div");

        card.className = item.votes === highestVotes && highestVotes > 0
            ? "coffee-card leader"
            : "coffee-card";

        card.innerHTML = `
            <div class="coffee-icon">☕</div>

            <h3>${item.name}</h3>

            <p class="vote-count">
                Votes: ${item.votes}
            </p>

            <button
                class="vote-btn"
                onclick="voteCoffee(${item.id}, this)">
                Vote
            </button>
        `;

        coffeeContainer.appendChild(card);

    });

}


// Vote for a coffee
async function voteCoffee(itemId, button) {

    button.disabled = true;

    message.textContent = "Submitting your vote...";
    message.style.color = "#795548";

    try {

        const response = await fetch(
            `/items/${itemId}/vote`,
            {
                method: "POST"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Vote failed");
        }

        message.textContent =
            `Vote added for ${data.item.name}!`;

        message.style.color = "green";

        // Reload sorted coffee list
        await loadCoffees();

    } catch (error) {

        message.textContent =
            error.message || "Unable to submit vote.";

        message.style.color = "red";

    } finally {

        button.disabled = false;

    }

}


// Load coffees when page opens
loadCoffees();
