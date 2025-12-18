alert("Welcome to the Calculator App!");

const home = document.getElementById("home");
const basicCalc = document.getElementById("basicCalc");
const sciCalc = document.getElementById("sciCalc");

/* OPEN CALCULATORS */
document.getElementById("openBasic").onclick = () => {
  home.style.display = "none";
  basicCalc.classList.remove("hidden");
  document.body.style.overflowY = "auto";
};

document.getElementById("openScientific").onclick = () => {
  home.style.display = "none";
  sciCalc.classList.remove("hidden");
  document.body.style.overflowY = "auto";
};

/* BACK TO HOME */
document.querySelectorAll(".back-btn").forEach(btn => {
  btn.onclick = () => {
    basicCalc.classList.add("hidden");
    sciCalc.classList.add("hidden");
    home.style.display = "flex";
    document.body.style.overflowY = "hidden";
  };
});

/* THEME TOGGLE */
document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
};

/* CALCULATOR LOGIC (BOTH) */
function setupCalc(calcId, displayId) {
  const calc = document.getElementById(calcId);
  const display = document.getElementById(displayId);

  calc.querySelectorAll(".buttons button").forEach(btn => {
    btn.onclick = () => {
      const v = btn.textContent;

      if (v === "AC") {
        display.value = "";
      } else if (v === "DEL") {
        display.value = display.value.slice(0, -1);
      } else if (v === "=") {
        try {
          display.value = eval(
            display.value
              .replace(/×/g, "*")
              .replace(/÷/g, "/")
              .replace(/−/g, "-")
              .replace(/\^/g, "**")
          );
        } catch {
          display.value = "Error";
        }
      } else if (["sin","cos","tan"].includes(v)) {
        display.value = sciTrig(v, display.value);
      } else if (v === "x²") {
        display.value = Math.pow(Number(display.value) || 0, 2);
      } else if (v === "x³") {
        display.value = Math.pow(Number(display.value) || 0, 3);
      } else if (v === "π") {
        display.value += Math.PI;
      } else if (v === "!") {
        let n = parseInt(display.value);
        if (isNaN(n) || n < 0) {
          display.value = "Error";
        } else {
          let f = 1;
          for (let i = 1; i <= n; i++) f *= i;
          display.value = f;
        }
      } else if (v === "abs") {
        display.value = Math.abs(Number(display.value) || 0);
      } else if (v === "√") {
        display.value = Math.sqrt(Number(display.value) || 0);
      } else if (v === "log") {
        display.value = Math.log10(Number(display.value) || 0);
      } else if (v === "ln") {
        display.value = Math.log(Number(display.value) || 0);
      } else {
        display.value += v;
      }
    };
  });
}

/* INIT BOTH CALCS */
setupCalc("basicCalc", "basicDisplay");
setupCalc("sciCalc", "sciDisplay");

/* DEG / RAD MODE */
let mode = "DEG";

function toggleMode() {
  mode = mode === "DEG" ? "RAD" : "DEG";
  document.getElementById("modeBtn").textContent = mode;
}

/* SCIENTIFIC TABS */
function switchTab(tab) {
  document.querySelectorAll(".sci-tab").forEach(t => t.classList.add("hidden"));
  document.getElementById("tab-" + tab).classList.remove("hidden");
}

/* TRIG HELPER */
function sciTrig(fn, value) {
  let x = parseFloat(value) || 0;
  if (mode === "DEG") x = x * Math.PI / 180;

  if (fn === "sin") return Math.sin(x);
  if (fn === "cos") return Math.cos(x);
  if (fn === "tan") return Math.tan(x);
}
/* ===============================
   KEYBOARD SUPPORT (LAPTOP)
   =============================== */

document.addEventListener("keydown", (e) => {
  const key = e.key;

  // active calculator
  const activeCalc = !sciCalc.classList.contains("hidden")
    ? "sciDisplay"
    : !basicCalc.classList.contains("hidden")
    ? "basicDisplay"
    : null;

  if (!activeCalc) return;

  const display = document.getElementById(activeCalc);

  // numbers
  if (!isNaN(key)) {
    display.value += key;
  }

  // decimal
  else if (key === ".") {
    display.value += ".";
  }

  // operators
  else if (key === "+") display.value += "+";
  else if (key === "-") display.value += "−";
  else if (key === "*") display.value += "×";
  else if (key === "/") display.value += "÷";

  // enter = equals
  else if (key === "Enter") {
    e.preventDefault();
    try {
      display.value = eval(
        display.value
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/−/g, "-")
          .replace(/\^/g, "**")
      );
    } catch {
      display.value = "Error";
    }
  }

  // backspace = delete
  else if (key === "Backspace") {
    display.value = display.value.slice(0, -1);
  }

  // escape = clear
  else if (key === "Escape") {
    display.value = "";
  }
});
