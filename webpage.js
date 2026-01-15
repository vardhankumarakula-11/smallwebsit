let container = document.getElementById('cont')
let cart = document.getElementById('cart')
let val = 0
let cartitems = []

const productsData = [
    {
        id: 1,
        name: "Laptop",
        img: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
        desc: "High performance laptop for work and gaming",
        price: 65000
    },
    {
        id: 2,
        name: "Smartphone",
        img: 'https://images.pexels.com/photos/50614/pexels-photo-50614.jpeg',
        desc: "Android smartphone with AMOLED display",
        price: 25000
    },
    {
        id: 3,
        name: "Headphones",
        img: 'https://images.pexels.com/photos/3945667/pexels-photo-3945667.jpeg',
        desc: "Noise cancelling wireless headphones",
        price: 4500
    },
    {
        id: 4,
        name: "Smart Watch",
        img: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg',
        desc: "Fitness tracking smart watch",
        price: 7000
    },
    {
        id: 5,
        name: "Keyboard",
        img: 'https://images.pexels.com/photos/1714205/pexels-photo-1714205.jpeg',
        desc: "Mechanical keyboard with backlight",
        price: 3200
    },
    {
        id: 6,
        name: "Mouse",
        img: 'https://images.pexels.com/photos/13870513/pexels-photo-13870513.jpeg',
        desc: "Wireless ergonomic mouse",
        price: 1200
    },
    {
        id: 7,
        name: "Monitor",
        img: 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg',
        desc: "24-inch Full HD LED monitor",
        price: 15000
    },
    {
        id: 8,
        name: "Speaker",
        img: 'https://images.pexels.com/photos/1706694/pexels-photo-1706694.jpeg',
        desc: "Bluetooth portable speaker",
        price: 2800
    },
    {
        id: 9,
        name: "Power Bank",
        img: 'https://images.pexels.com/photos/11031423/pexels-photo-11031423.png',
        desc: "10000mAh fast charging power bank",
        price: 1800
    },
    {
        id: 10,
        name: "USB Drive",
        img: 'https://images.pexels.com/photos/5474292/pexels-photo-5474292.jpeg',
        desc: "64GB high speed USB flash drive",
        price: 900
    }
];



function data(pro) {
    container.innerHTML = ""
    let cards = pro.map((value) => {
        return `<div id="card">
            <h1>${value.name}</h1>
            <img src="${value.img}" alt="">
            <p>${value.desc}</p>
            <mark>${value.price}</mark> <br><br>
            <button onclick='btn(${value.id})' > Add Cart </button>
            </div>`
    })
    container.innerHTML += cards.join('')
}



function btn(id) {

    let tempdata = productsData.find((item)=>item.id==id)
    alert(`${tempdata.name} is added `);
    cartitems.push(tempdata)
    bill()
    val += 1
    cart.innerHTML = val
}

data(productsData)

function searchData() {

    let search = document.getElementById('search').value.toLowerCase()
    let items = productsData.filter((item) => item.name.toLowerCase().includes(search))
    data(items)

}

function bill(){
    let sum = cartitems.reduce((acc,value)=>acc+value.price,0)
    document.getElementById("bill").innerHTML = sum
}

function logout(){
    window.location.href='loginpage.html'
}