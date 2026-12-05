
const projects = [
    {
        color: "blue",
        icon: "📚",
        title: "Learn and Grow",
        description: "A learning-focused website project designed to support knowledge and personal growth.",
        tags: ["PHP", "CSS", "JavaScript" ,"MySQL"],
        highlight: " Building a learning-focused web experience",
        codeUrl: "https://github.com/Aysha-AlAbri/Learn-and-grow",
        demoUrl: ""
    },

    {
        color: "purple",
        icon: "💄",
        title: "Glamour",
        description: "A website project focused on presenting a beauty and fashion experience.",
        tags: [" Flutter", "Dart", "Firebase" ],
        highlight: "Creating an attractive website design",
        codeUrl: "https://github.com/Aysha-AlAbri/project-Glamour",
        demoUrl: ""
    },

    {
        color: "orange",
        icon: "🌦️",
        title: "Weather Project",
        description: "A front-end practice project related to building a weather website interface.",
        tags: ["HTML", "CSS"],
        highlight: "Practicing front-end development",
        codeUrl: "https://github.com/Aysha-AlAbri/Practice-8.1",
        demoUrl: ""
    },

    {
        color: "green",
        icon: "🏞️",
        title: "Wadi Trip",
        description: "A travel-themed website project inspired by exploring destinations and trips.",
        tags: ["HTML", "CSS", "JavaScript"],
        highlight: "Designing a travel-themed web experience",
        codeUrl: "https://github.com/Aysha-AlAbri/wadi-trip",
        demoUrl: ""
    }
];


const template = document.querySelector("#project-card");
const grid = document.querySelector("#projects");

projects.forEach((project) => {

    const card = template.content.cloneNode(true);

    card.querySelector(".banner").classList.add(project.color);
    card.querySelector(".icon").textContent = project.icon;
    card.querySelector("h3").textContent = project.title;
    card.querySelector(".description").textContent = project.description;
    const tagsContainer = card.querySelector(".tags");

    project.tags.forEach((tag) => {

        const span = document.createElement("span");
        span.classList.add("tag");
        span.textContent = tag;
        tagsContainer.append(span);

    });


    card.querySelector(".highlight").textContent =
        project.highlight;


    card.querySelector(".code").href = project.codeUrl;

    const demoLink = card.querySelector(".demo");

    if (project.demoUrl) {
        demoLink.href = project.demoUrl;
    } else {
        demoLink.remove();
    }


    grid.append(card);

});
