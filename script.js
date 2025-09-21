// Main array
let array = [
    { sr: 1, name: "Math" },
    { sr: 2, name: "Science" },
    { sr: 3, name: "English" }
];

// Display books
function displayBooks() {
    const booklist = document.getElementById("book-list");
    booklist.innerHTML = "";
    for (let i = 0; i < array.length; i++) {
        booklist.innerHTML += `<div>${array[i].sr}. ${array[i].name}</div>`;
    }
}
displayBooks();

// Search books
function arraysearch() {
    let searchValue = document.getElementById("search").value.toLowerCase();
    for (let i = 0; i < array.length; i++) {
        if (searchValue === array[i].name.toLowerCase()) {
            document.getElementById("result").innerHTML = "Book Found";
            return;
        }
    }
    document.getElementById("result").innerHTML = "Book Not Found";
}

// Add new book
function addBooks() {
    let name = document.getElementById("bookName").value;
    if (name) {
        let newBook = { sr: array.length + 1, name: name };
        array.push(newBook);
        displayBooks();
    }
}

// Add new book to the start
function addBooksToStart() {
    let name = document.getElementById("bookName").value;
    if (name) {
        let newBook = { sr: 1, name: name };
        array.unshift(newBook);
        updateSr();
        displayBooks();
    }
}

// Pop
function popfunc() {
    array.pop();
    updateSr();
    displayBooks();
}

// Shift
function shiftfunc() {
    array.shift();
    updateSr();
    displayBooks();
}

// Splice
function splicefunc() {
    const add = parseInt(document.getElementById("spliceadd").value);
    const remove = parseInt(document.getElementById("spliceremove").value);
    const value = document.getElementById("splicereplace").value;
    if (value) {
        array.splice(add, remove, { sr: add + 1, name: value });
    } else {
        array.splice(add, remove);
    }
    updateSr();
    displayBooks();
}

// Sort
function sortBooks() {
    array.sort((a, b) => a.name.localeCompare(b.name));
    updateSr();
    displayBooks();
}

// Merge Arrays (concat)
function mergeArrays() {
    let newArrivals = [
        { sr: 1, name: "History" },
        { sr: 2, name: "Geography" }
    ];
    array = array.concat(newArrivals);
    updateSr();
    displayBooks();
}

// CopyWithin
function copyWithinFunc() {
    array.copyWithin(1, 0, 1);
    updateSr();
    displayBooks();
}

// Nested array
function nestedArray() {
    let categories = [["Art", "Music"], ["Physics", "Chemistry"]];
    let addArray = categories.flat();
    document.getElementById("resultarray").innerHTML = "Nasted: " + addArray.join(", ");
}

// Slice
function sliceBooks() {
    let sliced = array.slice(0, 2);
    let names = sliced.map(book => book.name);
    document.getElementById("resultarray").innerHTML = "Sliced (first 2): " + names.join(", ");
}

// toString & join
function showString() {
    let names = array.map(book => book.name);
    document.getElementById("resultarray").innerHTML =
        "toString: " + names.toString() + "<br>Join with - : " + names.join(" - ");
}

// Length
function showLength() {
    document.getElementById("resultarray").innerHTML = "Total Books: " + array.length;
}

// Update book directly button
function updateBook() {
    if (array.length > 0) {
        array[0].name = "Updated Book";
        displayBooks();
    }
}

// forEach button
function displayWithForEach() {
    let text = "";
    array.forEach((book, index) => {
        text += (index + 1) + ". " + book.name + "<br>";
    });
    document.getElementById("resultarray").innerHTML = text;
}

// Update sr numbers
function updateSr() {
    for (let i = 0; i < array.length; i++) {
        array[i].sr = i + 1;
    }
}




// Student names and marks arrays
let students = ["Rahul", "Priya", "Aman", "Rahul", "Neha"];
let marks = [25, 35, 45, 60, 75];

function Results() {
    let result = "";

    let Rahul = students.indexOf("Rahul");
    result += "First Rahul is at index: " + Rahul + "<br>";

    let lastRahul = students.lastIndexOf("Rahul");
    result += "Last Rahul is at index: " + lastRahul + "<br>";

    let Neha = students.includes("Neha");
    result += "Neha is enrolled: " + Neha + "<br>";

    let firstPass = marks.find(m => m > 40);
    result += "First passing marks: " + firstPass + "<br>";

    let firstPassIndex = marks.findIndex(m => m > 40);
    result += "First passing student index: " + firstPassIndex + "<br>";

    let lastAbove50 = marks.findLast(m => m > 50);
    result += "Last student scoring above 50: " + lastAbove50 + "<br>";

    let lastPassIndex = marks.findLastIndex(m => m > 40);
    result += "Last passing student index: " + lastPassIndex + "<br>";

    document.getElementById("output").innerHTML = result;
}
