let userName = `THE_A_B_H_I`; // to be obtained from the user section automatically
let userData;

function addUserStats() {
    if (!userData) {
        return;
    }

    const mainWrap = document.querySelector("#main-wrap");
    if (!mainWrap) {
        return;
    }

    let statsDiv = document.createElement("div");

    // add greetings
    // let greetings = "greetings"
    // statsDiv.innerHTML += `<h2>${greetings} , <a href="https://lichess.org/@/${userName}">${userName}</a></h2> <br/>`
    //? will add this later when i have the will power to change the statsdiv :(

    statsDiv.classList.add("userStats");

    let count = 0;
    Object.entries(userData.perfs || {}).forEach(([mode, gamemode]) => {
        if (count >= 7) return;
        if (gamemode.rating !== undefined) {
            let stat = document.createElement("div");
            stat.classList.add("stat");

            let progression = "";
            if (gamemode.prog !== 0) {
                progression = gamemode.prog;
            }

            stat.innerHTML = `
                <h3>${mode}</h3>
                <p>${gamemode.rating}</p>
                <h5>${progression}</h5>
            `;

            stat.addEventListener("click" , () => {
                location.replace(`https://www.lichess.org/@/${userName}/perf/${mode}`)
            })

            statsDiv.appendChild(stat);
            count++;
        }
    });
    mainWrap.appendChild(statsDiv);
}

function applyNavMenuClasses() {
    const navMenus = document.querySelectorAll(`#topnav > section > div[role="group"]`);
    const navOptions = document.querySelectorAll(`#topnav > section`)

    navOptions.forEach((section) => {
        section.addEventListener("mouseenter", () => {
            section.lastChild.classList.toggle("navActive")
        })
    })

    navOptions.forEach((section) => {
        section.addEventListener("mouseleave", () => {
            section.lastChild.classList.toggle("navActive")
        })
    })

    navMenus.forEach((div) => {
        div.classList.add("navMenus");
    });
}

function initializeExtension() {
    if (location.href == "https://lichess.org/") {

        fetch(`https://lichess.org/api/user/${userName}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                userData = data;
                addUserStats();
            })
            .catch((err) => {
                console.log(err);
            });
    }

    applyNavMenuClasses();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeExtension, { once: true });
} else {
    initializeExtension();
}
