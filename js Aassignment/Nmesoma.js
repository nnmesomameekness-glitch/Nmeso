// Contact Book
let contacts = [];

// Function to add a new contact
function addContact(name, phone, email) {
    let contact = {
        name: name,
        phone: phone,
        email: email
    };

    contacts.push(contact);
    console.log(`${name} has been added.`);
}

// Function to search for a contact by name
function searchContact(name) {
    let contact = contacts.find(
        person => person.name.toLowerCase() === name.toLowerCase()
    );

    if (contact) {
        console.log("Contact Found:");
        console.log("Name:", contact.name);
        console.log("Phone:", contact.phone);
        console.log("Email:", contact.email);
    } else {
        console.log("Contact not found.");
    }
}

// Function to list all contacts alphabetically
function listContacts() {
    contacts.sort((a, b) => a.name.localeCompare(b.name));

    console.log("All Contacts:");
    contacts.forEach(contact => {
        console.log(
            `Name: ${contact.name}, Phone: ${contact.phone}, Email: ${contact.email}`
        );
    });
}

// Add at least 5 contacts
addContact("John Doe", "08031234567", "john@gmail.com");
addContact("Mary James", "08123456789", "mary@gmail.com");
addContact("Peter Obi", "07012345678", "peter@gmail.com");
addContact("Ada Grace", "09087654321", "ada@gmail.com");
addContact("Samuel David", "08099887766", "samuel@gmail.com");

// Demonstrate all functions
console.log("\n--- Contact List ---");
listContacts();

console.log("\n--- Search Result ---");
searchContact("Mary James");