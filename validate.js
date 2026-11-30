
const fs = require("fs");
const path = require("path");

const cvsDir = __dirname;

const files = fs.readdirSync(cvsDir).filter(file =>
    file.endsWith(".json") &&
    file !== "template.json" &&
    file !== "list.json" &&
    file !== "package.json" &&
    file !== "package-lock.json"
);

let valid = true;

for (const file of files) {
    const filePath = path.join(cvsDir, file);

    try {
        const cv = JSON.parse(fs.readFileSync(filePath, "utf8"));

        const required = [
            "name",
            "title",
            "education",
            "experiences",
            "projects",
            "skills"
        ];

        for (const field of required) {
            if (!(field in cv)) {
                throw new Error(`Missing field: ${field}`);
            }
        }

        if (
            !cv.name ||
            !cv.title ||
            !Array.isArray(cv.education) ||
            !Array.isArray(cv.experiences) ||
            !Array.isArray(cv.projects) ||
            !Array.isArray(cv.skills)
        ) {
            throw new Error("Invalid CV structure");
        }

        console.log(`VALID: ${file}`);

    } catch (error) {
        console.error(`ERROR in ${file}: ${error.message}`);
        valid = false;
    }
}

if (!valid) {
    process.exit(1);
}

fs.writeFileSync(
    path.join(cvsDir, "list.json"),
    JSON.stringify(files, null, 2)
);

console.log("All CV files are valid!");
