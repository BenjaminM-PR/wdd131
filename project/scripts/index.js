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


const mainForm = document.querySelector(".mainform")
let recordsArray = []

const PLACEHOLDDER_URL = "images/broken-record.jpg";
function validateHttpURL(value) {
    const trimmed = (value || "").trim();
    if (!trimmed) return PLACEHOLDDER_URL;
    
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === "https:" || parsed.protocol === "https:") {
            return parsed.href;
        }
        return PLACEHOLDDER_URL;
    } catch {
        return PLACEHOLDDER_URL;
    }
}





const STORAGE_KEY = "userCounter";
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
    const updatedCount = currentCount +1; 
    localStorage.setItem(STORAGE_KEY, String(updatedCount));
    return updatedCount
}


const counterNumber = document.querySelector("#trackammount")
if (mainForm) {
    mainForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = new FormData(mainForm);
        const newRecord = Object.fromEntries(data.entries());

        newRecord.pictureurl = validateHttpURL(newRecord.pictureurl);
        
        

        recordsArray.push(newRecord);
        addCounter();
        const actualnumber = localStorage.getItem(STORAGE_KEY);
        counterNumber.innerHTML = `${actualnumber}`
        displayList(recordsArray);


    });
}




function displayList(album) {
    const listbody = document.querySelector("#collection")

    let elements = "";
    for (let item of album) {
        elements += `<div>
        <h4>${item.rtitle}</h3>
        <img src="${item.pictureurl}" alt="${item.rtitle} cover" loading="lazy" width="164" height="164">
        <p><span class="label">Release Year:</span> ${item.year}</p>
        <p><span class="label">Price:</span> $${item.price}</p>
        </div>`;
    }
    listbody.innerHTML = elements;
}






const currentyear = document.querySelector("#currentyear");
const today = new Date();
currentyear.innerHTML = `©<span class="highlight">${today.getFullYear()}</span>`;

const LastModified = document.getElementById("LastModified").textContent = document.lastModified;