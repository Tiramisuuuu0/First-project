// Save or Update feedback
function saveFeedback(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const learning = document.getElementById("learning").value.trim();
    const usability = document.getElementById("usability").value;

    if (name === "" || learning === "" || usability === "") {
        alert("Please complete all fields.");
        return;
    }

    let feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];

    const editIndex = document.getElementById("editIndex").value;

    const feedback = {
        name,
        learning,
        usability,
        date: new Date().toLocaleString()
    };

    if (editIndex === "") {
        // ADD NEW
        feedbackList.push(feedback);
    } else {
        // UPDATE EXISTING
        feedbackList[editIndex] = feedback;
        document.getElementById("editIndex").value = "";
    }

    localStorage.setItem("feedbackList", JSON.stringify(feedbackList));

    alert("Feedback saved successfully!");

    document.querySelector("form").reset();
    displayFeedback();
}


// Display feedback
function displayFeedback() {
    const feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];
    const container = document.getElementById("feedbackDisplay");

    if (!container) return;

    container.innerHTML = "<h3>Submitted Feedback</h3>";

    feedbackList.forEach((item, index) => {
        const div = document.createElement("div");

        div.style.marginTop = "10px";
        div.style.padding = "12px";
        div.style.border = "1px solid #ccc";
        div.style.borderRadius = "6px";

        div.innerHTML = `
            <strong>${item.name}</strong><br>
            ${item.learning}<br>
            <em>Usability: ${item.usability}</em><br>
            <small>${item.date}</small><br><br>

            <button onclick="editFeedback(${index})">Edit</button>
            <button onclick="deleteFeedback(${index})">Delete</button>
        `;

        container.appendChild(div);
    });
}


// Delete feedback
function deleteFeedback(index) {
    let feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];

    if (confirm("Are you sure you want to delete this feedback?")) {
        feedbackList.splice(index, 1);
        localStorage.setItem("feedbackList", JSON.stringify(feedbackList));
        displayFeedback();
    }
}


// Edit feedback
function editFeedback(index) {
    let feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];

    const item = feedbackList[index];

    document.getElementById("name").value = item.name;
    document.getElementById("learning").value = item.learning;
    document.getElementById("usability").value = item.usability;

    document.getElementById("editIndex").value = index;

    window.scrollTo({ top: 0, behavior: "smooth" });
}


// Load on start
window.onload = function () {
    displayFeedback();
};