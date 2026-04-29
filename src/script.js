/*
  This is your site JavaScript code - you can add interactivity!
*/

console.log("Hello!");

const btn = document.querySelector("button");
if (btn) {
  btn.onclick = function () {
    btn.classList.toggle("dipped");
  };
}

// Profile picture
const profilePics = [
  "https://via.placeholder.com/250",
];

const profilePic = document.querySelector(".profile-pic");
let currentPicIndex = 0;

if (profilePic) {
  profilePic.onclick = function() {
    currentPicIndex = (currentPicIndex + 1) % profilePics.length;
    profilePic.src = profilePics[currentPicIndex];
  };
}
