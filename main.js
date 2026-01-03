var properties = [
  { place:"California", price:"$500000", image:"https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg"  },
  { place:"Florida", price:"$400000", image:"https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg" }
];
var count = 1;
window.onload = function () {
  var grid = document.getElementById("property-grid");
  for (var i=0;i<properties.length;i++) {
    grid.innerHTML +=
      "<div class='card'>" +
      properties[i].place + "<br>" +
      properties[i].price +  "<img src='" + properties[i].image + "' class='card-img'>" +
      "</div>"
      ;
  }
}

function search() {
  var key = document.getElementById("search-input").value;
  if(key=="") return;
  var table = document.getElementById("history-tbody");
  var row = table.insertRow();
  row.insertCell(0).innerHTML = count++;
  row.insertCell(1).innerHTML = key;
  row.insertCell(2).innerHTML = new Date().toLocaleString();
}
