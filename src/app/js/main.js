function setPersonData(data) {
  const firstNameEl = document.getElementById('personFirstName');
  const lastNameEl = document.getElementById('personLastName');

  if (firstNameEl) {
    firstNameEl.textContent = data.firstName || '';
  }

  if (lastNameEl) {
    lastNameEl.textContent = data.lastName || '';
  }
}

function renderSoftwareSkills(skills, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Очищаємо контейнер перед вставкою
  container.innerHTML = '';

  if (!Array.isArray(skills) || skills.length === 0) {
    container.textContent = 'Дані про навички відсутні.';
    return;
  }

  let html = '';
  for (let i = 0; i < skills.length; i++) {
    const skill = skills[i];
    html +=
      '<div class="d-flex align-items-center mb-2">' +
        '<span class="text-muted fw-medium" style="width: 150px;">' + skill.name + '</span>' +
        '<div class="progress" style="width: 150px; height: 6px;">' +
          '<div class="progress-bar bg-dark" style="width: ' + skill.level + '%"></div>' +
        '</div>' +
      '</div>';
  }

  container.innerHTML = html;
}

function showErrorMessage(message) {
  console.error(message);

  let alertEl = document.getElementById('ajaxErrorAlert');
  if (!alertEl) {
    alertEl = document.createElement('div');
    alertEl.id = 'ajaxErrorAlert';
    alertEl.className = 'alert alert-warning text-center m-2 py-2 small';
    alertEl.setAttribute('role', 'alert');
    document.body.prepend(alertEl);
  }

  alertEl.textContent = message;
}

function loadPortfolioData() {
  fetch('data/data.json')
    .then(function (response) {
      if (!response.ok) {
        throw new Error('HTTP статус: ' + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      setPersonData(data);
      renderSoftwareSkills(data.softwareSkills, 'softwareSkillsList');
    })
    .catch(function (error) {
      showErrorMessage('Не вдалося завантажити дані (data.json). Перевірте локальний сервер або файл даних.');
      console.error('Помилка завантаження data.json:', error);
    });
}

function initToggleArrows() {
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
}

document.addEventListener('DOMContentLoaded', () => {
  loadPortfolioData();
  initToggleArrows();
});