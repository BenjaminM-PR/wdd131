const header = document.querySelector("#header")
const mainnav = document.querySelector('.navigation');
const hambutton = document.querySelector('#displaymenu');
const maintitle = document.querySelector('.title')
const image = document.querySelector("#mainpicture")

hambutton.addEventListener('click', () => {
    mainnav.classList.toggle('show');
    hambutton.classList.toggle('show');
    maintitle.classList.toggle('hide');
    image.classList.toggle('hide');
    header.classList.toggle('nogrid')
}) 


const mainForm = document.querySelector(".mainform");
const RECORDS_STORAGE_KEY = "recordsArray";
const STORAGE_KEY = "userCounter";
const counterNumber = document.querySelector("#wishammount")
const usernumber = document.querySelector("#trackammount")



const WISHLIST_STORAGE_KEY = "wishArraySistem";
const WISHLIST_AMMOUNT_KEY = "wishCounterSistem"


const PLACEHOLDDER_URL = "images/broken-record.jpg";
function validateHttpURL(value) {
    const trimmed = (value || "").trim();
    if (!trimmed) return PLACEHOLDDER_URL;
    
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === "http:" || parsed.protocol === "https:") {
            return parsed.href;
        }
        return PLACEHOLDDER_URL;
    } catch {
        return PLACEHOLDDER_URL;
    }
}





function reviewCount() {
    const rawValue = localStorage.getItem(WISHLIST_AMMOUNT_KEY);
    const parsed = Number(rawValue);

    if (rawValue === null || Number.isNaN(parsed)) {
        localStorage.setItem(WISHLIST_AMMOUNT_KEY, "0");
        return 0;
    }
    return parsed;
}

const initialCount = reviewCount();

function addCounter() {
    const currentCount = reviewCount();
    const updatedCount = currentCount +1; 
    localStorage.setItem(WISHLIST_AMMOUNT_KEY, String(updatedCount));
    return updatedCount
}


let wishArray = loadRecords(WISHLIST_STORAGE_KEY);
syncCounter();

displayList(wishArray);





if (mainForm) {
    mainForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = new FormData(mainForm);
        const newRecord = Object.fromEntries(data.entries());

        newRecord.pictureurl = validateHttpURL(newRecord.pictureurl);

        wishArray.push(newRecord);
        saveRecords(wishArray)
        mainForm.reset();
        addCounter();
        const actualwishnumber = localStorage.getItem(WISHLIST_AMMOUNT_KEY);
        counterNumber.innerHTML = `${actualwishnumber}`
        displayList(wishArray);


    });
}




function loadRecords(storage_key) {
    const rawRecords = localStorage.getItem(storage_key);
    if (!rawRecords) {
        return[];
    }
    try {
        const parsed = JSON.parse(rawRecords);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}


function saveRecords(records) {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(records));
}




function displayList(album) {
    const listbody = document.querySelector("#collection")
    listbody.innerHTML = "";

    album.forEach((item, index) => {
        const card = document.createElement("div");
        const title = document.createElement("h4");
        title.textContent = item.rtitle;

        const author = document.createElement("p");
        author.innerHTML = `<span class= "label">By: </span> ${item.author}`;

        const img = document.createElement("img");
        img.src = item.pictureurl;
        img.alt = `${item.rtitle} cover`;
        img.loading = "lazy";
        img.width = 164;
        img.height = 164;

        const year = document.createElement("p");
        year.innerHTML = `<span class="label">Release Year:</span> ${item.year}`

        const price = document.createElement("p");
        price.innerHTML = `<span class="label">Price:</span> $${item.price}`;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "❌";
        deleteButton.classList.add("delete");
        deleteButton.setAttribute("aria-label", `Delete ${item.rtitle}`)

        deleteButton.addEventListener("click", () => {
            deleteRecord(index);
        });
        
        card.append(title, author, img, year, price, deleteButton);
        listbody.appendChild(card);
    });
}

function deleteRecord(index) {
    wishArray.splice(index, 1);
    saveRecords(wishArray);
    syncCounter();
    displayList(wishArray);
}

function syncCounter() {
    const count = wishArray.length;
    const usercount = localStorage.getItem(STORAGE_KEY);
    localStorage.setItem(WISHLIST_AMMOUNT_KEY, String(count));

    if (counterNumber) {
        counterNumber.textContent = String(count);
        usernumber.textContent = String(usercount);

    }
}






const currentyear = document.querySelector("#currentyear");
const today = new Date();
currentyear.innerHTML = `©<span class="highlight">${today.getFullYear()}</span>`;

const LastModified = document.getElementById("LastModified").textContent = document.lastModified;