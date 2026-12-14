// =========================
// 名刺情報ポップアップ
// =========================

const openButton = document.getElementById("open-modal");
const modal = document.getElementById("contact-modal");

const closeX = document.getElementById("close-x");
const closeButton = document.getElementById("close-modal");

// ポップアップを開く
openButton.addEventListener("click", function () {
    modal.classList.add("active");
});

// 右上の×で閉じる
closeX.addEventListener("click", function () {
    modal.classList.remove("active");
});

// 下の「閉じる」で閉じる
closeButton.addEventListener("click", function () {
    modal.classList.remove("active");
});

// 背景をクリックして閉じる
modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.classList.remove("active");
    }
});

// Escキーで閉じる
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        modal.classList.remove("active");
    }
});