const holidays = [
    {
        name: 'Canada Day',
        date: "2025-07-01",
        month: 'July',
        day: 1,
        season: 'Summer',
        filename: 'images/canadaday.png',
        alt: 'behind a woman at downtown banff overlooking mountains with a mini canadian flag sticking in her cap',
    },
    {
        name: 'New Years Day',
        date: "2025-01-01",
        month: 'January',
        day: 1,
        season: 'Winter',
        filename: 'images/newyears.png',
        alt: 'close up of sparklers in a bottle',
    },
    {
        name: 'Christmas Day',
        date: "2025-12-25",
        month: 'December',
        day: 25,
        season: 'Winter',
        filename: 'images/christmasday.png',
        alt: 'room with a christmas tree and gifts around it',
    },
    {
        name: 'Thanksgiving Day',
        date: "2025-10-13",
        month: 'October',
        day: 13,
        season: 'Autumn',
        filename: 'images/thanks.png',
        alt: 'thanksgiving table setting with center piece',
    },
    {
        name: 'Remembrance Day',
        date: "2025-11-11",
        month: 'November',
        day: 11,
        season: 'Autumn',
        filename: 'images/remembranceday.png',
        alt: 'poppies with lest we forget sign behind it',
    }
];

function displayHolidays(list) {
    const container = document.getElementById("gallery");
    container.innerHTML = "";
    list.forEach(holiday => {
        container.innerHTML += 
            `<div id="card">
                <img src="${holiday.filename}" alt="${holiday.alt}"></img>
                <h3>${holiday.name}</h3>
                <p>${holiday.month} ${holiday.day}</p>
            </div>`;

    const mainTitle = document.getElementById("title");
    mainTitle.innerHTML = "<h2>Canadian Holidays</h2>"; 
    });
}

displayHolidays(holidays);

const chron = document.getElementById("sortByChron");
chron.addEventListener("click", () => {
    const sorted = [...holidays].sort((a,b) => new Date(a.date) - new Date(b.date));
    const chronTitle = document.getElementById("title");

    displayHolidays(sorted);
    chronTitle.innerHTML = "<h2>Chronological Order</h2>"; 
})

const alpha = document.getElementById("sortByAlpha");
alpha.addEventListener("click", () => {
    const sorted = [...holidays].sort((a,b) => a.name.localeCompare(b.name)); 
    const alphaTitle = document.getElementById("title");

    displayHolidays(sorted);
    alphaTitle.innerHTML = "<h2>Alphabetical Order</h2>"; 
})

const res = document.getElementById("sortReset");
res.addEventListener("click", () => {
    const sorted = [...holidays];
    const resTitle = document.getElementById("title");

    displayHolidays(sorted);
    resTitle.innerHTML = "<h2>Canadian Holidays</h2>"; 
})



