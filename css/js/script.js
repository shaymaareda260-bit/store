const adminEmail = "admin@children.com";
const adminPassword = "123456";
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
    let count = document.getElementById("cart-count");
    if (count) {
        count.innerText = cart.length;
    }
}

function addToCart(name, price) {
    cart.push({ name, price });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
}


function setupAddToCartButtons() {
    document.querySelectorAll(".product-card button").forEach((btn) => {
        btn.addEventListener("click", function () {

            let card = this.closest(".product-card");

            let name = card.querySelector("h3").innerText;

            let price = card.querySelector(".price span").innerText;

            addToCart(name, price);
        });
    });
}


function setupSearch() {
    let searchInput = document.getElementById("searchInput");
    let products = document.querySelectorAll(".product-card");

    if (!searchInput) return;

    searchInput.addEventListener("keyup", function () {
        let value = this.value.toLowerCase();

        products.forEach((product) => {
            let name = product.getAttribute("data-name").toLowerCase();
            let title = product.querySelector("h3").innerText.toLowerCase();

            if (name.includes(value) || title.includes(value)) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }
        });
    });
}

setupSearch();



function init() {
    updateCartCount();
    setupAddToCartButtons();
    setupSearch();
}

document.addEventListener("DOMContentLoaded", init);
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    
    if (name === "" || email === "" || message === "") {
        alert("من فضلك املأ جميع الحقول");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("البريد الإلكتروني غير صحيح");
        return;
    }

    
    const contact = {
        name,
        email,
        message
    };

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
    contacts.push(contact);
    localStorage.setItem("contacts", JSON.stringify(contacts));

    alert("تم إرسال الرسالة بنجاح ");

    form.reset();

});

function openLogin() {
    document.getElementById("loginBox").classList.remove("hidden");
}

function openRegister() {
    document.getElementById("registerBox").classList.remove("hidden");
}

function closeAuth() {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("registerBox").classList.add("hidden");
}

function login() {

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

   
    if (email === adminEmail && password === adminPassword) {

        localStorage.setItem("role", "admin");

        alert("مرحباً Admin");

        closeAuth();

        location.reload();

        return;
    }

    
    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("لا يوجد حساب");
        return;
    }

    if (email === user.email && password === user.password) {

        localStorage.setItem("role", "user");

        alert("تم تسجيل الدخول بنجاح");

        closeAuth();

        location.reload();

    } else {
        alert("البريد أو كلمة المرور غلط");
    }
}
function register() {

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    if (name === "" || email === "" || password === "") {
        alert("من فضلك املأ جميع البيانات");
        return;
    }

    let user = {
        name: name,
        email: email,
        password: password,
        role: "user"
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("تم إنشاء الحساب بنجاح");

    closeAuth();
}
document.addEventListener("DOMContentLoaded", function () {

    const accountMenu = document.getElementById("accountMenu");
    const role = localStorage.getItem("role");

    if (role === "admin") {

        accountMenu.innerHTML = `
        
        <div class="d-flex gap-2">

            <a href="#" class="btn btn-success">الرئيسية</a>

            <a href="#" class="btn btn-warning">لوحة التحكم</a>

            <button class="btn btn-danger" onclick="logout()">تسجيل الخروج</button>

        </div>

        `;

    } 
    
    else if (role === "user") {

        accountMenu.innerHTML = `
        
        <button class="btn btn-danger" onclick="logout()">
            تسجيل الخروج
        </button>

        `;

    } 
    
    else {

        accountMenu.innerHTML = `
        
        <div class="dropdown">

            <button class="btn btn-success dropdown-toggle" data-bs-toggle="dropdown">
                حسابي
            </button>

            <ul class="dropdown-menu dropdown-menu-end">

                <li>
                    <button class="dropdown-item" onclick="openLogin()">
                        تسجيل الدخول
                    </button>
                </li>

                <li>
                    <button class="dropdown-item" onclick="openRegister()">
                        إنشاء حساب
                    </button>
                </li>

            </ul>

        </div>

        `;
    }
});
document.addEventListener("DOMContentLoaded", function () {

    const role = localStorage.getItem("role");
    const menu = document.getElementById("accountMenu");

    if (role === "admin") {

        menu.innerHTML = `
            <li><a class="dropdown-item" href="#">الرئيسية</a></li>
            <li><a class="dropdown-item" href="#">لوحة التحكم</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><button class="dropdown-item text-danger" onclick="logout()">تسجيل الخروج</button></li>
        `;

    } 
    
    else if (role === "user") {

        menu.innerHTML = `
            <li><button class="dropdown-item text-danger" onclick="logout()">تسجيل الخروج</button></li>
        `;

    } 
    
    else {

        menu.innerHTML = `
            <li><button class="dropdown-item" onclick="openLogin()">تسجيل الدخول</button></li>
            <li><button class="dropdown-item" onclick="openRegister()">إنشاء حساب</button></li>
        `;

    }

});

function logout() {
    localStorage.removeItem("role");
    location.href = "index.html";
}
