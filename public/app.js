const apiBase = '/students';

async function loadStudents(){
  const res = await fetch(apiBase);
  const students = await res.json();
  const tbody = document.querySelector('#studentsTable tbody');
  tbody.innerHTML = '';
  students.forEach(s => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${s.id}</td>
      <td><input data-id="${s.id}" data-field="name" value="${s.name}" /></td>
      <td><input data-id="${s.id}" data-field="course" value="${s.course}" /></td>
      <td>
        <button data-action="update" data-id="${s.id}">Save</button>
        <button data-action="delete" data-id="${s.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById('addForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const course = document.getElementById('course').value.trim();
  if(!name || !course) return alert('Provide name and course');
  await fetch(apiBase, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({name, course}) });
  document.getElementById('name').value = '';
  document.getElementById('course').value = '';
  loadStudents();
});

document.querySelector('#studentsTable').addEventListener('click', async (e) => {
  const btn = e.target.closest('button');
  if(!btn) return;
  const id = btn.dataset.id;
  const action = btn.dataset.action;
  if(action === 'delete'){
    await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
    loadStudents();
  } else if(action === 'update'){
    const row = btn.closest('tr');
    const name = row.querySelector('input[data-field="name"]').value;
    const course = row.querySelector('input[data-field="course"]').value;
    await fetch(`${apiBase}/${id}`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({name, course}) });
    loadStudents();
  }
});

loadStudents();
