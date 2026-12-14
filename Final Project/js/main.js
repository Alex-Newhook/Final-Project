//Finding out what page we're on and storing it in page 
const page = document.body.dataset.page;
//Creating the metadata for each page 
const pageMeta = {
    home: {
        title: "Home",
        description: "Tour our home page.",
    },
    about: {
        title: "About Us",
        description: "Learn about The Mood Ring Shop.",
    },
    shop: {
        title: "Shop",
        description: "Shop our page ",
    },
    contact: {
        title: "Contact",
        description: "Contact us.",
    },
    form: {
        title: "Contact Form",
        description: "Contact form.",
    },
    product1: {
        title: "Classic Ring",
        description: "Classic mood ring product page."
    },
    product2: {
        title: "Heart Ring",
        description: "Heart mood ring product page."
    },
    product3: {
        title: "Dinosaur Ring",
        description: "Dinosaur mood ring product page."
    },
    submission: {
        title: "Submission Received",
        description: "Submission Received"
    }
    
};
//Gives each page their assigned metadata
const meta = pageMeta[page];
//Creating and adding the metadata
renderHead(createMetadata(meta.title, meta.description));
//Creates and displays header
render("#global-header", createHeader(page));
//Creates and displays footer
render("#global-footer", createFooter(siteName));
//Used an event listener to display a confirmation message when the Add to cart button is clicked. This acts as my interactive JS to enhance user experience.
const element = document.getElementById("addToCart");
element.addEventListener("click", function() {
    document.getElementById("cartMessage").innerHTML = "Mood Ring added to cart!";
});