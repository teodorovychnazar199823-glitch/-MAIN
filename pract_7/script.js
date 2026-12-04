document.getElementById("t1-btn").addEventListener("click", function () {
  let a = Number(document.getElementById("t1-a").value);
  let b = Number(document.getElementById("t1-b").value);
  let c = Number(document.getElementById("t1-c").value);
  let p = (a + b + c) / 2;
  let s = Math.sqrt(p * (p - a) * (p - b) * (p - c));
  document.getElementById("t1-result").textContent = "Площа = " + s;
});

document.getElementById("t2-btn").addEventListener("click", function () {
  let a = Number(document.getElementById("t2-a").value);
  let b = Number(document.getElementById("t2-b").value);
  let angle = Number(document.getElementById("t2-angle").value);
  let radians = (angle * Math.PI) / 180;
  let s = 0.5 * a * b * Math.sin(radians);
  document.getElementById("t2-result").textContent = "Площа = " + s;
});

document.getElementById("t3-btn").addEventListener("click", function () {
  let a = Number(document.getElementById("t3-a").value);
  let h = Number(document.getElementById("t3-h").value);
  let s = (a * h) / 2;
  document.getElementById("t3-result").textContent = "Площа = " + s;
});

document.getElementById("t4-btn").addEventListener("click", function () {
  let a = Number(document.getElementById("t4-a").value);
  let h = Number(document.getElementById("t4-h").value);
  let s = (a * h) / 2;
  document.getElementById("t4-result").textContent = "Площа = " + s;
});

document.getElementById("t5-btn").addEventListener("click", function () {
  let a = Number(document.getElementById("t5-a").value);
  let b = Number(document.getElementById("t5-b").value);
  let c = Number(document.getElementById("t5-c").value);
  let r = Number(document.getElementById("t5-r").value);
  let s = (a * b * c) / (4 * r);
  document.getElementById("t5-result").textContent = "Площа = " + s;
});

document.getElementById("t6-btn").addEventListener("click", function () {
  let num = document.getElementById("t6-num").value;
  let reverse = num.split("").reverse().join("");
  if (reverse === num) {
    document.getElementById("t6-result").textContent = "паліндром";
  } else {
    document.getElementById("t6-result").textContent = "не паліндром";
  }
});

document.getElementById("t7-btn").addEventListener("click", function () {
  let word1 = document.getElementById("t7-word1").value.toLowerCase();
  let word2 = document.getElementById("t7-word2").value.toLowerCase();
  let sorted1 = word1.split("").sort().join("");
  let sorted2 = word2.split("").sort().join("");
  if (sorted1 === sorted2) {
    document.getElementById("t7-result").textContent = "анаграма";
  } else {
    document.getElementById("t7-result").textContent = "не анаграма";
  }
});

document.getElementById("t8-btn").addEventListener("click", function () {
  let n = Number(document.getElementById("t8-n").value);
  let a = 1;
  let b = 1;
  for (let i = 3; i <= n; i++) {
    let next = a + b;
    a = b;
    b = next;
  }
  document.getElementById("t8-result").textContent = "Число " + b;
});

document.getElementById("t9-btn").addEventListener("click", function () {
  let num = Number(document.getElementById("t9-num").value);
  let a = 1;
  let b = 1;
  while (b < num) {
    let next = a + b;
    a = b;
    b = next;
  }
  if (b === num) {
    document.getElementById("t9-result").textContent = num + " належить послідовності Фібоначчі";
  } else {
    document.getElementById("t9-result").textContent = num + " не належить послідовності Фібоначчі";
  }
});
