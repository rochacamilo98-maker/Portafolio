const technologyIcons = {
    JavaScript: "javascript",
    Python: "python",
    HTML: "html5",
    CSS: "css3",
    Java: "java",
    TypeScript: "typescript",
    PHP: "php",
    C: "c",
    "C++": "cplusplus",
    "C#": "csharp",
    Ruby: "ruby",
    Go: "go",
    Rust: "rust",
    Swift: "swift",
    Kotlin: "kotlin"
};

function renderTechnologies(languages, container) {
    container.innerHTML = "";

    const availableTechnologies = Object.keys(languages)
        .filter(language => technologyIcons[language])
        .slice(0, 3);

    availableTechnologies.forEach(language => {
        const iconName = technologyIcons[language];

        const icon = document.createElement("img");
        icon.src = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${iconName}/${iconName}-original.svg`;
        icon.alt = language;
        icon.title = language;

        container.appendChild(icon);
    });

    container.style.display = availableTechnologies.length
        ? "flex"
        : "none";
}

function createProjectCard(repository, languages) {
    const card = document.createElement("div");
    card.classList.add("project-card");

    card.innerHTML = `
        <div class="project-image">
            <img src="" alt="Vista previa del proyecto">
        </div>

        <div class="project-content">
            <h3></h3>
            <p></p>

            <div class="project-technologies"></div>

            <a href="" target="_blank" rel="noopener noreferrer" class="project-link">
                <img src="../assets/imagenes/explorador.png" alt="Explorar repositorio">
            </a>
        </div>
    `;

    card.querySelector("h3").textContent = repository.name;
const projectImage = card.querySelector(".project-image img");

projectImage.src =
    `https://raw.githubusercontent.com/${repository.full_name}/main/assets/preview.png`;
    card.querySelector("p").textContent =
        repository.description || "Sin descripción disponible.";

    const link = card.querySelector("a");
    link.href = repository.html_url;

    const technologies = card.querySelector(".project-technologies");

    renderTechnologies(languages, technologies);

    return card;
}

async function loadProjects() {
    const inventory = document.getElementById("projectInventory");

    inventory.innerHTML = "";

    const repositories = await getRepositories();

    for (const repository of repositories) {

        // Obtener los lenguajes del repositorio
        const languages = await getRepositoryLanguages(repository);

        // Crear la ficha
        const card = createProjectCard(repository, languages);

        // Insertarla en el inventario
        inventory.appendChild(card);
    }
}

const githubUsername = "rochacamilo98-maker";

async function getRepositories() {
    try {
        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos?type=owner&sort=updated&per_page=100`
        );

        if (!response.ok) {
            throw new Error("No se pudieron obtener los repositorios");
        }

        const repositories = await response.json();

        console.log("Repositorios obtenidos:", repositories);

        return repositories;

    } catch (error) {
        console.error("Error al consultar GitHub:", error);
        return [];
    }
}

async function getRepositoryLanguages(repository) {
    try {
        const response = await fetch(repository.languages_url);

        if (!response.ok) {
            throw new Error("No se pudieron obtener los lenguajes");
        }

        return await response.json();

    } catch (error) {
        console.error(`Error en ${repository.name}:`, error);
        return {};
    }
}

async function testGitHubConnection() {
    const repositories = await getRepositories();

    for (const repository of repositories) {
        const languages = await getRepositoryLanguages(repository);

        console.log({
            nombre: repository.name,
            lenguajes: languages
        });
    }
}

testGitHubConnection();


const treasureChest = document.getElementById("treasureChest");

const totalFrames = 62;
const frameDuration = 50;

let currentFrame = 1;
let animationInterval;
let isAnimating = false;

// Preparar los fotogramas
const frames = [];

for (let i = 1; i <= totalFrames; i++) {
    const frame = new Image();

    const number = String(i).padStart(3, "0");

    frame.src = `../assets/imagenes/cofre/frame-${number}.png`;

    frames.push(frame);
}

// Iniciar animación al hacer clic
treasureChest.addEventListener("click", () => {

    if (isAnimating) return;

    isAnimating = true;
    currentFrame = 1;

    animationInterval = setInterval(() => {

        currentFrame++;

        if (currentFrame > totalFrames) {
            clearInterval(animationInterval);

            treasureChest.classList.add("disappear");

            setTimeout(() => {
                document
                .getElementById("projectInventory")
                .classList.add("visible");
            }, 600);

            return;
        }

        treasureChest.src = frames[currentFrame - 1].src;

    }, frameDuration);

});

loadProjects();