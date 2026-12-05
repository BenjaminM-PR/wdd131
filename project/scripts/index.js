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

let chaptersArray = [
    {
        rtitle: "elpapu",
        pictureurl: "https://user65201.na.imgto.link/public/20261202/cc92a3993c16458c5de479b7-carsusto.avif",
        year: "1920",
        price: "30"
    },
    {
        rtitle: "elpapu2",
        pictureurl: "https://user65201.na.imgto.link/public/20261202/cc92a3993c16458c5de479b7-carsusto.avif",
        year: "2001",
        price: "35"
    }
]


const mainForm = document.querySelector(".mainform")
let recordsArray = getRecordList() || []


if (mainForm) {
    mainForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = new FormData(mainForm);
        const newRecord = Object.fromEntries(data.entries());

        newRecord.pictureurl = newRecord.pictureurl.trim() || "images/broken-record.jpg";
        recordsArray.push(newRecord);
        displayList(recordsArray)


    });
}

function getRecordList (list) {
    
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
displayList(chaptersArray)





const currentyear = document.querySelector("#currentyear");
const today = new Date();
currentyear.innerHTML = `©<span class="highlight">${today.getFullYear()}</span>`;

const LastModified = document.getElementById("LastModified").textContent = document.lastModified;