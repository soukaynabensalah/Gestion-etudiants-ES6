import Etudiant from "./etudiant.js";

let filterBySettings = {
  column: "note",
  desc: true,
};
const displayEtudiants = async function () {
  return Etudiant.allEtudiants().then(function (response) {
    response.sort((a, b) => {
      const isNumber = typeof a[filterBySettings.column] === "number";

      //Sort Numbers
      if (isNumber) {
        if (filterBySettings.desc) {
          return b[filterBySettings.column]-a[filterBySettings.column];
        }
        return a[filterBySettings.column]-b[filterBySettings.column];
      }

      //Sort Strings
      if (filterBySettings.desc) {
        return b[filterBySettings.column].localeCompare(
          a[filterBySettings.column]
        );
      }
      return a[filterBySettings.column].localeCompare(
        b[filterBySettings.column]
      );
    });
    return response.map((data) => {
      const { id, name, date, note } = data;
      const etudiant = new Etudiant(name, date, note);
      return `<tr>
                <td>${id}</td>
                <td>${etudiant.name}</td>
                <td>${etudiant.getAge()} ans </td>
                <td><span class="badge rounded-pill ${etudiant.isAdmitted() ? "text-bg-success" : "text-bg-danger"}">${etudiant.note} / ${Etudiant.MAX_NOTE}</span> </td>
                <td><button class="btn btn-danger btn-sm deleteBtn" data-id="${id}"> Supprimer </button></td>
            </tr>`;
    });
  });
};

const addEtudiant = (event) => {
  event.preventDefault();
  const [name, date, note] = document.querySelectorAll("#nom, #date, #note");
  const etudiant = new Etudiant(name.value, date.value, note.value);
  etudiant.addEtudiant();

  renderEtudiants();
};

const renderEtudiants = function () {
  const body = document.querySelector(".liste-etudiants");
  displayEtudiants().then((data) => {
    body.innerHTML = data.join(" ");
    init();
  });
};

window.deleteEtudiant = async (id) => {
  await Etudiant.deleteEtudiant(id);
  renderEtudiants();
};

const init = function () {
  const refreshBtn = document.querySelector("#refresh");
  const addBtn = document.querySelector("#addBtn");
  const deleteBtn = document.querySelectorAll(".deleteBtn");
  refreshBtn.addEventListener("click", () => {
    renderEtudiants();
  });
  addBtn.addEventListener("click", (event) => {
    addEtudiant(event);
  });
  deleteBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
      window.deleteEtudiant(btn.dataset.id);
    });
  });
};

window.renderSort = (column) => {
    if(filterBySettings.column == column) {
        const element = document.querySelector('.sort-'+column)
        console.log(element.innerHTML += `<button class="btn" >${filterBySettings.desc?'&darr;':'&uarr;'}</button>`)
    }
}
renderSort('id')
renderSort('name')
renderSort('date')
renderSort('note')
renderEtudiants();
