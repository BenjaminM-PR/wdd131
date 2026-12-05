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
const counterNumber = document.querySelector("#trackammount")
const wishnumber = document.querySelector("#wishammount")
const ownernumber = document.querySelector("#ownertrackammount")
const matchingnumber = document.querySelector("#matchingammount")

const WISHLIST_STORAGE_KEY = "wishArraySistem";
const WISHLIST_AMMOUNT_KEY = "wishCounterSistem"

let wishArray = loadRecords(WISHLIST_STORAGE_KEY);
let recordsArray = loadRecords(RECORDS_STORAGE_KEY);
const ownerarray = [
    {
        rtitle: "Bad",
        author: "Michael Jackson",
        pictureurl: "images/bad.jpg",
        year: "1987",
        price: 35,
    },
    {
        rtitle: "Beastars",
        author: "Satoru Kosaki",
        pictureurl: "images/beastars.jpg",
        year: "2019",
        price: 65,
    },
    {
        rtitle: "Plastic Beach",
        author: "Gorillaz",
        pictureurl: "images/plastic-beach.webp",
        year: "2010",
        price: 35,
    },
    {
        rtitle: "Tron: Legacy",
        author: "Daft Punk",
        pictureurl: "images/tron.jpg",
        year: "1987",
        price: 40,
    }
]

const arraycount = ownerarray.length;
ownernumber.innerHTML = arraycount

function checkmatch(album1, album2){
    var matching = 0
    album1.forEach((element) => {
        album2.forEach(item => {


            if (element.rtitle.toLowerCase() == item.rtitle.toLowerCase()) {
                matching += 1
            }
        });
    });
    return matching;
}

const matchings = checkmatch(ownerarray, recordsArray)
matchingnumber.innerHTML = matchings






syncCounter();
displayList(ownerarray);


function loadRecords(key) {
    const rawRecords = localStorage.getItem(key);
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





function displayList(album) {
    const listbody = document.querySelector("#collection")
    listbody.innerHTML = "";

    album.forEach((item, index) => {
        const card = document.createElement("div");
        const title = document.createElement("h4");
        title.textContent = item.rtitle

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

        
        card.append(title, author, img, year, price);
        listbody.appendChild(card);
    });

}

function syncCounter() {
    const count = localStorage.getItem(STORAGE_KEY)
    const wishcount = localStorage.getItem(WISHLIST_AMMOUNT_KEY)

    if (counterNumber) {
        counterNumber.textContent = String(count);
        wishnumber.textContent = String(wishcount);
    }
}





const currentyear = document.querySelector("#currentyear");
const today = new Date();
currentyear.innerHTML = `©<span class="highlight">${today.getFullYear()}</span>`;

const LastModified = document.getElementById("LastModified").textContent = document.lastModified;