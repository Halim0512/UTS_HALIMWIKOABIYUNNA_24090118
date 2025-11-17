document.addEventListener('DOMContentLoaded', () => {

    // Data Dummy
    
    const summary = {
        totalProducts: 120,
        totalSales: 85,
        totalRevenue: 12500000 
    };

    const products = [
        { id: 1, name: "Kopi Gayo", price: 25000, stock: 50 },
        { id: 2, name: "Teh Hitam", price: 18000, stock: 30 },
        { id: 2, name: "Ketan hitam", price: 20000, stock: 100 },
        { id: 2, name: "Teh manis", price: 8000, stock: 30 },
        { id: 2, name: "Wedang jahe", price: 6000, stock: 30 },
        { id: 3, name: "Coklat Aceh", price: 30000, stock: 20 }
    ];

    //  Logika Halaman Login (index.html)


    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');

            const email = emailInput.value.trim();
            const password = passwordInput.value.trim(); 

            // Simulasi email dan password tidak boleh kosong
            if (email === "" || password === "") {
                alert("Email dan Password tidak boleh kosong!");
            } else {
                // Simulasi login berhasil
                alert("Login berhasil!");
                window.location.href = "dashboard.html";
            }
        });
    }

    //  Logika Halaman Dashboard (dashboard.html)


    const totalProductsEl = document.getElementById('totalProducts');
    if (totalProductsEl) { 
        document.getElementById('totalProducts').textContent = summary.totalProducts;
        document.getElementById('totalSales').textContent = summary.totalSales;
        document.getElementById('totalRevenue').textContent = "Rp " + summary.totalRevenue.toLocaleString('id-ID'); 

        document.getElementById('goToProductsBtn').addEventListener('click', () => {
            window.location.href = "products.html";
        });
    }


    // 4. Logika Halaman Daftar Produk (products.html)


    const productTableBody = document.getElementById('productTableBody');

    if (productTableBody) { 
        const renderProducts = () => {
            productTableBody.innerHTML = ''; 

            products.forEach((product, index) => {
                const row = productTableBody.insertRow();
                
                row.insertCell().textContent = index + 1;
                row.insertCell().textContent = product.name;
                row.insertCell().textContent = "Rp " + product.price.toLocaleString('id-ID');
                row.insertCell().textContent = product.stock;

                const actionCell = row.insertCell();

            // Tombol Edit 
            const editBtn = document.createElement('button');
            editBtn.classList.add('action-btn', 'edit-btn');
            editBtn.innerHTML = '&#9998;'; 
            editBtn.onclick = () => {
                alert(`Edit produk (${product.name})`);
            };
            actionCell.appendChild(editBtn);
            
            // Tombol Delete
            const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('action-btn', 'delete-btn');
            deleteBtn.innerHTML = '&#128465;'; 
            deleteBtn.onclick = () => {
                if (confirm(`Yakin hapus produk ${product.name} ini?`)) {
                    row.remove(); 
                }
            }
            actionCell.appendChild(deleteBtn);
        
        });
    };
    renderProducts();
    }
    
    //  Logika Toggle Hamburger Menu & Logout

    
    const menuToggle = document.getElementById('menuToggle');
    const sidebarMenu = document.getElementById('sidebarMenu');

    if (menuToggle && sidebarMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation(); 
            sidebarMenu.classList.toggle('open');
        });
        
        // Tutup menu saat klik di luar area menu
        document.body.addEventListener('click', (e) => {
            if (sidebarMenu.classList.contains('open') && 
                e.target !== menuToggle && 
                !sidebarMenu.contains(e.target)) {
                
                sidebarMenu.classList.remove('open');
            }
        });
    }
    
    // Logika Tombol Logout
    const logoutButton = document.getElementById('logoutBtn');
    if (logoutButton) {
        logoutButton.addEventListener('click', (e) => {
            e.preventDefault(); 
            if (confirm("Apakah Anda yakin ingin keluar (Logout)?")) {
                window.location.href = "index.html";
            }
        });
    }
});