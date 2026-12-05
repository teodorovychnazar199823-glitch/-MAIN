document.getElementById("go").addEventListener("click", function () {
  let text = document.getElementById("source-text").value;
  document.getElementById("result-text").innerHTML = "";
  for (let i = 0; i < text.length; i++) {
    if (text[i] === " ") {
      document.getElementById("result-text").innerHTML +=
        '<span style="display: inline-block; width: 40px"></span>';
    } else if (text[i] === text[i].toUpperCase()) {
      document.getElementById("result-text").innerHTML +=
        '<img src="images/' + text[i] + '.png">';
    } else {
      document.getElementById("result-text").innerHTML +=
        '<img src="images/small_' + text[i] + '.png">';
    }
  }
});
