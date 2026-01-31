const addBtn = document.querySelector(".add-sub");
const rootEl = document.querySelector(".root");

let id = 1;

addBtn.addEventListener("click", () => {
  const coeff = document.createElement("input");
  coeff.type = "number";
  coeff.placeholder = "coefficient";

  const exam = document.createElement("input");
  exam.type = "number";
  exam.placeholder = "Exam";

  const td = document.createElement("input");
  td.type = "number";
  td.placeholder = "TD";

  const tp = document.createElement("input");
  tp.type = "number";
  tp.placeholder = "TP";

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.classList.add(`delete-btn`);
  delBtn.classList.add(`delete-btn-${id}`);

  const div = document.createElement("div");
  div.classList.add(`subject`);
  div.classList.add(`subject-${id}`);

  div.appendChild(coeff);
  div.appendChild(exam);
  div.appendChild(td);
  div.appendChild(tp);
  div.appendChild(delBtn);
  rootEl.appendChild(div);

  delBtn.addEventListener("click", () => {
    div.remove();
  });

  id++;
});

const calculateBtn = document.querySelector(".calculate");
const resultEl = document.querySelector(".result");

calculateBtn.addEventListener("click", () => {
  const subjects = document.querySelectorAll(".subject");
  let totalWeightedScore = 0;
  let totalCoeff = 0;

  subjects.forEach((sub) => {
    const coeff =
      parseFloat(sub.querySelector('input[placeholder="coefficient"]').value) ||
      0;
    const exam =
      parseFloat(sub.querySelector('input[placeholder="Exam"]').value) || 0;
    const td =
      parseFloat(sub.querySelector('input[placeholder="TD"]').value) || 0;
    const tp =
      parseFloat(sub.querySelector('input[placeholder="TP"]').value) || 0;

    const score = exam * 0.6 + ((td + tp) / 2) * 0.4;

    totalWeightedScore += score * coeff;
    totalCoeff += coeff;
  });

  const average = totalCoeff ? (totalWeightedScore / totalCoeff).toFixed(2) : 0;
  resultEl.textContent = `Your average is: ${average}`;
});
