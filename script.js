const addBtn = document.getElementById("addBtn")
const notesContainer = document.getElementById("notes")

function getNotes() {
    return JSON.parse(localStorage.getItem("notes") || "[]")
}

function saveNotes(notes) {
    localStorage.setItem("notes", JSON.stringify(notes))
}

function displayNotes() {

    notesContainer.innerHTML = ""

    const notes = getNotes()

    notes.forEach((note, index) => {

        const div = document.createElement("div")
        div.className = "note"

        div.innerHTML = `
        <span class="delete">X</span>
        <textarea>${note}</textarea>
        `

        const textarea = div.querySelector("textarea")
        const del = div.querySelector(".delete")

        textarea.addEventListener("change", () => {
            notes[index] = textarea.value
            saveNotes(notes)
        })

        del.addEventListener("click", () => {
            notes.splice(index, 1)
            saveNotes(notes)
            displayNotes()
        })

        notesContainer.appendChild(div)

    })

}

addBtn.addEventListener("click", () => {

    const notes = getNotes()
    notes.push("")
    saveNotes(notes)
    displayNotes()

})

displayNotes()