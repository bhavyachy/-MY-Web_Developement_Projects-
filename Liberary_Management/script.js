
// Get HTML Elements

const bookTitle = document.getElementById("bookTitle");
const bookAuthor = document.getElementById("bookAuthor");
const bookId = document.getElementById("bookId");
const bookQuantity = document.getElementById("bookQuantity");

const addBookButton = document.getElementById("addBookButton");
const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

// Load saved books

let books = [];

try {
    books = JSON.parse(localStorage.getItem("libraryBooks")) || [];
} catch (error) {
    books = [];
}

// Save books

function saveBooks() {
    localStorage.setItem("libraryBooks", JSON.stringify(books));
}

// Add Book

function addBook() {

    const title = bookTitle.value.trim();
    const author = bookAuthor.value.trim();
    const id = bookId.value.trim();
    const quantity = Number(bookQuantity.value);

    if (!title || !author || !id || bookQuantity.value === "") {
        alert("Please fill all fields!");
        return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter a valid quantity!");
        return;
    }

    const duplicate = books.some(book =>
        book.id.toLowerCase() === id.toLowerCase()
    );

    if (duplicate) {
        alert("Book ID already exists!");
        return;
    }

    books.push({
        id: id,
        title: title,
        author: author,
        quantity: quantity,
        issued: 0
    });

    saveBooks();

    bookTitle.value = "";
    bookAuthor.value = "";
    bookId.value = "";
    bookQuantity.value = "";

    displayBooks();
}

// Display Books

function displayBooks() {

    bookList.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchValue) ||
        book.author.toLowerCase().includes(searchValue) ||
        book.id.toLowerCase().includes(searchValue)
    );

    filteredBooks.forEach(book => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
        `;

        // Use textContent for book information
        row.cells[0].textContent = book.id;
        row.cells[1].textContent = book.title;
        row.cells[2].textContent = book.author;
        row.cells[3].textContent = book.quantity - book.issued;
        row.cells[4].textContent = book.issued;

        const actionCell = row.cells[5];

        // Issue Button

        const issueButton = document.createElement("button");
        issueButton.textContent = "Issue";
        issueButton.className = "issue-btn";
        issueButton.disabled = book.issued >= book.quantity;

        issueButton.addEventListener("click", function() {
            if (book.issued < book.quantity) {
                book.issued++;
                saveBooks();
                displayBooks();
            }
        });

        // Return Button

        const returnButton = document.createElement("button");
        returnButton.textContent = "Return";
        returnButton.className = "return-btn";
        returnButton.disabled = book.issued === 0;

        returnButton.addEventListener("click", function() {
            if (book.issued > 0) {
                book.issued--;
                saveBooks();
                displayBooks();
            }
        });

        // Delete Button

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            if (confirm("Are you sure you want to delete this book?")) {
                books = books.filter(item => item.id !== book.id);
                saveBooks();
                displayBooks();
            }
        });

        actionCell.appendChild(issueButton);
        actionCell.appendChild(returnButton);
        actionCell.appendChild(deleteButton);

        bookList.appendChild(row);
    });

    emptyMessage.style.display =
        filteredBooks.length === 0 ? "block" : "none";

    updateStats();
}

// Update Statistics

function updateStats() {

    let total = 0;
    let available = 0;
    let issued = 0;

    books.forEach(book => {
        total += book.quantity;
        available += book.quantity - book.issued;
        issued += book.issued;
    });

    document.getElementById("totalBooks").textContent = total;
    document.getElementById("availableBooks").textContent = available;
    document.getElementById("issuedBooks").textContent = issued;
}

// Button Events

addBookButton.addEventListener("click", addBook);

searchInput.addEventListener("input", displayBooks);

// Initial Display

displayBooks();

console.log("Library Management JavaScript Connected!");
