/* ひろぺ BGM
 * クマうらと同じ自作ループ（bgm.mp3）を流す。ループ再生・音量0.8。
 * 再生は画面右下の固定ボタンを押したときだけ始める（自動再生はしない）。
 * 2026-12-07 本人の決定で「デフォルトで鳴らす」をやめ、ボタン操作のみに変更。
 * 再生できなくても、ページの他の機能には一切影響しない。 */
(function () {
  "use strict";
  var audio = null;
  var btn = null;
  var playing = false;

  function ensureAudio() {
    if (audio) return audio;
    audio = new Audio("bgm.mp3");
    audio.loop = true;
    audio.volume = 0.8;
    audio.preload = "auto";
    audio.addEventListener("play", function () {
      playing = true;
      refresh();
    });
    audio.addEventListener("pause", function () { playing = false; refresh(); });
    audio.addEventListener("error", function () { /* 読み込み失敗時は何もしない */ });
    return audio;
  }

  function ensureButton() {
    if (btn) return btn;
    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "bgm-toggle";
    btn.setAttribute("aria-label", "音楽を止める／流す");
    btn.addEventListener("click", toggle);
    document.body.appendChild(btn);
    refresh();
    return btn;
  }

  function refresh() {
    if (!btn) return;
    btn.textContent = playing ? "🔊 音を止める" : "🔇 音を流す";
  }

  function tryPlay() {
    try {
      var a = ensureAudio();
      var p = a.play();
      if (p && p.catch) {
        p.catch(function () { /* 再生失敗時は何もしない */ });
      }
    } catch (e) { /* 再生できなくても他の機能に影響させない */ }
  }

  function toggle() {
    if (playing && audio) {
      audio.pause();
    } else {
      tryPlay();
    }
  }

  function init() {
    try {
      ensureButton();
    } catch (e) { /* 何があってもページ本体には影響させない */ }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
