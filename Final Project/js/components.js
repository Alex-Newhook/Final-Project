//Storing the site name
const siteName = "The Mood Ring Shop";
//Stores the nav links for each page
const navLinks = [
    {label: "Home", href: "home.html", page: "home"},
    {label: "About", href: "about.html", page: "about"},
    {label: "Shop", href: "products.html", page: "products"},
    {label: "Contact", href: "contact.html", page: "contact"},
];
//Makes text safe to sit inside an HTML attribute
function escapeAttribute(text){
  return String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}
//Creating the metadata for each page
function createMetadata(title, description, robots = "index, nofollow") {
    const fullTitle = `${title} | ${siteName}`;

    return `
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="robots" content="${escapeAttribute(robots)}">
        <meta name="description" content="${escapeAttribute(description)}">
        <title>${escapeAttribute(fullTitle)}</title>
    `;
}
//Creating the header  based on the current page and array 
function createHeader(currentPage) {
const links = navLinks
    .map((link) => {
        const current = link.page === currentPage ? 'aria-current="page"': "";
        return `<li><a href="${link.href}" ${current}>${link.label}</a></li>`;
        })
        .join("");
    return `
        <a class="logo" href="home.html">${siteName}</a>
        <nav>
            <menu>
                ${links}
            </menu>
        </nav>
    `;
}
//Creating footer and adding the curernt year
function createFooter(name, year = new Date().getFullYear()) {
    return `
        <p>&copy; ${year} ${name}. All rights reserved.</p>
    `;
}
//Places the HTML in the correct web page 
function render(selector, html) {

    const element = document.querySelector(selector);

    if (element === null) {
        console.log("Could not find " + selector + " on this page.");
        return;
    }

    element.innerHTML = html;
}
//Adds the metadata to head 
function renderHead(html) {
    document.head.insertAdjacentHTML("afterbegin", html);
}
