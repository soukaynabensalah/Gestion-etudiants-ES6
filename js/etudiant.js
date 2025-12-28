import { ENDPOINT } from "./constants.js";
export default class Etudiant {
  static MAX_NOTE = 20;
  constructor(name, age, note) {
    this.name = name;
    this.age = age;
    this.note = note;
  }

  getAge = () => new Date().getFullYear() - new Date(this.age).getFullYear();
  isAdmitted = () => this.note >= 10;

  static allEtudiants = async function () {
    const response = await fetch(ENDPOINT);
    const etudiants = await response.json();
    return etudiants;
  };

  addEtudiant = async function () {
    const response = await fetch(ENDPOINT, {
      method: "Post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: this.name,
        date: this.age,
        note: parseInt(this.note),
      }),
    });
    console.log(response);
    return response;
  };

  //DELETE
  static deleteEtudiant = async function (id) {
    const response = await fetch(`${ENDPOINT}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Erreur lors de la suppression");
    }

    const data = await response.json();
    console.log(data);
    return data;
  };
}
