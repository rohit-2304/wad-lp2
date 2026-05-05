const products = [
    {img:"https://via.placeholder.com/80", name:"Wireless Headphones", price:"7999", desc:"Noise-cancelling headphones"},
    {img:"https://via.placeholder.com/80", name:"Smartwatch", price:"12999", desc:"Fitness smartwatch"},
    {img:"https://via.placeholder.com/80", name:"Gaming Mouse", price:"2499", desc:"Ergonomic mouse"},
    {img:"https://via.placeholder.com/80", name:"Laptop Stand", price:"1999", desc:"Adjustable stand"},
    {img:"https://via.placeholder.com/80", name:"Keyboard", price:"1499", desc:"Mechanical keyboard"},
    {img:"https://via.placeholder.com/80", name:"Monitor", price:"9999", desc:"24-inch display"},
    {img:"https://via.placeholder.com/80", name:"Speaker", price:"2999", desc:"Bluetooth speaker"},
    {img:"https://via.placeholder.com/80", name:"Power Bank", price:"999", desc:"10000mAh battery"},
    {img:"https://via.placeholder.com/80", name:"Router", price:"2499", desc:"WiFi router"},
    {img:"https://via.placeholder.com/80", name:"USB Hub", price:"799", desc:"Multi-port hub"},
    {img:"https://via.placeholder.com/80", name:"Tablet", price:"15999", desc:"Android tablet"},
    {img:"https://via.placeholder.com/80", name:"Camera", price:"25999", desc:"Digital camera"}
];

const rowsPerPage = 5;
let currentPage = 1;

function displayTable(page){
    let table = document.querySelector("#productTable tbody")
    table.innerHTML = "";

    let start = (page - 1) * rowsPerPage;
    let end = start + rowsPerPage;

    let pageItems = products.slice(start, end);
    pageItems.forEach(p => {
        let row = `<tr>
            <td><img src="${p.img}"></td>
            <td>${p.name}</td>
            <td>₹${p.price}</td>
            <td>${p.desc}</td>
        </tr>`;
        table.innerHTML += row;
    });
}

function setupPagination() {
    let pageCount = Math.ceil(products.length / rowsPerPage);
    let pagination = document.getElementById("pagination");

    pagination.innerHTML = "";

    for (let i = 1; i <= pageCount; i++) {
        let btn = document.createElement("button");
        btn.innerText = i;

        btn.onclick = () => {
            currentPage = i;
            displayTable(currentPage);
        };

        pagination.appendChild(btn);
    }
}

// Initial Load
displayTable(currentPage);
setupPagination();
