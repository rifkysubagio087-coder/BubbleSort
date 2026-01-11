function bubbleSort() {
  let input = document.getElementById("inputArray").value;
  let arr = input.split(",").map(Number);

  let processDiv = document.getElementById("process");
  let resultDiv = document.getElementById("result");

  processDiv.innerHTML = "";
  resultDiv.innerHTML = "";

  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      processDiv.innerHTML += `Bandingkan ${arr[j]} dan ${arr[j+1]}<br>`;

      if (arr[j] > arr[j + 1]) {
        // Tukar
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;

        processDiv.innerHTML += `➡ Tukar → [${arr.join(", ")}]<br><br>`;
      }
    }
  }

  resultDiv.innerHTML = `[ ${arr.join(", ")} ]`;
}
