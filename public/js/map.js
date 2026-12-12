mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: "map",
    // style: "mapbox://styles/mapbox/street-v12",
    center: listing.geometry.coordinates,
    zoom: 8
});

const marker1 = new mapboxgl.Marker({ color: "red" })
    .setLngLat(listing.geometry.coordinates)
    .setPopup(
        new mapboxgl.Popup({ offset: 25 }).setHTML(
            `<h4>${listing.location}</h4><p>Exact location will be provided after booking</p>`
        )
    )
    .addTo(map);


// mapboxgl.accessToken = mapToken;

// const rawCoords = listing.geometry && listing.geometry.coordinates;
// const hasValidCoords =
//   Array.isArray(rawCoords) &&
//   rawCoords.length === 2 &&
//   typeof rawCoords[0] === "number" &&
//   typeof rawCoords[1] === "number";

// const coords = hasValidCoords ? rawCoords : [78.4867, 17.385];

// const map = new mapboxgl.Map({
//   container: "map",
//   center: coords,
//   zoom: 8
// });

// const marker1 = new mapboxgl.Marker({ color: "blue" })
//   .setLngLat(coords)
//   .setPopup(
//     new mapboxgl.Popup({ offset: 25 }).setHTML(
//       `<h4>${listing.location || "Location"}</h4><p>Exact location will be provided after booking</p>`
//     )
//   )
//   .addTo(map);