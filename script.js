let bikes = [
  {
    name: "Yamaha R15",
    price: "₹1.8L",
    mileage: "45 km/l",
    img: "https://images.unsplash.com/photo-1609630875171-b1321377ee65"
  },
  {
    name: "KTM Duke 200",
    price: "₹2L",
    mileage: "35 km/l",
    img: "https://images.unsplash.com/photo-1615172282427-9a57ef2d142b"
  },
  {
    name: "Royal Enfield Classic 350",
    price: "₹2.2L",
    mileage: "40 km/l",
    img: "https://images.unsplash.com/photo-1625047509168-a7026f36de04"
  },
  {
    name: "Pulsar NS200",
    price: "₹1.6L",
    mileage: "38 km/l",
    img: "https://images.unsplash.com/photo-1580310614729-ccd69652491d"
  }
];

let selectedBike = "";

// Display bikes
function displayBikes(data) {
  let bikeDiv = document.getElementById("bikes");
  bikeDiv.innerHTML = "";

  data.forEach((bike, index) => {
    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${bike.img}">
      <h3>${bike.name}</h3>
      <p>Price: ${bike.price}</p>
      <p>Mileage: ${bike.mileage}</p>
      <button onclick="openForm(${index})">Book Now</button>
    `;

    bikeDiv.appendChild(card);
  });
}

// Open booking form
function openForm(index) {
  selectedBike = bikes[index].name;
  document.getElementById("formContainer").classList.remove("hidden");
}

// Confirm booking
function confirmBooking() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let payment = document.getElementById("payment").value;

  if (name === "" || phone === "") {
    alert("Please fill all details");
    return;
  }

  document.getElementById("message").innerText =
    `✅ ${name} booked ${selectedBike} via ${payment}`;

  document.getElementById("formContainer").classList.add("hidden");
}

// Search bikes
function searchBike() {
  let value = document.getElementById("search").value.toLowerCase();

  let filtered = bikes.filter(b =>
    b.name.toLowerCase().includes(value)
  );

  displayBikes(filtered);
}

// Initial load
displayBikes(bikes);