// ---- Theme toggle ----
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
}

const savedTheme = localStorage.getItem('theme') ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// ---- Mobile menu ----
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- Commit graph (built once, when it scrolls into view) ----
const commitGraph = document.getElementById('commitGraph');
const TOTAL_CELLS = 168; // 7 rows x 24 columns, like a real contribution graph
let graphBuilt = false;

function buildCommitGraph() {
  if (graphBuilt) return;
  graphBuilt = true;
  for (let i = 0; i < TOTAL_CELLS; i++) {
    const cell = document.createElement('div');
    const level = Math.floor(Math.random() * 5); // 0 (empty) to 4 (busiest day)
    cell.className = `cell level-${level}`;
    cell.style.animationDelay = `${i * 6}ms`;
    commitGraph.appendChild(cell);
  }
}

// ---- Scroll reveal ----
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      if (entry.target.id === 'graph') buildCommitGraph();
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

// ---- Random fact generator ----
const facts = [
  "Git was created by Linus Torvalds in 2005, the same person who created Linux.",
  "GitHub Pages hosts static websites for free, straight from a repository.",
  "The first website ever made, from 1991, is still online at info.cern.ch.",
  "JavaScript was written in just 10 days by Brendan Eich in 1995.",
  "CSS was first proposed by Håkon Wium Lie in 1994.",
  "GitHub passed 100 million developers worldwide in January 2023.",
  "A 'commit' is just a saved snapshot of your code, with a message describing what changed.",
  "The green squares on a GitHub profile are called the contribution graph.",
];

const factButton = document.getElementById('factButton');
const factText = document.getElementById('factText');

factButton.addEventListener('click', () => {
  factText.style.opacity = 0;
  setTimeout(() => {
    factText.textContent = facts[Math.floor(Math.random() * facts.length)];
    factText.style.opacity = 1;
  }, 200);
});

// ---- Notes (saved with localStorage, so they survive a page reload) ----
const NOTES_KEY = 'firstDeployNotes';
const noteForm = document.getElementById('noteForm');
const noteInput = document.getElementById('noteInput');
const notesList = document.getElementById('notesList');

function getNotes() {
  return JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
}

function saveNotes(notes) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

function renderNotes() {
  const notes = getNotes();
  notesList.innerHTML = '';

  if (notes.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'notes-empty';
    empty.textContent = 'No notes yet — add the first one.';
    notesList.appendChild(empty);
    return;
  }

  notes.forEach((note, index) => {
    const item = document.createElement('div');
    item.className = 'note-item';

    const text = document.createElement('span');
    text.textContent = note;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'note-delete';
    deleteBtn.setAttribute('aria-label', 'Delete note');
    deleteBtn.textContent = '×';
    deleteBtn.addEventListener('click', () => {
      saveNotes(getNotes().filter((_, i) => i !== index));
      renderNotes();
    });

    item.appendChild(text);
    item.appendChild(deleteBtn);
    notesList.appendChild(item);
  });
}

noteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = noteInput.value.trim();
  if (!text) return;
  const notes = getNotes();
  notes.unshift(text);
  saveNotes(notes);
  noteInput.value = '';
  renderNotes();
});

renderNotes();

// ---- Footer year ----
document.getElementById('year').textContent = new Date().getFullYear();