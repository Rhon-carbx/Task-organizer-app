
        // Sidebar toggle
        const menuToggle = document.getElementById('menuToggle');
        const sidebar = document.getElementById('sidebar');
        const main = document.getElementById('main');

        menuToggle.onclick = function() {
            sidebar.classList.toggle('open');
            main.classList.toggle('shifted');
        }

        // Category filtering
        const categoryLinks = document.querySelectorAll('.category-link');
        const reminderItems = document.querySelectorAll('.reminder-item');

        categoryLinks.forEach(link => {
            link.onclick = function(e) {
                e.preventDefault();
                const category = this.getAttribute('data-category');

                // Remove active class from all links
                categoryLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');

                // Filter reminders
                reminderItems.forEach(item => {
                    if (category === 'all' || item.getAttribute('data-category') === category) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });

                // Close sidebar after selection
                sidebar.classList.remove('open');
                main.classList.remove('shifted');
            }
        });

        // Close sidebar on outside click (when open)
        main.onclick = function() {
            if (sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
                main.classList.remove('shifted');
            }
        }

        // Modal elements
        const modal = document.getElementById('addModal');
        const addBtn = document.getElementById('addBtn');
        const closeBtn = document.getElementById('closeModal');
        const modalTitle = document.getElementById('modalTitle');
        const submitBtn = document.getElementById('submitBtn');
        const form = document.getElementById('reminderForm');

        let editingItem = null; // Track which item is being edited

        // Open modal for adding
        addBtn.onclick = function() {
            editingItem = null;
            modalTitle.textContent = 'Add New Reminder';
            submitBtn.textContent = 'Add Reminder';
            form.reset();
            modal.style.display = 'flex';
        }

        // Edit functionality
        function attachEditListeners() {
            document.querySelectorAll('.edit-btn').forEach(btn => {
                btn.onclick = function() {
                    editingItem = this.closest('.reminder-item');
                    const title = editingItem.querySelector('h3').textContent;
                    const desc = editingItem.querySelector('p').textContent;
                    const category = editingItem.getAttribute('data-category');

                    // Populate form (date is not stored, so leave blank for simplicity)
                    document.getElementById('title').value = title;
                    document.getElementById('description').value = desc;
                    document.getElementById('category').value = category;
                    modalTitle.textContent = 'Edit Reminder';
                    submitBtn.textContent = 'Update Reminder';
                    modal.style.display = 'flex';
                }
            });
        }

        // Delete functionality
        function attachDeleteListeners() {
            document.querySelectorAll('.delete-btn').forEach(btn => {
                btn.onclick = function() {
                    if (confirm('Are you sure you want to delete this reminder?')) {
                        this.closest('.reminder-item').remove();
                    }
                }
            });
        }

        // Attach listeners to existing buttons
        attachEditListeners();
        attachDeleteListeners();

        // Close modal
        closeBtn.onclick = function() {
            modal.style.display = 'none';
        }

        // Close modal on outside click
        window.onclick = function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        }

        // Handle form submission (add or edit)
        form.onsubmit = function(event) {
            event.preventDefault();
            const title = document.getElementById('title').value;
            const desc = document.getElementById('description').value;
            const category = document.getElementById('category').value;

            if (editingItem) {
                // Update existing item
                editingItem.setAttribute('data-category', category);
                editingItem.querySelector('h3').textContent = title;
                editingItem.querySelector('p').textContent = desc;
                editingItem.querySelector('small').textContent = `Category: ${category.charAt(0).toUpperCase() + category.slice(1)}`;
                alert('Reminder updated!');
            } else {
                // Add new item
                const newItem = document.createElement('div');
                newItem.className = 'reminder-item';
                newItem.setAttribute('data-category', category);
                newItem.innerHTML = `
                    <div class="details">
                        <h3>${title}</h3>
                        <p>${desc}</p>
                        <small>Category: ${category.charAt(0).toUpperCase() + category.slice(1)}</small>
                    </div>
                    <div class="actions">
                        <button class="edit-btn">Edit</button>
                        <button class="delete-btn">Delete</button>
                    </div>
                `;
                document.querySelector('.reminder-list').appendChild(newItem);
                // Re-attach listeners to new buttons
                attachEditListeners();
                attachDeleteListeners();
                alert('Reminder added!');
            }
            modal.style.display = 'none';
            form.reset();
        }

