const STORAGE_KEY = "eyzee.apply";

const output = document.getElementById("output");
const form = document.getElementById("applyForm");
const clearBtn = document.getElementById("clearBtn");

const format = (data) => JSON.stringify(data, null, 2);

const render = (payload) => {
  output.textContent = payload ? format(payload) : "Brak zapisanych danych.";
};

const getSaved = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const save = (payload) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const payload = {
    timestamp: new Date().toISOString(),
    name: data.get("name"),
    email: data.get("email"),
    summary: data.get("summary"),
  };

  save(payload);
  render(payload);
  form.reset();
});

clearBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  render(null);
});

render(getSaved());
