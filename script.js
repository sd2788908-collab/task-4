// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    console.log('Portfolio Loaded!');

    // ===== MOBILE MENU =====
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when clicking a link
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });

    // ===== PROJECT TABS =====
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Remove active class
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class
            this.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });

    // ===== TODO LIST APP =====
    let todos = [];
    let currentFilter = 'all';

    // Load todos from localStorage
    function loadTodos() {
        const saved = localStorage.getItem('myTodos');
        if (saved) {
            todos = JSON.parse(saved);
        }
        renderTodos();
    }

    // Save todos to localStorage
    function saveTodos() {
        localStorage.setItem('myTodos', JSON.stringify(todos));
    }

    // Add new todo
    function addTodo() {
        const input = document.getElementById('todoInput');
        const text = input.value.trim();
        
        if (text === '') {
            alert('Please enter a task!');
            return;
        }
        
        const todo = {
            id: Date.now(),
            text: text,
            completed: false
        };
        
        todos.push(todo);
        saveTodos();
        renderTodos();
        input.value = '';
    }

    // Delete todo
    function deleteTodo(id) {
        if (confirm('Delete this task?')) {
            todos = todos.filter(t => t.id !== id);
            saveTodos();
            renderTodos();
        }
    }

    // Toggle todo
    function toggleTodo(id) {
        const todo = todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            saveTodos();
            renderTodos();
        }
    }

    // Edit todo
    function editTodo(id) {
        const todo = todos.find(t => t.id === id);
        if (todo) {
            const newText = prompt('Edit task:', todo.text);
            if (newText && newText.trim() !== '') {
                todo.text = newText.trim();
                saveTodos();
                renderTodos();
            }
        }
    }

    // Render todos
    function renderTodos() {
        const list = document.getElementById('todoList');
        
        // Filter todos
        let filtered = todos;
        if (currentFilter === 'active') {
            filtered = todos.filter(t => !t.completed);
        } else if (currentFilter === 'completed') {
            filtered = todos.filter(t => t.completed);
        }
        
        // Render
        if (filtered.length === 0) {
            list.innerHTML = '<p style="text-align:center;color:#999;padding:2rem;">No tasks yet!</p>';
        } else {
            list.innerHTML = filtered.map(todo => `
                <li class="todo-item ${todo.completed ? 'completed' : ''}">
                    <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} 
                           onchange="handleToggle(${todo.id})">
                    <span class="todo-text">${escapeHtml(todo.text)}</span>
                    <div class="todo-buttons">
                        <button class="edit-btn" onclick="handleEdit(${todo.id})">Edit</button>
                        <button class="delete-btn" onclick="handleDelete(${todo.id})">Delete</button>
                    </div>
                </li>
            `).join('');
        }
        
        // Update counter
        const active = todos.filter(t => !t.completed).length;
        document.getElementById('taskCount').textContent = `${active} task${active !== 1 ? 's' : ''}`;
    }

    // Escape HTML
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Make functions global
    window.handleToggle = toggleTodo;
    window.handleEdit = editTodo;
    window.handleDelete = deleteTodo;

    // Event listeners
    const addBtn = document.getElementById('addBtn');
    const todoInput = document.getElementById('todoInput');
    const clearBtn = document.getElementById('clearCompleted');
    const filterButtons = document.querySelectorAll('.filter-button');

    addBtn.addEventListener('click', addTodo);
    
    todoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            currentFilter = this.getAttribute('data-filter');
            
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            renderTodos();
        });
    });

    clearBtn.addEventListener('click', function() {
        const completed = todos.filter(t => t.completed).length;
        if (completed === 0) {
            alert('No completed tasks to clear!');
            return;
        }
        
        if (confirm(`Clear ${completed} completed task(s)?`)) {
            todos = todos.filter(t => !t.completed);
            saveTodos();
            renderTodos();
        }
    });

    // ===== PRODUCT CATALOG =====
    const products = [
        { id: 1, name: "Wireless Headphones", category: "electronics", price: 99.99, rating: 4.5, description: "Premium sound quality with noise cancellation" },
        { id: 2, name: "Smart Watch", category: "electronics", price: 249.99, rating: 4.7, description: "Track your fitness and health goals" },
        { id: 3, name: "Laptop Stand", category: "electronics", price: 49.99, rating: 4.3, description: "Ergonomic design for better posture" },
        { id: 4, name: "Cotton T-Shirt", category: "clothing", price: 19.99, rating: 4.2, description: "Comfortable everyday wear" },
        { id: 5, name: "Denim Jeans", category: "clothing", price: 59.99, rating: 4.6, description: "Classic fit with modern style" },
        { id: 6, name: "Running Shoes", category: "clothing", price: 89.99, rating: 4.8, description: "Lightweight and breathable" },
        { id: 7, name: "JavaScript Guide", category: "books", price: 39.99, rating: 4.9, description: "Complete modern JavaScript guide" },
        { id: 8, name: "CSS Mastery", category: "books", price: 34.99, rating: 4.4, description: "Advanced CSS techniques" },
        { id: 9, name: "Web Design Book", category: "books", price: 44.99, rating: 4.5, description: "UI/UX design principles" },
        { id: 10, name: "Plant Pot", category: "home", price: 24.99, rating: 4.1, description: "Ceramic pot for indoor plants" },
        { id: 11, name: "LED Lamp", category: "home", price: 54.99, rating: 4.6, description: "Adjustable brightness desk lamp" },
        { id: 12, name: "Garden Tools", category: "home", price: 79.99, rating: 4.3, description: "Essential gardening tool set" }
    ];

    let filtered = [...products];

    // Filter and sort products
    function updateProducts() {
        const category = document.getElementById('categorySelect').value;
        const sort = document.getElementById('sortSelect').value;
        const maxPrice = parseInt(document.getElementById('priceRange').value);

        // Filter by category
        filtered = products.filter(p => {
            if (category !== 'all' && p.category !== category) return false;
            if (p.price > maxPrice) return false;
            return true;
        });

        // Sort
        if (sort === 'name-asc') {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sort === 'name-desc') {
            filtered.sort((a, b) => b.name.localeCompare(a.name));
        } else if (sort === 'price-low') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sort === 'price-high') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (sort === 'rating') {
            filtered.sort((a, b) => b.rating - a.rating);
        }

        renderProducts();
    }

    // Render products
    function renderProducts() {
        const grid = document.getElementById('productGrid');

        if (filtered.length === 0) {
            grid.innerHTML = '<p style="text-align:center;color:#999;padding:2rem;grid-column:1/-1;">No products found!</p>';
            return;
        }

        grid.innerHTML = filtered.map(p => {
            const stars = '★'.repeat(Math.floor(p.rating)) + '☆'.repeat(5 - Math.floor(p.rating));
            
            return `
                <div class="product-card">
                    <span class="product-category">${p.category}</span>
                    <h3 class="product-name">${p.name}</h3>
                    <p class="product-description">${p.description}</p>
                    <div class="product-rating">${stars} ${p.rating}</div>
                    <div class="product-price">$${p.price.toFixed(2)}</div>
                </div>
            `;
        }).join('');
    }

    // Event listeners for products
    const categorySelect = document.getElementById('categorySelect');
    const sortSelect = document.getElementById('sortSelect');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');

    categorySelect.addEventListener('change', updateProducts);
    sortSelect.addEventListener('change', updateProducts);
    
    priceRange.addEventListener('input', function() {
        priceValue.textContent = this.value;
        updateProducts();
    });

    // ===== CONTACT FORM =====
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.elements.name.value;
        const email = this.elements.email.value;
        
        alert(`Thank you ${name}! Your message has been sent. We'll contact you at ${email} soon.`);
        this.reset();
    });

    // ===== INITIALIZE =====
    loadTodos();
    renderProducts();
    
    console.log('Everything is working! ✅');
});