const watchBtn = document.getElementById("watchBtn");

if(watchBtn){

  watchBtn.onclick = () => {
    alert("Enjoy Watching Movies!");
  };

}

function sendMessage(){
  alert("Message Sent Successfully!");
}

function openMovie(title,image,desc){

  document.getElementById("popup").style.display = "flex";

  document.getElementById("popup-title").innerText = title;

  document.getElementById("popup-img").src = image;

  document.getElementById("popup-desc").innerText = desc;

}

function closeMovie(){

  document.getElementById("popup").style.display = "none";

}

function watchMovie(){

  window.open(
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "_blank"
  );

}