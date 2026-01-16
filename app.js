let pendingTestId = null

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}

// Buttons
document.getElementById("startBtn").onclick = () => showScreen("homeScreen");

document.getElementById("materialsBtn").onclick = () => {
  renderMaterialsList();
  showScreen("materials");
};

document.getElementById("backMaterials").onclick = () => showScreen("homeScreen");

document.getElementById("finishToMenu").onclick = () => showScreen("homeScreen");

// Заглушка для tests
// document.getElementById("finishToTests").onclick = () => alert("Testlar hali tayyor emas 😅");
// document.getElementById("testsBtn").onclick = () => alert("Testlar hali tayyor emas 😅");
document.getElementById("settingsBtn").onclick = () => alert("Sozlamalar keyin bo'ladi 👌");

document.getElementById("testsBtn").onclick = () => {
  renderTestsList();
  showScreen("tests");
  
};
document.getElementById("backTests").onclick = () => showScreen("homeScreen");
document.getElementById("resultToMenu").onclick = () => showScreen("homeScreen");

window.addEventListener("beforeunload", (e) => {
  if (strictMode && testInProgress) {
    e.preventDefault();
    e.returnValue = "";
    return "";
  }
});

window.addEventListener("popstate", () => {
  if (strictMode && testInProgress) {
    finishTest(forced); //true = принудительный фейл
  }
});

// document.addEventListener("visibilitychange", () => {
//   if (document.hidden && antiCheatActive && testInProgress) {
//     finishTest("forced");
//   }
// });

window.addEventListener("pagehide", () => {
  if (strictMode && antiCheatActive && testInProgress) {
    finishTest("forced");
  }
});

// window.addEventListener("focusout", () => {
//   if (strictMode && antiCheatActive && testInProgress) {
//     finishTest("forced");
//   }
// });

document.addEventListener("visibilitychange", () => {
  if (strictMode && antiCheatActive && testInProgress && document.hidden) {
    finishTest("forced");
  }
});



function openTestWarningModal(testId) {
    antiCheatActive = false;
    testInProgress = false;
    pendingTestId = testId;
    document.getElementById('testWarningBox').classList.remove('hidden');
}

document.getElementById('closeWarningBtn').onclick = () => {
    pendingTestId = null
    document.getElementById('testWarningBox').classList.add('hidden')
}

document.getElementById('startTestBtn').onclick = () => {
    document.getElementById('testWarningBox').classList.add('hidden')
    startRandomTest(pendingTestId);
}

document.addEventListener('contextmenu', function(e) {
  e.preventDefault();
  return false;
});
const warningBox = document.getElementById("testWarningBox");
const confirmWarningBtn = document.getElementById("confirmWarningBtn");
const cancelWarningBtn = document.getElementById("cancelWarningBtn");

confirmWarningBtn.onclick = () => {
    warningBox.classList.add("hidden");
    startTest(pendingTestId);
};

cancelWarningBtn.onclick = () => {
    warningBox.classList.add("hidden");
    pendingTestId = null;
};

document.addEventListener('keydown', function(e) {
  if (e.ctrlKey && ['c', 'x', 'v', 's', 'p'].includes(e.key.toLowerCase())) {
    e.preventDefault();
  }

  if (e.ctrlKey && e.key === 'Insert') {
    e.preventDefault();
  }

  if (e.key === 'PrintScreen') {
    e.preventDefault();
  }
});