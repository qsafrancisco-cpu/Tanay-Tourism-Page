
// Import Leaflet
import * as L from 'leaflet';

// Map Information

const map = L.map('map').setView([14.4975, 121.2868], 13);

// OpenStreetMap Tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);


// Destination Information

const destinations = {

    townProper: {
        name: "Tanay Town Proper",
        location: "Tanay, Rizal, Philippines",
        description: "The historic town center of Tanay, featuring local establishments, civic landmarks, and access to the surrounding communities.",
        image: "images/tanay-town.jpg",
        activities: ["Sightseeing", "Food trips", "Exploring local establishments"],
        coordinates: [14.4972, 121.2864]
    },

    daranak: {
        name: "Daranak Falls",
        location: "Barangay Sampaloc, Tanay, Rizal",
        description: "A popular natural attraction known for its cascading waterfall and refreshing natural surroundings at the foothills of the Sierra Madre.",
        image: "images/daranak.jpg",
        activities: ["Swimming", "Sightseeing", "Photography"],
        coordinates: [14.5431, 121.3111]
    },

    calinawan: {
        name: "Calinawan Cave",
        location: "Barangay Tandang Kutyo, Tanay, Rizal",
        description: "A limestone cave system featuring interesting rock formations, chambers, and passages that visitors can explore.",
        image: "images/calinawan.jpg",
        activities: ["Cave exploration", "Hiking", "Photography"],
        coordinates: [14.54268, 121.31743]
    },

    regina: {
        name: "Regina Rica",
        location: "Sitio Aguho, Sampaloc, Tanay, Rizal",
        description: "Regina RICA, or Regina Rosarii Institute of Contemplation in Asia, is a Marian pilgrimage and retreat destination surrounded by nature.",
        image: "images/regina.jpg",
        activities: ["Sightseeing", "Pilgrimage", "Photography"],
        coordinates: [14.5349, 121.3737]
    },

    treasure: {
        name: "Treasure Mountain",
        location: "Sitio Maysawa, Barangay Cuyambay, Tanay, Rizal",
        description: "A mountain campsite and scenic viewpoint known for its sea of clouds and panoramic views of the Sierra Madre mountain range.",
        image: "images/treasure.jpg",
        activities: ["Camping", "Sightseeing", "Photography"],
        coordinates: [14.5990, 121.3655]
    },

    daraitan: {
        name: "Mount Daraitan and Tinipak River",
        location: "Barangay Daraitan, Tanay, Rizal",
        description: "A popular outdoor destination featuring the rugged trails of Mount Daraitan and the beautiful rock formations and clear waters of Tinipak River.",
        image: "images/daraitan.jpg",
        activities: ["Mountain hiking", "River exploration", "Photography"],
        coordinates: [14.6028, 121.4319]
    }

};


// Destination Markers

const markers = {};

Object.keys(destinations).forEach(function (key) {

    const destination = destinations[key];

    const marker = L.marker(destination.coordinates).addTo(map);

    marker.bindPopup(`<b>${destination.name}</b>`);

    marker.on('click', function () {
        showDestination(key);
    });

    markers[key] = marker;

});


// Displays Destination Information

function showDestination(key) {

    const destination = destinations[key];

    // Update destination name
    document.getElementById('destinationName').textContent =
        destination.name;

    // Update location
    document.getElementById('destinationLocation').textContent =
        destination.location;

    // Update description
    document.getElementById('destinationDescription').textContent =
        destination.description;

    // Update photograph
    const image = document.getElementById('destinationImage');

    image.hidden = true;
    image.alt = destination.name;

    image.onload = function () {
        image.hidden = false;
    };

    image.onerror = function () {
        image.hidden = true;
    };

    image.src = destination.image;

    // Update activities
    const activitiesList =
        document.getElementById('destinationActivities');

    activitiesList.innerHTML = '';

    destination.activities.forEach(function (activity) {

        const listItem = document.createElement('li');

        listItem.textContent = activity;

        activitiesList.appendChild(listItem);

    });

    // Update Google Maps directions
    const directionsLink =
        document.getElementById('directionsLink');

    const lat = destination.coordinates[0];
    const lng = destination.coordinates[1];

    directionsLink.href =
        `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

    directionsLink.hidden = false;

    // Update selected destination text
    document.getElementById('selectedDestination').textContent =
        `You selected: ${destination.name}`;

    // Zoom into selected marker
    map.setView(destination.coordinates, 16);

}


// Destination Buttons

const destinationButtons = {

    townProperBtn: 'townProper',
    daranakBtn: 'daranak',
    calinawanBtn: 'calinawan',
    reginaBtn: 'regina',
    treasureBtn: 'treasure',
    daraitanBtn: 'daraitan'

};

Object.keys(destinationButtons).forEach(function (buttonId) {

    document.getElementById(buttonId).addEventListener('click', function () {

        const key = destinationButtons[buttonId];

        showDestination(key);

        markers[key].openPopup();

    });

});


// Reset Map Button

const touristBounds = L.latLngBounds(
    Object.values(markers).map(function (marker) {
        return marker.getLatLng();
    })
);

function resetMap() {

    map.fitBounds(touristBounds);

}

document.getElementById('resetMap').addEventListener('click', resetMap);


// Map Coordinates

map.on('click', function (e) {

    const lat = e.latlng.lat.toFixed(4);
    const lng = e.latlng.lng.toFixed(4);

    document.getElementById('mapCoordinates').textContent =
        `Selected Location: ${lat}, ${lng}`;

});
