const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];

function createOption(productList){
    const listProduct = document.querySelector("#products");
    let elements = "";
    for (let item of productList) {
        elements += `<option value="${item.id}">${item.name}</option>`;
    }
    listProduct.innerHTML = elements;
}
createOption(products)


const reviewForm = document.querySelector(".mainform");

if (reviewForm) {
    reviewForm.addEventListener("submit", () => {
        sessionStorage.setItem("pendingReview", "true");
    });
}

localStorage.setItem("reviewsGiven", value)










const currentyear = document.querySelector("#currentyear");
const today = new Date();
currentyear.innerHTML = `©<span class="highlight">${today.getFullYear()}</span>`;

const LastModified = document.getElementById("LastModified").textContent = document.lastModified;