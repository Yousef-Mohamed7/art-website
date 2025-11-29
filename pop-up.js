const loginBtn = document.getElementById('loginBtn');
const loginPopup = document.getElementById('loginPopup');
const closePopup = document.getElementById('closePopup');

if (loginBtn && loginPopup && closePopup) {
  loginBtn.addEventListener('click', function (e) {
    e.preventDefault();
    loginPopup.style.display = 'flex';
  });

  closePopup.addEventListener('click', () => {
    loginPopup.style.display = 'none';
  });

  window.addEventListener('click', function (e) {
    if (e.target === loginPopup) {
      loginPopup.style.display = 'none';
    }
  });
}
document.addEventListener("DOMContentLoaded", function () {
  const signUpBtn = document.getElementById('signUpBtn');
  const registrationSection = document.getElementById('registration');

  if (signUpBtn && registrationSection) {
    signUpBtn.addEventListener('click', function(e) {
      e.preventDefault();
      registrationSection.scrollIntoView({ behavior: 'smooth' });
    });
  }
});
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

