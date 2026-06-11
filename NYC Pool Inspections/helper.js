// get() returns the element using document.getElementById().
function get(id){
  return document.getElementById(id);
}

function showMap(lat,lon){
  let location = [lat, lon];
  if(!mapObj){
      mapObj = L.map("map");
  } 
  let map = mapObj.setView(location, 14);

  const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; <a href='http://www.openstreetmap.org/copyright'>OpenStreetMap</a>"
  }).addTo(map);

  let marker = L.marker(location).addTo(map);
}   

function card( info ){ 
  let build = `<div class="card fitted">
                  <h3>${info.inspection_type}</h3>
                  <hr>
                  <p>Location: ${info.address_st}</p>
                  <h5>${info.bo}</h5>`;
                  if(info.lat && info.long){
                    build += `<input type="button" value="Map" onclick="showMap(${info.lat}, ${info.long})">`;
                  }
    build +=    `</div>`;
  return build;
}