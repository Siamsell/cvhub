const container = document.getElementById("cv-container");
const searchInput = document.getElementById("search-input");
const countElement = document.getElementById("cv-count");
const emptyMessage = document.getElementById("empty-message");

let allCVs = [];

async function loadCVs() {
    try {
        const response = await fetch("cvs/list.json");

        if (!response.ok) {
            throw new Error("Cannot load CV list");
        }

        const files = await response.json();

        const results = await Promise.all(
            files.map(async file => {
                const result = await fetch(`cvs/${file}`);

                if (!result.ok) {
                    throw new Error(`Cannot load ${file}`);
                }

                return await result.json();
            })
        );

        allCVs = results;
        displayCVs(allCVs);

    } catch (error) {
        container.textContent = "Impossible de charger les CV.";
        countElement.textContent = "Erreur de chargement";
        console.error(error);
    }
}

function displayCVs(cvs) {
    container.innerHTML = "";

    countElement.textContent =
        `${cvs.length} candidat${cvs.length !== 1 ? "s" : ""} trouvé${cvs.length !== 1 ? "s" : ""}`;

    emptyMessage.hidden = cvs.length !== 0;

    cvs.forEach(cv => {
        const card = document.createElement("article");
        card.className = "card";

        const name = document.createElement("h3");
        name.textContent = cv.name;

        const title = document.createElement("p");
        title.textContent = cv.title;

        const education = document.createElement("h4");
        education.textContent = "Formation";

        const educationList = document.createElement("ul");

        (cv.education || []).forEach(item => {
            const li = document.createElement("li");
            li.textContent = `${item.degree} - ${item.institution}`;
            educationList.appendChild(li);
        });

        const experiences = document.createElement("h4");
        experiences.textContent = "Expérience";

        const experienceList = document.createElement("ul");

        (cv.experiences || []).forEach(item => {
            const li = document.createElement("li");
            li.textContent = `${item.position} - ${item.company}`;
            experienceList.appendChild(li);
        });

        const projects = document.createElement("h4");
        projects.textContent = "Projets";

        const projectList = document.createElement("ul");

        (cv.projects || []).forEach(item => {
            const li = document.createElement("li");
            li.textContent = item.name;
            projectList.appendChild(li);
        });

        const skills = document.createElement("p");
        skills.textContent = "Compétences : " + (cv.skills || []).join(", ");

        card.append(
            name,
            title,
            education,
            educationList,
            experiences,
            experienceList,
            projects,
            projectList,
            skills
        );

        container.appendChild(card);
    });
}

// Met en minuscules et retire les accents : "Génie" → "genie"
function normalize(text) {
    return (text || "")
        .toString()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

// Rassemble tous les champs cherchables d'un CV dans une seule chaîne
function buildSearchText(cv) {
    const parts = [
        cv.name,
        cv.title,
        ...(cv.skills || []),
        ...(cv.education || []).flatMap(e => [e.degree, e.institution]),
        ...(cv.experiences || []).flatMap(e => [e.position, e.company]),
        ...(cv.projects || []).map(p => p.name)
    ];
    return normalize(parts.join(" | "));
}

searchInput.addEventListener("input", () => {
    // Chaque mot doit apparaître quelque part dans la fiche (ordre et champ indifférents)
    const tokens = normalize(searchInput.value).trim().split(/\s+/).filter(Boolean);

    const filteredCVs = tokens.length === 0
        ? allCVs
        : allCVs.filter(cv => {
            const text = buildSearchText(cv);
            return tokens.every(token => text.includes(token));
        });

    displayCVs(filteredCVs);
});

loadCVs();
