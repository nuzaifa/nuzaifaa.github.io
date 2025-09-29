document.addEventListener('DOMContentLoaded', function() {
            const taskInput = document.getElementById('task-input');
            const addButton = document.getElementById('add-btn');
            const taskList = document.getElementById('task-list');
            
            // Load tasks from localStorage if available
            let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            
            // Function to render tasks
            function renderTasks() {
                taskList.innerHTML = '';
                
                if (tasks.length === 0) {
                    taskList.innerHTML = '<li class="empty-state">No tasks yet. Add a task to get started!</li>';
                    return;
                }
                
                tasks.forEach((task, index) => {
                    const taskItem = document.createElement('li');
                    taskItem.className = 'task-item';
                if (task.completed) {
                        taskItem.classList.add('completed');
                    }
                    
                    const checkbox = document.createElement('input');
                    checkbox.type = 'checkbox';
                    checkbox.checked = task.completed;
                    checkbox.addEventListener('change', () => toggleComplete(index));
                    
                    const taskText = document.createElement('span');
                    taskText.className = 'task-text';
                    taskText.textContent = task.text;
                    
                    const deleteBtn = document.createElement('button');
                    deleteBtn.className = 'delete-btn';
                    deleteBtn.textContent = 'Delete';
                    deleteBtn.addEventListener('click', () => deleteTask(index));
                    
                    taskItem.appendChild(checkbox);
                    taskItem.appendChild(taskText);
                    taskItem.appendChild(deleteBtn);
                    
                    taskList.appendChild(taskItem);
                });
                 // Save to localStorage
                localStorage.setItem('tasks', JSON.stringify(tasks));
            }
            
            // Function to add a new task
            function addTask() {
                const taskText = taskInput.value.trim();
                
                if (taskText === '') {
                    alert('Please enter a task!');
                    return;
                }
                
                tasks.push({
                    text: taskText,
                    completed: false
                });
                
                taskInput.value = '';
                renderTasks();
            }
            
            // Function to toggle task completion
            function toggleComplete(index) {
                tasks[index].completed = !tasks[index].completed;
                renderTasks();
            }
             // Function to toggle task completion
            function toggleComplete(index) {
                tasks[index].completed = !tasks[index].completed;
                renderTasks();
            }
            
            // Function to delete a task
            function deleteTask(index) {
                tasks.splice(index, 1);
                renderTasks();
            }
            
            // Event listeners
            addButton.addEventListener('click', addTask);
            
            taskInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    addTask();
                }
            });
             // Initial render
            renderTasks();
        });