$(document).ready(function() {
  loadTasks(); // Show saved tasks on page load

  $('#addTaskBtn').click(function() {
    const taskText = $('#taskInput').val().trim();
    if (taskText !== '') {
      addTask(taskText, false);
      $('#taskInput').val('');
    }
  });

  $('#taskList').on('click', '.delete-btn', function() {
    $(this).parent().remove();
    saveTasks();
  });

  $('#taskList').on('click', '.task-checkbox', function() {
    $(this).siblings('span').toggleClass('completed');
    saveTasks();
  });

  $('.filter-btn').click(function() {
    const filter = $(this).data('filter');
    filterTasks(filter);
  });

  function addTask(text, completed) {
    const taskItem = $('<li class="list-group-item d-flex justify-content-between align-items-center"></li>');
    const checkbox = $('<input type="checkbox" class="form-check-input me-2 task-checkbox">');
    const taskText = $('<span></span>').text(text);
    const deleteBtn = $('<button class="btn btn-sm btn-danger delete-btn">Delete</button>');

    if (completed) {
      checkbox.prop('checked', true);
      taskText.addClass('completed');
    }

    taskItem.append(checkbox, taskText, deleteBtn);
    $('#taskList').append(taskItem);
    saveTasks();
  }

  function saveTasks() {
    const tasks = [];
    $('#taskList li').each(function() {
      const text = $(this).find('span').text();
      const completed = $(this).find('.task-checkbox').prop('checked');
      tasks.push({ text, completed });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  function loadTasks() {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      const tasks = JSON.parse(saved);
      tasks.forEach(task => addTask(task.text, task.completed));
    }
  }

  function filterTasks(type) {
    $('#taskList li').each(function() {
      const isChecked = $(this).find('.task-checkbox').prop('checked');
      if (type === 'all') {
        $(this).show();
      } else if (type === 'completed' && isChecked) {
        $(this).show();
      } else if (type === 'pending' && !isChecked) {
        $(this).show();
      } else {
        $(this).hide();
      }
    });
  }
});