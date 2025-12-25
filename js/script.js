const queryType = document.getElementById("queryType");
const projectType = document.getElementById("projectType");

queryType.addEventListener("change", function () {
  if (this.value === "projects") {
    projectType.classList.remove("hidden");
  } else {
    projectType.classList.add("hidden");
    projectType.value = "";
  }
});
