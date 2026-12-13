const userFullName = 'Jhon Parker';

function setPersonName(fullName) {
  const parts = fullName.trim().split(/\s+/);
  const firstName = parts[0] || '';
  const lastName = parts.slice(1).join(' ');

  const firstNameEl = document.getElementById('personFirstName');
  const lastNameEl = document.getElementById('personLastName');

  if (firstNameEl) {
    firstNameEl.textContent = firstName;
  }
  if (lastNameEl) {
    lastNameEl.textContent = lastName; //як будуються рег вирази рег експрешн
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setPersonName(userFullName);
  renderSoftwareSkills(softwareSkills, 'softwareSkillsList');

  const arrows = document.querySelectorAll('.toggle-arrow');
  arrows.forEach((arrow) => {
    arrow.addEventListener('click', () => {
      const headerRow = arrow.closest('.d-flex');
      const content = headerRow ? headerRow.nextElementSibling : null;

      arrow.classList.toggle('rotated');
      if (content) {
        content.classList.toggle('d-none');
      }
    });
  });
});

const softwareSkills = [
{ name: 'Adobe Photoshop', level: 80 },
{ name: 'Adobe Illustrator', level: 90 },
{ name: 'Adobe Indesign', level: 79 },
{ name: 'Microsoft Office', level: 90 },
{ name: 'MS Powerpoint', level: 76 }
];

function renderSoftwareSkills(skills, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Очищаємо контейнер перед вставкою
  container.innerHTML = ''; 

  let html = '';
  for (let i = 0; i < skills.length; i++) {
    const skill = skills[i];
    html +=
      '<div class="d-flex align-items-center mb-2">' +
        '<span class="text-muted fw-medium" style="width: 150px;">' + skill.name + '</span>' +
        '<div class="progress" style="width: 150px; height: 6px;">' +
          '<div class="progress-bar bg-dark" style="width: ' + skill.level + '%;"></div>' +
        '</div>' +
      '</div>';
  }

  container.innerHTML = html;
}