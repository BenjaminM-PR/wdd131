const STORAGE_KEY = "reviewsSubmited";
const PENDING_KEY = "pendingReview";

function reviewCount() {
    const rawValue = localStorage.getItem(STORAGE_KEY);
    const parsed = Number(rawValue);

    if (rawValue === null || Number.isNaN(parsed)) {
        localStorage.setItem(STORAGE_KEY, "0");
        return 0;
    }

    return parsed;
}

function addCounter() {
    const currentCount = reviewCount();
    const updatedCount = currentCount + 1;
    localStorage.setItem(STORAGE_KEY, String(updatedCount));
    return updatedCount;
}

document.addEventListener("DOMContentLoaded", () => {
    const currentReview = document.querySelector("#currentReview");
    let count = reviewCount();

    if (sessionStorage.getItem(PENDING_KEY) === "true") {
        addCounter();
        sessionStorage.removeItem(PENDING_KEY);
    }

    if (currentReview) {
        currentReview.textContent = String(count);
    }
});






const currentyear = document.querySelector("#currentyear");
const today = new Date();
currentyear.innerHTML = `©<span class="highlight">${today.getFullYear()}</span>`;

const LastModified = document.getElementById("LastModified").textContent = document.lastModified;