const carsDataset = [
    {
        name: "SF90 Stradale",
        brand: "ferrari",
        hp: "986 HP",
        topSpeed: "340 km/h",
        image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800"
    },
    {
        name: "812 Competizione",
        brand: "ferrari",
        hp: "819 HP",
        topSpeed: "340 km/h",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800"
    },
    {
        name: "911 GT3 RS",
        brand: "porsche",
        hp: "518 HP",
        topSpeed: "296 km/h",
        image:"https://www.edmunds.com/assets/m/cs/bltd71737efb928a068/6584fe1733550e3395d5b071/2024_porsche_911st_action_1_1600.jpg"
    },
    {
        name: "Taycan Turbo S",
        brand: "porsche",
        hp: "750 HP",
        topSpeed: "260 km/h",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUIGjblgs0E9LOQltzL8TLUMO4c26diuvIrGusjL_hZbCgAakB8hwrgu0&s=10"
    },
    {
        name: "Revuelto",
        brand: "lamborghini",
        hp: "1001 HP",
        topSpeed: "350 km/h",
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800"
    },
    {
        name: "Huracán Tecnica",
        brand: "lamborghini",
        hp: "631 HP",
        topSpeed: "325 km/h",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=800"
    }
];

// DOM elements setup
const showroomGrid = document.getElementById('showroom-grid');
const filterButtons = document.querySelectorAll('.filter-btn');

// Function to dynamically compile and inject HTML markup for car elements
function displayCars(carsArray) {
    showroomGrid.innerHTML = ''; // Wipe existing items out of grid container

    if(carsArray.length === 0) {
        showroomGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #666;">No cars matched selection criteria.</p>`;
        return;
    }

    carsArray.forEach(car => {
        const carCardHtml = `
            <div class="car-card" data-brand="${car.brand}">
                <div class="car-img-wrapper">
                    <img src="${car.image}" alt="${car.name}">
                </div>
                <div class="car-details">
                    <div class="car-brand">${car.brand}</div>
                    <h3 class="car-name">${car.name}</h3>
                    <div class="car-specs">
                        <div class="spec-item">
                            <span>Power</span>
                            <strong>${car.hp}</strong>
                        </div>
                        <div class="spec-item">
                            <span>V-Max</span>
                            <strong>${car.topSpeed}</strong>
                        </div>
                    </div>
                </div>
            </div>
        `;
        showroomGrid.insertAdjacentHTML('beforeend', carCardHtml);
    });
}

// Event handlers setup for UI sorting system
filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Toggle structural active styling states across menu elements
        filterButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        // Extract criteria property from the selected button markup attributes
        const selectedBrand = e.target.getAttribute('data-filter');

        if (selectedBrand === 'all') {
            displayCars(carsDataset); // Show full data payload
        } else {
            // Apply filtering evaluation to structural array array elements
            const filteredFleet = carsDataset.filter(car => car.brand === selectedBrand);
            displayCars(filteredFleet);
        }
    });
});

// Primary operational load sequence rendering out initial fleet profiles
document.addEventListener('DOMContentLoaded', () => {
    displayCars(carsDataset);
});