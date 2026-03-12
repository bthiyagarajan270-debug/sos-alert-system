function sendSOS(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(showPosition);

}else{

alert("Geolocation not supported");

}

}

function showPosition(position){

let lat = position.coords.latitude;
let lon = position.coords.longitude;

let locationLink = "https://www.google.com/maps?q=" + lat + "," + lon;

document.getElementById("location").innerHTML =
"Latitude: " + lat +
"<br>Longitude: " + lon +
"<br><a href='"+locationLink+"' target='_blank'>Open in Google Maps</a>";

sendWhatsApp(lat,lon,locationLink);

}

function sendWhatsApp(lat,lon,link){

let phone = "919360723887"; // change to your number

let message = "🚨 EMERGENCY SOS ALERT!%0A" +
"Location:%0A" +
"Latitude: "+lat+"%0A" +
"Longitude: "+lon+"%0A" +
"Map: "+link;

let whatsappURL = "https://wa.me/"+phone+"?text="+message;

window.open(whatsappURL,"_blank");

}