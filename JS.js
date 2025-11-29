const followBtn = document.getElementById("followBtn");
if (followBtn) {
  let following = false;
  followBtn.addEventListener("click", function(e) {
    e.preventDefault();
    following = !following;
    followBtn.textContent = following ? "Following" : "Follow";
    followBtn.style.backgroundColor = following ? "#d1d1db" : "#2c3e50";
    followBtn.style.color = following ? "#2c3e50" : "#d1d1db";
  });
}
document.addEventListener("DOMContentLoaded", function () {
  const popupOverlay = document.getElementById("imgPopupOverlay");
  const popupImg = document.getElementById("popupImg");
  const closeBtn = document.getElementById("closeImgPopup");

  // لما تضغط على أي صورة
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("click", () => {
      popupImg.src = img.src;
      popupOverlay.style.display = "flex";
    });
  });

  // لما تضغط على ×
  closeBtn.addEventListener("click", () => {
    popupOverlay.style.display = "none";
    popupImg.src = "";
  });

  // أو تضغط برا الصورة
  popupOverlay.addEventListener("click", (e) => {
    if (e.target === popupOverlay) {
      popupOverlay.style.display = "none";
      popupImg.src = "";
    }
  });
});

