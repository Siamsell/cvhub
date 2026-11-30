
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
        container.textContent = "Unable to load CVs.";
        countElement.textContent = "Loading error";
        console.error(error);
    }
}

function displayCVs(cvs) {
    container.innerHTML = "";

    countElement.textContent =
        `${cvs.length} candidate${cvs.length !== 1 ? "s" : ""} found`;

    emptyMessage.hidden = cvs.length !== 0;

    cvs.forEach(cv => {
        const card = document.createElement("article");
        card.className = "card";

        const name = document.createElement("h3");
        name.textContent = cv.name;

        const title = document.createElement("p");
        title.textContent = cv.title;

        const education = document.createElement("h4");
        education.textContent = "Education";

        const educationList = document.createElement("ul");

        (cv.education || []).forEach(item => {
            const li = document.createElement("li");
            li.textContent = `${item.degree} - ${item.institution}`;
            educationList.appendChild(li);
        });

        const experiences = document.createElement("h4");
        experiences.textContent = "Experience";

        const experienceList = document.createElement("ul");

        (cv.experiences || []).forEach(item => {
            const li = document.createElement("li");
            li.textContent = `${item.position} - ${item.company}`;
            experienceList.appendChild(li);
        });

        const projects = document.createElement("h4");
        projects.textContent = "Projects";

        const projectList = document.createElement("ul");

        (cv.projects || []).forEach(item => {
            const li = document.createElement("li");
            li.textContent = item.name;
            projectList.appendChild(li);
        });

        const skills = document.createElement("p");
        skills.textContent = "Skills: " + (cv.skills || []).join(", ");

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

searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    const filteredCVs = allCVs.filter(cv => {
        const searchableText = [
            cv.name,
            cv.title,
            ...(cv.skills || [])
        ].join(" ").toLowerCase();

        return searchableText.includes(query);
    });

    displayCVs(filteredCVs);
});

loadCVs();
