
async function loadCVs() {
    const container = document.getElementById("cv-container");

    try {
        const response = await fetch("cvs/list.json");

        if (!response.ok) {
            throw new Error("Cannot load CV list");
        }

        const files = await response.json();

        for (const file of files) {
            const result = await fetch(`cvs/${file}`);
            const cv = await result.json();

            const card = document.createElement("article");
            card.className = "card";

            const name = document.createElement("h3");
            name.textContent = cv.name;

            const title = document.createElement("p");
            title.textContent = cv.title;

            const education = document.createElement("h4");
            education.textContent = "Education";

            const educationList = document.createElement("ul");

            cv.education.forEach(item => {
                const li = document.createElement("li");
                li.textContent = `${item.degree} - ${item.institution}`;
                educationList.appendChild(li);
            });

            const experiences = document.createElement("h4");
            experiences.textContent = "Experience";

            const experienceList = document.createElement("ul");

            cv.experiences.forEach(item => {
                const li = document.createElement("li");
                li.textContent = `${item.position} - ${item.company}`;
                experienceList.appendChild(li);
            });

            const projects = document.createElement("h4");
            projects.textContent = "Projects";

            const projectList = document.createElement("ul");

            cv.projects.forEach(item => {
                const li = document.createElement("li");
                li.textContent = item.name;
                projectList.appendChild(li);
            });

            const skills = document.createElement("p");
            skills.textContent = "Skills: " + cv.skills.join(", ");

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
        }

    } catch (error) {
        container.textContent = "Unable to load CVs.";
        console.error(error);
    }
}

loadCVs();