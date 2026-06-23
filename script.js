const button = document.getElementById("showRoadmap");
const roadmap = document.getElementById("roadmap");

button.addEventListener("click", () => {
    roadmap.classList.toggle("hidden");
});