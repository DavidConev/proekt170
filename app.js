const MODELS = "https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.12/model/";
const BG = { happy:"Радост", sad:"Тъга", angry:"Гняв", fearful:"Страх", surprised:"Изненада", disgusted:"Отвращение", neutral:"Неутрално" };
const EMO = { happy:"😄", sad:"😢", angry:"😠", fearful:"😨", surprised:"😮", disgusted:"🤢", neutral:"😐" };

const $ = id => document.getElementById(id);
const video = $("video"), img = $("img"), canvas = $("overlay");
let running = false, ready = false;

// Лентички за всяка емоция
Object.keys(BG).forEach(k => {
  $("bars").insertAdjacentHTML("beforeend",
    `<div class="bar"><span>${BG[k]}</span><div class="track"><div class="fill" id="f-${k}"></div></div><span id="p-${k}">0%</span></div>`);
});

async function init() {
  try {
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODELS);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODELS);
    ready = true;
    $("status").textContent = "Моделът е готов.";
  } catch (e) {
    $("status").textContent = "Грешка при зареждане на модела (нужна е интернет връзка).";
  }
}
init();
