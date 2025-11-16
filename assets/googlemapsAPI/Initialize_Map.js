const Irago_fishing_Port = { lat: 34.58564971061775, lng: 137.023921463482 };
const center = { lat: 34.769206126197176, lng: 137.3916485203737 };
const Akabane_fishing_Port = {lat:34.60744670842921, lng: 137.19003837720453};
const HamanaLake_fishing_Port = {lat:34.69312463577386, lng: 137.58269366055953};
const Omaezaki_fishing_Port = {lat:34.632890111312754, lng: 138.19975113347743 };

function Initialize_Map() {
  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 11,
    center,
    mapId: "c81e60aadf73556dfcda8ab5",
  });
  for (const property of properties) {
    const advancedMarkerElement = new google.maps.AdvancedMarkerElement({
      map,
      content: buildContent(property),
      position: property.position,
      title: property.description,
    });
    advancedMarkerElement.addListener("click", () => {
      toggleHighlight(advancedMarkerElement, property);
    });
  }
  function toggleHighlight(markerView, property) {
    if (markerView.content.classList.contains("highlight")) {
        markerView.content.classList.remove("highlight");
        markerView.zIndex = null;
    }
    else {
        markerView.content.classList.add("highlight");
        markerView.zIndex = 1;
    }
}
  // 通常マーカー（AdvancedMarker）
  const Irago_fishing_Port_marker = new google.maps.marker.AdvancedMarkerElement({
    map: map,
    position: Irago_fishing_Port,
    title: "Irago fishing Port",
  });
  const Akabane_fishing_Port_marker = new google.maps.marker.AdvancedMarkerElement({
    map: map,
    position: Akabane_fishing_Port,
    title: "Akabane fishing Port",
  });
  const HamanaLake_fishing_Port_marker = new google.maps.marker.AdvancedMarkerElement({
    map: map,
    position: HamanaLake_fishing_Port,
    title: "HamanaLake fishing Port",
  });
  const Omaezaki_fishing_Port_marker = new google.maps.marker.AdvancedMarkerElement({
    map: map,
    position: Omaezaki_fishing_Port,
    title: "Omaezaki fishing Port",
  });
}
