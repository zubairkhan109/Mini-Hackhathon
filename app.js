/* ==========================================
   MaintainIQ Application Logic & LocalStorage
   Client: Saylani Mass IT Training (SMIT)
   ========================================== */

(function() {
    // Core state
    let state = {
        assets: [],
        issues: [],
        technicians: ["Tech Bilal", "Tech Ahmed", "Tech Fatima"],
        logs: [],
        currentUser: null,
        activeSection: "admin-dashboard",
        selectedIssueId: null,
        selectedTechJobId: null
    };

    // Preloaded Dummy Assets (10 CCTV Cameras, 10 ACs)
    const DUMMY_ASSETS = [
        // 10 CCTV Cameras across SMIT campuses
        { id: "asset-cctv-01", code: "ASSET-CCTV-01", type: "cctv", name: "CCTV Camera 01 (Front Gate)", location: "Main Campus - Entry", campus: "main", room: "Main Gate Corridor", status: "operational", registeredAt: "2026-06-15", vendor: "Hikvision 4MP Bullet" },
        { id: "asset-cctv-02", code: "ASSET-CCTV-02", type: "cctv", name: "CCTV Camera 02 (Admin Office)", location: "Main Campus - Office", campus: "main", room: "Reception Lobby", status: "operational", registeredAt: "2026-06-15", vendor: "Hikvision 4MP Dome" },
        { id: "asset-cctv-03", code: "ASSET-CCTV-03", type: "cctv", name: "CCTV Camera 03 (Computer Lab 1)", location: "Gulshan Campus - Lab 1", campus: "gulshan", room: "Server Corner", status: "operational", registeredAt: "2026-06-18", vendor: "Dahua 2MP Dome" },
        { id: "asset-cctv-04", code: "ASSET-CCTV-04", type: "cctv", name: "CCTV Camera 04 (Computer Lab 2)", location: "Gulshan Campus - Lab 2", campus: "gulshan", room: "Instructors Pod", status: "operational", registeredAt: "2026-06-18", vendor: "Dahua 2MP Dome" },
        { id: "asset-cctv-05", code: "ASSET-CCTV-05", type: "cctv", name: "CCTV Camera 05 (Main Corridor)", location: "Gulshan Campus - Floor 1", campus: "gulshan", room: "Auditorium Entrance Corridor", status: "operational", registeredAt: "2026-06-20", vendor: "Hikvision PTZ" },
        { id: "asset-cctv-06", code: "ASSET-CCTV-06", type: "cctv", name: "CCTV Camera 06 (Student Lounge)", location: "Nazimabad Campus - Ground Floor", campus: "nazimabad", room: "Common Area", status: "operational", registeredAt: "2026-06-22", vendor: "Xiaomi Smart PTZ" },
        { id: "asset-cctv-07", code: "ASSET-CCTV-07", type: "cctv", name: "CCTV Camera 07 (Server Room)", location: "Main Campus - Server Room", campus: "main", room: "Main Server Racks", status: "operational", registeredAt: "2026-06-25", vendor: "Dahua Audio-in Dome" },
        { id: "asset-cctv-08", code: "ASSET-CCTV-08", type: "cctv", name: "CCTV Camera 08 (Parking Lot Outer)", location: "Main Campus - Parking", campus: "main", room: "West Security Gate", status: "operational", registeredAt: "2026-06-25", vendor: "Hikvision 8MP Bullet" },
        { id: "asset-cctv-09", code: "ASSET-CCTV-09", type: "cctv", name: "CCTV Camera 09 (Library Entrance)", location: "Nazimabad Campus - Library", campus: "nazimabad", room: "Reading Area Entry", status: "operational", registeredAt: "2026-06-28", vendor: "Dahua 4MP Dome" },
        { id: "asset-cctv-10", code: "ASSET-CCTV-10", type: "cctv", name: "CCTV Camera 10 (Cafeteria Zone)", location: "Gulshan Campus - Ground Floor", campus: "gulshan", room: "Dining Area Corner", status: "operational", registeredAt: "2026-06-30", vendor: "Xiaomi Smart PTZ" },
        
        // 10 Air Conditioning units across SMIT campuses
        { id: "asset-hvac-01", code: "ASSET-HVAC-01", type: "hvac", name: "Air Conditioner 01 (Staff Room)", location: "Main Campus - Admin", campus: "main", room: "Executive Staff Office", status: "operational", registeredAt: "2026-05-10", vendor: "Gree 1.5 Ton Inverter" },
        { id: "asset-hvac-02", code: "ASSET-HVAC-02", type: "hvac", name: "Air Conditioner 02 (Auditorium Left)", location: "Gulshan Campus - Hall", campus: "gulshan", room: "Auditorium Main Stage Left", status: "operational", registeredAt: "2026-05-12", vendor: "Haier 2.0 Ton Cabinet" },
        { id: "asset-hvac-03", code: "ASSET-HVAC-03", type: "hvac", name: "Air Conditioner 03 (Auditorium Right)", location: "Gulshan Campus - Hall", campus: "gulshan", room: "Auditorium Main Stage Right", status: "operational", registeredAt: "2026-05-12", vendor: "Haier 2.0 Ton Cabinet" },
        { id: "asset-hvac-04", code: "ASSET-HVAC-04", type: "hvac", name: "Air Conditioner 04 (Classroom 101)", location: "Gulshan Campus - Floor 1", campus: "gulshan", room: "Lecture Room 101", status: "operational", registeredAt: "2026-05-15", vendor: "Haier 1.5 Ton Split" },
        { id: "asset-hvac-05", code: "ASSET-HVAC-05", type: "hvac", name: "Air Conditioner 05 (Classroom 102)", location: "Gulshan Campus - Floor 1", campus: "gulshan", room: "Lecture Room 102", status: "operational", registeredAt: "2026-05-15", vendor: "Haier 1.5 Ton Split" },
        { id: "asset-hvac-06", code: "ASSET-HVAC-06", type: "hvac", name: "Air Conditioner 06 (Computer Lab 3)", location: "Nazimabad Campus - Lab 3", campus: "nazimabad", room: "Graphics Design Room", status: "operational", registeredAt: "2026-05-18", vendor: "Gree 2.0 Ton Inverter" },
        { id: "asset-hvac-07", code: "ASSET-HVAC-07", type: "hvac", name: "Air Conditioner 07 (Reception Area)", location: "Nazimabad Campus - Front", campus: "nazimabad", room: "Information Desk Hallway", status: "operational", registeredAt: "2026-05-20", vendor: "Kenwood 1.5 Ton Split" },
        { id: "asset-hvac-08", code: "ASSET-HVAC-08", type: "hvac", name: "Air Conditioner 08 (Conference Suite)", location: "Main Campus - Floor 1", campus: "main", room: "Boardroom Meeting Center", status: "operational", registeredAt: "2026-05-25", vendor: "Gree 1.5 Ton Inverter" },
        { id: "asset-hvac-09", code: "ASSET-HVAC-09", type: "hvac", name: "Air Conditioner 09 (Director Room)", location: "Main Campus - Admin Office", campus: "main", room: "Campus Director Cabin", status: "operational", registeredAt: "2026-05-25", vendor: "Kenwood 1.0 Ton Inverter" },
        { id: "asset-hvac-10", code: "ASSET-HVAC-10", type: "hvac", name: "Air Conditioner 10 (Faculty Room)", location: "Nazimabad Campus - Floor 2", campus: "nazimabad", room: "Instructors Lounge", status: "operational", registeredAt: "2026-05-28", vendor: "Haier 1.5 Ton Split" }
    ];

    // Preloaded Logs for Assets
    const PRELOADED_LOGS = [];
    DUMMY_ASSETS.forEach(asset => {
        PRELOADED_LOGS.push({
            id: `log-preload-${asset.id}`,
            assetId: asset.id,
            timestamp: asset.registeredAt + " 10:00",
            action: "Asset Registered",
            details: `Asset successfully cataloged under Campus Maintenance directory. Initial system diagnostic: Healthy. Tagged in room: ${asset.room}.`,
            user: "System Administrator"
        });
    });

    // Scheduled preventative maintenance dataset
    const PRELOADED_SCHEDULES = [
        { assetId: "asset-hvac-01", type: "AC Filter Cleaning & Gas Check", frequency: "Quarterly", lastDone: "2026-05-10", nextDue: "2026-08-10", status: "Pending" },
        { assetId: "asset-hvac-02", type: "AC Cabinet Service Check", frequency: "Monthly", lastDone: "2026-06-12", nextDue: "2026-07-12", status: "Overdue" },
        { assetId: "asset-cctv-01", type: "Camera Lens Polish & Calibration", frequency: "Bi-Monthly", lastDone: "2026-06-15", nextDue: "2026-08-15", status: "Scheduled" },
        { assetId: "asset-cctv-03", type: "CCTV Network Video Recorder Health", frequency: "Monthly", lastDone: "2026-06-18", nextDue: "2026-07-18", status: "Scheduled" }
    ];

    /* ==========================================
       LOCALSTORAGE SYNCHRONIZATION
       ========================================== */
    function initLocalStorage() {
        if (!localStorage.getItem("smit_assets")) {
            localStorage.setItem("smit_assets", JSON.stringify(DUMMY_ASSETS));
        }
        if (!localStorage.getItem("smit_issues")) {
            localStorage.setItem("smit_issues", JSON.stringify([]));
        }
        if (!localStorage.getItem("smit_logs")) {
            localStorage.setItem("smit_logs", JSON.stringify(PRELOADED_LOGS));
        }
        if (!localStorage.getItem("smit_schedules")) {
            localStorage.setItem("smit_schedules", JSON.stringify(PRELOADED_SCHEDULES));
        }
        
        // Sync local variables from storage
        state.assets = JSON.parse(localStorage.getItem("smit_assets"));
        state.issues = JSON.parse(localStorage.getItem("smit_issues"));
        state.logs = JSON.parse(localStorage.getItem("smit_logs"));
        
        // Load theme preference
        const savedTheme = localStorage.getItem("smit_theme") || "light";
        if (savedTheme === "dark") {
            document.body.classList.add("dark-theme");
            document.getElementById("theme-toggle-btn").innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    }

    function saveStateToStorage(key) {
        if (key === "assets" || !key) localStorage.setItem("smit_assets", JSON.stringify(state.assets));
        if (key === "issues" || !key) localStorage.setItem("smit_issues", JSON.stringify(state.issues));
        if (key === "logs" || !key) localStorage.setItem("smit_logs", JSON.stringify(state.logs));
    }

    function addLogEntry(assetId, action, details, user) {
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0] + " " + now.toTimeString().split(' ')[0].substring(0, 5);
        
        const newLog = {
            id: "log-" + Math.floor(Math.random() * 10000000),
            assetId,
            timestamp: dateStr,
            action,
            details,
            user: user || state.currentUser?.name || "System"
        };
        state.logs.unshift(newLog);
        saveStateToStorage("logs");
    }

    /* ==========================================
       ROUTING & TAB VIEW SWITCHER
       ========================================== */
    function showSection(sectionId) {
        const sections = document.querySelectorAll(".content-section");
        sections.forEach(sec => {
            sec.classList.add("hide");
            sec.classList.remove("active-section");
        });

        const activeSec = document.getElementById(sectionId);
        if (activeSec) {
            activeSec.classList.remove("hide");
            activeSec.classList.add("active-section");
        }

        // Update active navigation class
        const navItems = document.querySelectorAll(".nav-item");
        navItems.forEach(item => {
            if (item.getAttribute("data-target") === sectionId) {
                item.classList.add("active");
            } else {
                item.classList.remove("active");
            }
        });

        // Update Topbar Title
        let title = "MaintainIQ Console";
        switch (sectionId) {
            case "admin-dashboard": title = "Dashboard Overview"; break;
            case "admin-assets": title = "Asset Directory"; renderAssetsGrid(); break;
            case "admin-issues": title = "Issues Moderation Hub"; renderAdminIssuesView(); break;
            case "admin-maintenance": title = "Scheduled Maintenance"; renderSchedules(); break;
            case "admin-technicians": title = "Technicians Duty Roster"; renderTechnicians(); break;
            case "admin-analytics": title = "Analytics Reports"; break;
            case "tech-dashboard": title = "Technician Workspace"; renderTechnicianQueue(); break;
            case "tech-completed": title = "My Resolved Logs"; renderTechnicianResolvedLogs(); break;
            case "reporter-view": title = "Reporter QR Simulator"; resetReporterPhoneView(); break;
        }
        document.getElementById("current-section-title").innerText = title;
        
        // Save state tracker
        state.activeSection = sectionId;

        // Close sidebar on mobile
        document.querySelector(".sidebar").classList.remove("open-sidebar");
    }

    /* ==========================================
       REAL QR CODE GENERATION (qrcode.js library)
       ========================================== */
    function generateRealQR(containerId, publicUrl) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';

        if (typeof QRCode !== 'undefined') {
            new QRCode(container, {
                text: publicUrl,
                width: 150,
                height: 150,
                colorDark: "#0f172a",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.H
            });
        } else {
            container.innerHTML = '<p style="color:#ef4444;font-size:0.8rem;">QR library not loaded</p>';
        }
    }

    function getPublicAssetUrl(assetId) {
        const base = window.location.origin + window.location.pathname.replace(/[^/]*$/, '');
        return base + 'public-asset.html?id=' + encodeURIComponent(assetId);
    }

    /* ==========================================
       LOGIN MANAGEMENT (ROLE-BASED & SHAKE)
       ========================================== */
    const loginForm = document.getElementById("login-form");
    const roleOptions = document.querySelectorAll(".role-option");
    const credentialsFields = document.getElementById("credentials-fields");
    const loginError = document.getElementById("login-error");

    // Toggle credentials requirement based on role selection
    roleOptions.forEach(opt => {
        opt.addEventListener("click", function() {
            roleOptions.forEach(r => r.classList.remove("active"));
            this.classList.add("active");
            const radio = this.querySelector('input[type="radio"]');
            radio.checked = true;

            const selectedRole = radio.value;
            if (selectedRole === "reporter") {
                credentialsFields.classList.add("hide");
                document.getElementById("login-email").removeAttribute("required");
                document.getElementById("login-password").removeAttribute("required");
            } else {
                credentialsFields.classList.remove("hide");
                document.getElementById("login-email").setAttribute("required", "");
                document.getElementById("login-password").setAttribute("required", "");
                // Pre-fill placeholders
                if (selectedRole === "admin") {
                    document.getElementById("login-email").placeholder = "admin@smit.com";
                } else {
                    document.getElementById("login-email").placeholder = "tech@smit.com";
                }
            }
        });
    });

    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();
        loginError.classList.add("hide");

        const selectedRole = document.querySelector('input[name="role"]:checked').value;
        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value.trim();

        let success = false;
        let userData = {};

        if (selectedRole === "admin") {
            if (email === "admin@smit.com" && password === "admin123") {
                success = true;
                userData = { name: "SMIT Administrator", role: "Super Admin", type: "admin" };
            } else {
                // Check custom signed-up users
                const users = JSON.parse(localStorage.getItem("smit_users") || "[]");
                const customUser = users.find(u => u.email === email && u.password === password && u.role === "admin");
                if (customUser) {
                    success = true;
                    userData = { name: customUser.name, role: "Administrator", type: "admin" };
                }
            }
        } else if (selectedRole === "technician") {
            if (email === "tech@smit.com" && password === "tech123") {
                success = true;
                userData = { name: "Tech Bilal", role: "HVAC & CCTV Specialist", type: "technician" };
            } else {
                const users = JSON.parse(localStorage.getItem("smit_users") || "[]");
                const customUser = users.find(u => u.email === email && u.password === password && u.role === "technician");
                if (customUser) {
                    success = true;
                    userData = { name: customUser.name, role: "Technician", type: "technician" };
                }
            }
        } else if (selectedRole === "reporter") {
            success = true;
            userData = { name: "Guest Reporter", role: "Campus Student / Faculty", type: "reporter" };
        }

        if (success) {
            state.currentUser = userData;
            // Transition screen
            document.getElementById("login-container").classList.remove("active-page");
            document.getElementById("login-container").classList.add("hide");
            document.getElementById("app-container").classList.remove("hide");

            // Setup profile badge on sidebar
            document.getElementById("user-display-name").innerText = userData.name;
            document.getElementById("user-display-role").innerText = userData.role;
            document.getElementById("avatar-letters").innerText = userData.name.split(" ").map(w => w[0]).join("").substring(0, 2).toUpperCase();

            // Setup role-specific menus
            const adminMenu = document.querySelectorAll(".admin-only");
            const techMenu = document.querySelectorAll(".technician-only");

            if (userData.type === "admin") {
                adminMenu.forEach(m => m.classList.remove("hide"));
                techMenu.forEach(m => m.classList.add("hide"));
                showSection("admin-dashboard");
                // Update stats counter
                updateDashboardStats();
            } else if (userData.type === "technician") {
                adminMenu.forEach(m => m.classList.add("hide"));
                techMenu.forEach(m => m.classList.remove("hide"));
                showSection("tech-dashboard");
            } else { // Guest Reporter
                adminMenu.forEach(m => m.classList.add("hide"));
                techMenu.forEach(m => m.classList.add("hide"));
                showSection("reporter-view");
            }
        } else {
            // Trigger Shake Animation & Display Error
            loginError.classList.remove("hide");
            const card = document.querySelector(".login-card");
            card.classList.add("shake-animation");
            setTimeout(() => {
                card.classList.remove("shake-animation");
            }, 500);
        }
    });

    // Theme Toggle Handler
    document.getElementById("theme-toggle-btn").addEventListener("click", function() {
        const body = document.body;
        if (body.classList.contains("dark-theme")) {
            body.classList.remove("dark-theme");
            localStorage.setItem("smit_theme", "light");
            this.innerHTML = '<i class="fa-solid fa-moon"></i>';
        } else {
            body.classList.add("dark-theme");
            localStorage.setItem("smit_theme", "dark");
            this.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    });

    // Logout Handler
    document.getElementById("logout-btn").addEventListener("click", function() {
        state.currentUser = null;
        document.getElementById("app-container").classList.add("hide");
        document.getElementById("login-container").classList.remove("hide");
        document.getElementById("login-container").classList.add("active-page");
        
        // Reset login credentials
        document.getElementById("login-email").value = "";
        document.getElementById("login-password").value = "";
        loginError.classList.add("hide");
    });

    /* ==========================================
       SIGNUP MANAGEMENT
       ========================================== */
    const signupContainer = document.getElementById("signup-container");
    const signupForm = document.getElementById("signup-form");
    const signupError = document.getElementById("signup-error");
    const signupSuccess = document.getElementById("signup-success");

    // Toggle between login and signup
    document.getElementById("show-signup-link").addEventListener("click", function(e) {
        e.preventDefault();
        document.getElementById("login-container").classList.remove("active-page");
        document.getElementById("login-container").classList.add("hide");
        signupContainer.classList.remove("hide");
        signupContainer.classList.add("active-page");
    });

    document.getElementById("show-login-link").addEventListener("click", function(e) {
        e.preventDefault();
        signupContainer.classList.remove("active-page");
        signupContainer.classList.add("hide");
        document.getElementById("login-container").classList.remove("hide");
        document.getElementById("login-container").classList.add("active-page");
    });

    // Signup role toggle
    const signupRoleOptions = signupContainer.querySelectorAll(".role-option");
    signupRoleOptions.forEach(opt => {
        opt.addEventListener("click", function() {
            signupRoleOptions.forEach(r => r.classList.remove("active"));
            this.classList.add("active");
            this.querySelector('input[type="radio"]').checked = true;
        });
    });

    signupForm.addEventListener("submit", function(e) {
        e.preventDefault();
        signupError.classList.add("hide");
        signupSuccess.classList.add("hide");

        const name = document.getElementById("signup-name").value.trim();
        const email = document.getElementById("signup-email").value.trim().toLowerCase();
        const password = document.getElementById("signup-password").value.trim();
        const role = document.querySelector('input[name="signup-role"]:checked').value;

        // Validation
        if (!name || !email || !password) {
            signupError.classList.remove("hide");
            document.getElementById("signup-error-text").innerText = "All fields are required.";
            return;
        }

        if (password.length < 6) {
            signupError.classList.remove("hide");
            document.getElementById("signup-error-text").innerText = "Password must be at least 6 characters.";
            return;
        }

        // Check existing users
        const users = JSON.parse(localStorage.getItem("smit_users") || "[]");
        const defaultUsers = [
            { email: "admin@smit.com", name: "SMIT Administrator", password: "admin123", role: "admin" },
            { email: "tech@smit.com", name: "Tech Bilal", password: "tech123", role: "technician" }
        ];
        const allUsers = [...defaultUsers, ...users];

        if (allUsers.find(u => u.email === email)) {
            signupError.classList.remove("hide");
            document.getElementById("signup-error-text").innerText = "An account with this email already exists. Please login.";
            return;
        }

        // Save new user
        const newUser = { email, name, password, role };
        users.push(newUser);
        localStorage.setItem("smit_users", JSON.stringify(users));

        // Show success and auto-login
        signupSuccess.classList.remove("hide");
        setTimeout(() => {
            // Auto-login after signup
            state.currentUser = { name, role: role === "admin" ? "Administrator" : "Technician", type: role };
            signupContainer.classList.remove("active-page");
            signupContainer.classList.add("hide");
            document.getElementById("app-container").classList.remove("hide");

            document.getElementById("user-display-name").innerText = name;
            document.getElementById("user-display-role").innerText = state.currentUser.role;
            document.getElementById("avatar-letters").innerText = name.split(" ").map(w => w[0]).join("").substring(0, 2).toUpperCase();

            const adminMenu = document.querySelectorAll(".admin-only");
            const techMenu = document.querySelectorAll(".technician-only");

            if (role === "admin") {
                adminMenu.forEach(m => m.classList.remove("hide"));
                techMenu.forEach(m => m.classList.add("hide"));
                showSection("admin-dashboard");
                updateDashboardStats();
            } else {
                adminMenu.forEach(m => m.classList.add("hide"));
                techMenu.forEach(m => m.classList.remove("hide"));
                showSection("tech-dashboard");
            }
        }, 1500);
    });

    // Mobile Sidebar controls
    document.getElementById("sidebar-toggle-btn").addEventListener("click", function() {
        document.querySelector(".sidebar").classList.add("open-sidebar");
    });
    
    document.getElementById("sidebar-close-btn").addEventListener("click", function() {
        document.querySelector(".sidebar").classList.remove("open-sidebar");
    });

    // Nav Item Click Binding
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", function(e) {
            e.preventDefault();
            const target = this.getAttribute("data-target");
            showSection(target);
        });
    });

    // Filter selectors
    document.getElementById("campus-filter-select").addEventListener("change", function() {
        if (state.activeSection === "admin-dashboard") {
            updateDashboardStats();
        } else if (state.activeSection === "admin-assets") {
            renderAssetsGrid();
        } else if (state.activeSection === "admin-issues") {
            renderAdminIssuesView();
        }
    });

    /* ==========================================
       ADMIN OVERVIEW & WIDGET LOGIC
       ========================================== */
    function getSelectedCampus() {
        return document.getElementById("campus-filter-select").value;
    }

    function updateDashboardStats() {
        const campus = getSelectedCampus();
        
        // Filter elements based on campus selection
        const campusAssets = state.assets.filter(a => campus === "all" || a.campus === campus);
        const campusIssues = state.issues.filter(i => {
            const asset = state.assets.find(a => a.id === i.assetId);
            return asset && (campus === "all" || asset.campus === campus);
        });

        // Compute numbers
        const total = campusAssets.length;
        const maintenance = campusAssets.filter(a => a.status === "maintenance").length;
        const faulty = campusAssets.filter(a => a.status === "faulty").length;
        const operational = campusAssets.filter(a => a.status === "operational").length;
        
        const pendingIssues = campusIssues.filter(i => i.status === "Pending Assignment").length;
        const openIssues = campusIssues.filter(i => i.status !== "Resolved").length;

        // Write numbers
        document.getElementById("stat-total-assets").innerText = total;
        document.getElementById("stat-operational-assets").innerText = operational;
        document.getElementById("stat-maintenance-assets").innerText = maintenance + faulty;
        document.getElementById("stat-critical-issues").innerText = openIssues;

        document.getElementById("stat-pending-issues-text").innerText = `${pendingIssues} requires action`;

        // Update Legend Counters
        document.getElementById("legend-operational").innerText = operational;
        document.getElementById("legend-maintenance").innerText = maintenance;
        document.getElementById("legend-faulty").innerText = faulty;

        // Update Donut Chart
        const percent = total > 0 ? Math.round((operational / total) * 100) : 100;
        document.getElementById("donut-percent-num").innerText = `${percent}%`;
        const centerLbl = percent === 100 ? "Healthy" : (percent > 85 ? "Stable" : "Critical");
        document.querySelector(".donut-label").innerText = centerLbl;

        // Circle Circumference is 2*PI*R => 2 * 3.14159 * 40 = 251.2
        const circle = document.getElementById("donut-segment-circle");
        if (circle) {
            const dashValue = (251.2 * percent) / 100;
            const gapValue = 251.2 - dashValue;
            circle.setAttribute("stroke-dasharray", `${dashValue} ${gapValue}`);
        }

        // Render recent issues inside table
        renderRecentIssuesTable(campusIssues);
        
        // Update Sidebar Alert Badges
        const totalPendingCount = state.issues.filter(i => i.status === "Pending Assignment").length;
        const issuesBadge = document.getElementById("issues-badge-count");
        if (totalPendingCount > 0) {
            issuesBadge.innerText = totalPendingCount;
            issuesBadge.classList.remove("hide");
        } else {
            issuesBadge.classList.add("hide");
        }
    }

    function renderRecentIssuesTable(campusIssues) {
        const tbody = document.getElementById("dashboard-issues-list");
        tbody.innerHTML = "";

        const activeIssues = campusIssues.filter(i => i.status !== "Resolved").slice(0, 5);

        if (activeIssues.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center text-muted py-4">
                        <i class="fa-solid fa-circle-check text-success" style="font-size: 1.25rem;"></i> All assets operational.
                    </td>
                </tr>
            `;
            return;
        }

        activeIssues.forEach(issue => {
            const asset = state.assets.find(a => a.id === issue.assetId);
            const tr = document.createElement("tr");
            
            // Format Priority pill
            const priorityClass = `priority-${issue.priority.toLowerCase()}`;
            
            tr.innerHTML = `
                <td><strong>${asset ? asset.name : "Unknown"}</strong></td>
                <td><span class="text-muted text-sm">${asset ? asset.room : "N/A"}</span></td>
                <td>${issue.title}</td>
                <td><span class="priority-pill ${priorityClass}">${issue.priority}</span></td>
                <td><span class="text-sm text-muted">${issue.reportedAt.split(" ")[0]}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline assign-action-btn" data-issue-id="${issue.id}">
                        <i class="fa-solid fa-share-nodes"></i> Assign
                    </button>
                </td>
            `;

            // Bind click to redirect to assignment page
            tr.querySelector(".assign-action-btn").addEventListener("click", function() {
                state.selectedIssueId = this.getAttribute("data-issue-id");
                showSection("admin-issues");
            });

            tbody.appendChild(tr);
        });
    }

    // Bind dashboard button to go to all issues
    document.getElementById("view-all-issues-dash-btn").addEventListener("click", () => {
        showSection("admin-issues");
    });

    /* ==========================================
       ASSET DIRECTORY VIEW / REGISTRATION
       ========================================== */
    const openRegisterModalBtn = document.getElementById("open-register-asset-modal-btn");
    const closeRegisterModalBtn = document.getElementById("close-register-asset-modal-btn");
    const registerModal = document.getElementById("register-asset-modal");
    const registerForm = document.getElementById("register-asset-form");

    // Modal triggers
    openRegisterModalBtn.addEventListener("click", () => registerModal.classList.remove("hide"));
    closeRegisterModalBtn.addEventListener("click", () => registerModal.classList.add("hide"));
    
    // Close modal by clicking outside
    registerModal.addEventListener("click", function(e) {
        if (e.target === this) this.classList.add("hide");
    });

    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const type = document.getElementById("new-asset-type").value;
        const name = document.getElementById("new-asset-name").value.trim();
        const campus = document.getElementById("new-asset-campus").value;
        const room = document.getElementById("new-asset-room").value.trim();
        const vendor = document.getElementById("new-asset-vendor").value.trim() || "Generic";

        // Generate ID and code
        const count = state.assets.filter(a => a.type === type).length + 1;
        const prefix = type.toUpperCase();
        const numStr = String(count).padStart(2, '0');
        
        const newAsset = {
            id: `asset-${type}-${numStr}-${Math.floor(Math.random() * 1000)}`,
            code: `ASSET-${prefix}-${numStr}`,
            type,
            name,
            location: `${campus.charAt(0).toUpperCase() + campus.slice(1)} Campus - ${room}`,
            campus,
            room,
            status: "operational",
            registeredAt: new Date().toISOString().split('T')[0],
            vendor
        };

        state.assets.push(newAsset);
        saveStateToStorage("assets");
        
        // Add log
        addLogEntry(newAsset.id, "Asset Registered", `Asset cataloged by ${state.currentUser?.name}. Specifications: ${vendor}.`, state.currentUser?.name);

        // Reset
        registerForm.reset();
        registerModal.classList.add("hide");

        // Reload lists
        renderAssetsGrid();
        updateDashboardStats();
        populateReporterScannerDropdown();
    });

    function renderAssetsGrid() {
        const container = document.getElementById("assets-grid-container");
        container.innerHTML = "";

        const search = document.getElementById("asset-search-input").value.toLowerCase();
        const typeFilter = document.getElementById("asset-type-filter").value;
        const statusFilter = document.getElementById("asset-status-filter").value;
        const campus = getSelectedCampus();

        const filtered = state.assets.filter(asset => {
            const matchesSearch = asset.name.toLowerCase().includes(search) || 
                                  asset.code.toLowerCase().includes(search) || 
                                  asset.location.toLowerCase().includes(search);
            const matchesType = typeFilter === "all" || asset.type === typeFilter;
            const matchesStatus = statusFilter === "all" || asset.status === statusFilter;
            const matchesCampus = campus === "all" || asset.campus === campus;

            return matchesSearch && matchesType && matchesStatus && matchesCampus;
        });

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="empty-state w-span-2 glass-panel" style="grid-column: 1 / -1; padding: 40px;">
                    <i class="fa-solid fa-boxes-packing"></i>
                    <h4>No Assets Found</h4>
                    <p>Try resetting filters or registering a new asset to populate this grid.</p>
                </div>
            `;
            return;
        }

        filtered.forEach(asset => {
            const card = document.createElement("div");
            card.className = "asset-card glass-panel";

            const statusClass = `status-${asset.status}`;
            const icon = asset.type === "cctv" ? "fa-solid fa-video" : "fa-solid fa-fan";

            card.innerHTML = `
                <div class="asset-card-header">
                    <div class="asset-icon-box">
                        <i class="${icon}"></i>
                    </div>
                    <span class="status-pill ${statusClass}">${asset.status}</span>
                </div>
                <div class="asset-card-body">
                    <h4>${asset.name}</h4>
                    <span class="asset-code-text">${asset.code}</span>
                    
                    <div class="asset-spec-line">
                        <span>Campus:</span>
                        <strong>${asset.campus.toUpperCase()}</strong>
                    </div>
                    <div class="asset-spec-line">
                        <span>Room / Area:</span>
                        <strong>${asset.room}</strong>
                    </div>
                    <div class="asset-spec-line">
                        <span>Specs:</span>
                        <strong>${asset.vendor}</strong>
                    </div>
                </div>
                <div class="asset-card-footer">
                    <button class="btn btn-sm btn-primary view-identity-btn" data-asset-id="${asset.id}">
                        <i class="fa-solid fa-qrcode"></i> Digital Tag
                    </button>
                </div>
            `;

            // Bind click to open Digital Tag/QR modal
            card.querySelector(".view-identity-btn").addEventListener("click", function() {
                openQRHistoryModal(this.getAttribute("data-asset-id"));
            });

            container.appendChild(card);
        });
    }

    // Asset grid search event bindings
    document.getElementById("asset-search-input").addEventListener("input", renderAssetsGrid);
    document.getElementById("asset-type-filter").addEventListener("change", renderAssetsGrid);
    document.getElementById("asset-status-filter").addEventListener("change", renderAssetsGrid);

    /* ==========================================
       QR CODE & LIFECYCLE TIMELINE TIMELINE
       ========================================== */
    const qrModal = document.getElementById("qr-history-modal");
    const closeQrModalBtn = document.getElementById("close-qr-history-modal-btn");

    closeQrModalBtn.addEventListener("click", () => qrModal.classList.add("hide"));
    qrModal.addEventListener("click", function(e) {
        if (e.target === this) this.classList.add("hide");
    });

    function openQRHistoryModal(assetId) {
        const asset = state.assets.find(a => a.id === assetId);
        if (!asset) return;

        // Set labels
        document.getElementById("qr-modal-caption").innerText = asset.code;
        document.getElementById("qr-modal-name").innerText = asset.name;
        document.getElementById("qr-modal-campus").innerText = asset.campus.toUpperCase() + " Campus";
        document.getElementById("qr-modal-room").innerText = asset.room;
        document.getElementById("qr-modal-reg-date").innerText = asset.registeredAt;
        
        const statusPill = document.getElementById("qr-modal-status");
        statusPill.className = `status-pill status-${asset.status}`;
        statusPill.innerText = asset.status;

        // Generate REAL QR Code with public URL
        const publicUrl = getPublicAssetUrl(asset.id);
        generateRealQR("simulated-qr-svg-holder", publicUrl);

        // Set public link field
        const linkInput = document.getElementById("qr-modal-public-link");
        if (linkInput) linkInput.value = publicUrl;

        // Copy link button
        const copyBtn = document.getElementById("copy-public-link-btn");
        if (copyBtn) {
            copyBtn.onclick = function() {
                navigator.clipboard.writeText(publicUrl).then(() => {
                    copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
                    setTimeout(() => { copyBtn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy Link'; }, 2000);
                }).catch(() => {
                    linkInput.select();
                    document.execCommand('copy');
                    copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
                    setTimeout(() => { copyBtn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy Link'; }, 2000);
                });
            };
        }

        // Fetch Timeline Logs
        const timelineList = document.getElementById("qr-modal-timeline");
        timelineList.innerHTML = "";

        const assetLogs = state.logs.filter(l => l.assetId === asset.id);

        if (assetLogs.length === 0) {
            timelineList.innerHTML = `<p class="text-muted text-sm">No lifecycle records available.</p>`;
        } else {
            assetLogs.forEach(log => {
                const item = document.createElement("div");
                
                // Color timeline dot
                let colorClass = "timeline-operational";
                if (log.action.includes("Reported") || log.action.includes("Faulty")) {
                    colorClass = "timeline-faulty";
                } else if (log.action.includes("Maintenance") || log.action.includes("Assigned")) {
                    colorClass = "timeline-maintenance";
                }

                item.className = `timeline-item ${colorClass}`;
                item.innerHTML = `
                    <span class="timeline-time">${log.timestamp}</span>
                    <div class="timeline-content">
                        <h4>${log.action}</h4>
                        <p>${log.details}</p>
                        <span class="text-xs text-muted" style="display:block; margin-top:2px;">Logged by: ${log.user}</span>
                    </div>
                `;
                timelineList.appendChild(item);
            });
        }

        qrModal.classList.remove("hide");
    }

    /* ==========================================
       ADMIN ISSUES TRIAGE & DISPATCH WORK ORDER
       ========================================== */
    const dispatchForm = document.getElementById("assignment-action-form");

    function renderAdminIssuesView() {
        const container = document.getElementById("admin-issues-cards-container");
        container.innerHTML = "";

        const campus = getSelectedCampus();
        
        // Filter issues matching campus filter
        const filteredIssues = state.issues.filter(i => {
            const asset = state.assets.find(a => a.id === i.assetId);
            return asset && (campus === "all" || asset.campus === campus);
        });

        const pending = filteredIssues.filter(i => i.status === "Pending Assignment");
        document.getElementById("pending-issues-pill").innerText = `${pending.length} Pending`;

        if (filteredIssues.length === 0) {
            container.innerHTML = `
                <div class="text-center text-muted py-5">
                    <i class="fa-solid fa-inbox" style="font-size: 2.5rem; opacity: 0.2;"></i>
                    <p class="mt-2 text-sm">No issues reported.</p>
                </div>
            `;
            // Reset active assignment view
            document.getElementById("assignment-pane-active").classList.add("hide");
            document.getElementById("assignment-pane-empty").classList.remove("hide");
            return;
        }

        filteredIssues.forEach(issue => {
            const asset = state.assets.find(a => a.id === issue.assetId);
            const card = document.createElement("div");
            
            const isSelected = state.selectedIssueId === issue.id;
            card.className = `issue-card-item ${isSelected ? "selected" : ""}`;
            
            // Set left border indicator based on priority
            let borderCol = "var(--success-color)";
            if (issue.priority === "Medium") borderCol = "var(--warning-color)";
            if (issue.priority === "High" || issue.priority === "Critical") borderCol = "var(--danger-color)";
            card.style.borderLeftColor = borderCol;

            card.innerHTML = `
                <div class="issue-item-header">
                    <h4>${issue.title}</h4>
                    <span class="priority-pill priority-${issue.priority.toLowerCase()}">${issue.priority}</span>
                </div>
                <p>${issue.description}</p>
                <div class="issue-item-footer">
                    <span>${asset ? asset.code : "Asset"}</span>
                    <span>Status: <strong class="text-primary">${issue.status}</strong></span>
                </div>
            `;

            card.addEventListener("click", () => {
                state.selectedIssueId = issue.id;
                // re-render the issues pane to highlight selection
                renderAdminIssuesView();
                // Load assignment details
                loadAssignmentPanel(issue);
            });

            container.appendChild(card);
        });

        // Auto load selected issue if valid
        if (state.selectedIssueId) {
            const activeIssue = state.issues.find(i => i.id === state.selectedIssueId);
            if (activeIssue) loadAssignmentPanel(activeIssue);
        } else {
            document.getElementById("assignment-pane-active").classList.add("hide");
            document.getElementById("assignment-pane-empty").classList.remove("hide");
        }
    }

    function loadAssignmentPanel(issue) {
        const asset = state.assets.find(a => a.id === issue.assetId);
        
        document.getElementById("assignment-pane-empty").classList.add("hide");
        document.getElementById("assignment-pane-active").classList.remove("hide");

        // Load details
        document.getElementById("active-assign-issue-id").value = issue.id;
        document.getElementById("active-assign-title").innerText = issue.title;
        document.getElementById("active-assign-asset").innerText = asset ? `${asset.name} (${asset.code})` : "Unknown";
        document.getElementById("active-assign-location").innerText = asset ? asset.location : "Unknown";
        document.getElementById("active-assign-reporter").innerText = issue.reportedBy || "Reporter";
        document.getElementById("active-assign-date").innerText = issue.reportedAt;
        
        const priorityBadge = document.getElementById("active-assign-priority");
        priorityBadge.className = `badge priority-${issue.priority.toLowerCase()}`;
        priorityBadge.innerText = issue.priority;

        // Dynamic AI diagnostic content based on category
        const aiCategory = document.getElementById("active-assign-ai-category");
        const aiDiagnosis = document.getElementById("active-assign-ai-diagnosis");
        const aiTools = document.getElementById("active-assign-ai-tools");

        if (issue.category === "HVAC") {
            aiCategory.innerText = "HVAC Systems Diagnostics (AI-Triage)";
            aiDiagnosis.innerText = "Refrigerant compression cycle anomaly / Condensate blockage. Triage detects heat-exchange issue. Prioritize check on condenser coils.";
            aiTools.innerText = "Manifold gauge set, fin comb, drain vacuum pump, safety goggles.";
        } else if (issue.category === "Security") {
            aiCategory.innerText = "Security Surveillance Networks (AI-Triage)";
            aiDiagnosis.innerText = "Video signal loss or resolution blur. Triage predicts lens dust coating or PoE switch power drop. Inspect RJ45 termination.";
            aiTools.innerText = "PoE tester, fiber clean pen, lens blower, wire crimper.";
        } else {
            aiCategory.innerText = "General Infrastructure (AI-Triage)";
            aiDiagnosis.innerText = "Physical casing misalignment or mounting instability. Inspect fixing brackets.";
            aiTools.innerText = "Standard toolkit, structural anchors.";
        }

        // Fill Dispatch Technician Selector
        const selectTech = document.getElementById("assign-tech");
        selectTech.innerHTML = "";
        state.technicians.forEach(tech => {
            const opt = document.createElement("option");
            opt.value = tech;
            opt.innerText = tech;
            selectTech.appendChild(opt);
        });

        // Set default priority selection
        document.getElementById("assign-priority").value = issue.priority;
        document.getElementById("assign-admin-notes").value = "";
    }

    dispatchForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const issueId = document.getElementById("active-assign-issue-id").value;
        const technician = document.getElementById("assign-tech").value;
        const priority = document.getElementById("assign-priority").value;
        const notes = document.getElementById("assign-admin-notes").value.trim();

        const issue = state.issues.find(i => i.id === issueId);
        if (!issue) return;

        // Update issue fields
        issue.assignedTo = technician;
        issue.priority = priority;
        issue.status = "Assigned";
        issue.adminNotes = notes || "Inspect and resolve immediately.";
        saveStateToStorage("issues");

        // Transition parent asset status to MAINTENANCE
        const asset = state.assets.find(a => a.id === issue.assetId);
        if (asset) {
            asset.status = "maintenance";
            saveStateToStorage("assets");
            // Add timeline log for asset
            addLogEntry(asset.id, "Technician Dispatched", `Work order assigned to ${technician} by Administrator. Urgency: ${priority}. Notes: ${issue.adminNotes}`);
        }

        // Reset selections
        state.selectedIssueId = null;

        // Refresh views
        renderAdminIssuesView();
        updateDashboardStats();
    });

    /* ==========================================
       PREVENTATIVE MAINTENANCE SCHEDULING
       ========================================== */
    function renderSchedules() {
        const tbody = document.getElementById("maintenance-schedule-list");
        tbody.innerHTML = "";

        const schedules = JSON.parse(localStorage.getItem("smit_schedules")) || PRELOADED_SCHEDULES;

        schedules.forEach((sch, index) => {
            const asset = state.assets.find(a => a.id === sch.assetId);
            const tr = document.createElement("tr");

            let statClass = "status-operational";
            if (sch.status === "Overdue") statClass = "status-faulty";
            if (sch.status === "Pending") statClass = "status-maintenance";

            tr.innerHTML = `
                <td><strong>${asset ? asset.name : "Asset Code"}</strong></td>
                <td>${asset ? asset.campus.toUpperCase() : "SMIT"}</td>
                <td>${sch.type}</td>
                <td><span class="text-muted">${sch.frequency}</span></td>
                <td>${sch.lastDone}</td>
                <td><strong>${sch.nextDue}</strong></td>
                <td><span class="status-pill ${statClass}">${sch.status}</span></td>
            `;
            tbody.appendChild(tr);
        });
    }

    /* ==========================================
       TECHNICIANS DUTY ROSTER STATS (ADMIN SIDE)
       ========================================== */
    function renderTechnicians() {
        const container = document.getElementById("tech-list-container");
        container.innerHTML = "";

        state.technicians.forEach(tech => {
            const activeJobs = state.issues.filter(i => i.assignedTo === tech && i.status !== "Resolved").length;
            const resolvedJobs = state.issues.filter(i => i.assignedTo === tech && i.status === "Resolved").length;

            const card = document.createElement("div");
            card.className = "tech-profile-card glass-panel";

            card.innerHTML = `
                <div class="tech-avatar"><i class="fa-solid fa-user-gear"></i></div>
                <h4>${tech}</h4>
                <p>Lead Maintenance Specialist</p>
                <div class="tech-stats-row">
                    <div class="tech-stat-col">
                        <span>Active Orders</span>
                        <strong>${activeJobs}</strong>
                    </div>
                    <div class="tech-stat-col">
                        <span>Completed Jobs</span>
                        <strong>${resolvedJobs}</strong>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    }

    /* ==========================================
       TECHNICIAN WORKSPACE (WORK QUEUE & COMPLETION)
       ========================================== */
    const techResolutionForm = document.getElementById("tech-resolution-form");
    const techStatusButtons = document.querySelectorAll(".tech-status-btn");
    let activeTechJobStatus = "Under Inspection";

    // Toggle job status within technician workspace form
    techStatusButtons.forEach(btn => {
        btn.addEventListener("click", function() {
            techStatusButtons.forEach(b => b.classList.remove("active-toggle"));
            this.classList.add("active-toggle");
            activeTechJobStatus = this.getAttribute("data-status");
        });
    });

    function renderTechnicianQueue() {
        const container = document.getElementById("tech-jobs-container");
        container.innerHTML = "";

        // Technician is pre-logged in as Tech Bilal
        const techName = state.currentUser?.name || "Tech Bilal";
        const techIssues = state.issues.filter(i => i.assignedTo === techName && i.status !== "Resolved");

        // Update badge count
        const badge = document.getElementById("tech-badge-count");
        if (techIssues.length > 0) {
            badge.innerText = techIssues.length;
            badge.classList.remove("hide");
        } else {
            badge.classList.add("hide");
        }

        if (techIssues.length === 0) {
            container.innerHTML = `
                <div class="text-center text-muted py-5">
                    <i class="fa-solid fa-circle-check text-success" style="font-size: 2.5rem;"></i>
                    <p class="mt-2 text-sm">Your queue is empty. Good job!</p>
                </div>
            `;
            document.getElementById("tech-action-panel-active").classList.add("hide");
            document.getElementById("tech-action-panel-empty").classList.remove("hide");
            return;
        }

        techIssues.forEach(job => {
            const asset = state.assets.find(a => a.id === job.assetId);
            const card = document.createElement("div");

            const isSelected = state.selectedTechJobId === job.id;
            card.className = `tech-job-card ${isSelected ? "active-job" : ""}`;
            
            // Set left border indicator based on status
            let borderCol = "var(--border-color)";
            if (job.status === "Under Inspection") borderCol = "var(--warning-color)";
            if (job.status === "Under Maintenance") borderCol = "var(--smit-cyan)";
            card.style.borderLeftColor = borderCol;

            card.innerHTML = `
                <div class="job-card-details">
                    <h4>${job.title}</h4>
                    <p>${job.description}</p>
                    <div class="job-meta-row">
                        <span><i class="fa-solid fa-location-dot"></i> ${asset ? asset.room : "Campus"}</span>
                        <span><i class="fa-solid fa-circle-exclamation"></i> Urgency: ${job.priority}</span>
                    </div>
                </div>
                <div class="text-right">
                    <span class="status-pill status-maintenance" style="margin-bottom:6px;">${job.status}</span>
                    <button class="btn btn-sm btn-primary select-job-btn" data-job-id="${job.id}">Open</button>
                </div>
            `;

            card.querySelector(".select-job-btn").addEventListener("click", function() {
                state.selectedTechJobId = job.id;
                renderTechnicianQueue();
                loadTechnicianActionPanel(job);
            });

            container.appendChild(card);
        });

        // Autoload job details
        if (state.selectedTechJobId) {
            const activeJob = state.issues.find(i => i.id === state.selectedTechJobId);
            if (activeJob) loadTechnicianActionPanel(activeJob);
        } else {
            document.getElementById("tech-action-panel-active").classList.add("hide");
            document.getElementById("tech-action-panel-empty").classList.remove("hide");
        }
    }

    function loadTechnicianActionPanel(job) {
        const asset = state.assets.find(a => a.id === job.assetId);

        document.getElementById("tech-action-panel-empty").classList.add("hide");
        document.getElementById("tech-action-panel-active").classList.remove("hide");

        // Set active states
        document.getElementById("active-job-issue-id").value = job.id;
        document.getElementById("active-job-title").innerText = job.title;
        document.getElementById("active-job-asset-code").innerText = asset ? asset.code : "N/A";
        document.getElementById("active-job-location").innerText = asset ? asset.location : "N/A";
        document.getElementById("active-job-dispatch-notes").innerText = job.adminNotes || "None";
        document.getElementById("active-job-status").innerText = job.status;

        // Highlight active toggle buttons based on current issue status
        techStatusButtons.forEach(btn => btn.classList.remove("active-toggle"));
        if (job.status === "Under Inspection") {
            document.getElementById("status-btn-inspect").classList.add("active-toggle");
            activeTechJobStatus = "Under Inspection";
        } else if (job.status === "Under Maintenance") {
            document.getElementById("status-btn-maintain").classList.add("active-toggle");
            activeTechJobStatus = "Under Maintenance";
        } else {
            document.getElementById("status-btn-inspect").classList.add("active-toggle");
            activeTechJobStatus = "Under Inspection";
        }

        // Reset input fields
        document.getElementById("tech-notes").value = "";
        document.getElementById("tech-parts").value = "";
        document.getElementById("tech-cost").value = "";
        const techEvidenceInput = document.getElementById("tech-evidence-upload");
        if (techEvidenceInput) techEvidenceInput.value = "";
    }

    // Status transition quick updates
    techStatusButtons.forEach(btn => {
        btn.addEventListener("click", function() {
            const issueId = document.getElementById("active-job-issue-id").value;
            const job = state.issues.find(i => i.id === issueId);
            if (!job) return;

            const transitionStatus = this.getAttribute("data-status");
            job.status = transitionStatus;
            saveStateToStorage("issues");

            // Update asset log
            const asset = state.assets.find(a => a.id === job.assetId);
            if (asset) {
                addLogEntry(asset.id, "Inspection Progress", `Issue status transitioned to ${transitionStatus} by Technician ${state.currentUser?.name}.`);
            }

            document.getElementById("active-job-status").innerText = transitionStatus;
            renderTechnicianQueue();
        });
    });

    techResolutionForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const issueId = document.getElementById("active-job-issue-id").value;
        const notes = document.getElementById("tech-notes").value.trim();
        const parts = document.getElementById("tech-parts").value.trim() || "None";
        const cost = document.getElementById("tech-cost").value.trim() || "0";

        const job = state.issues.find(i => i.id === issueId);
        if (!job) return;

        // Mark work order resolved
        job.status = "Resolved";
        job.techNotes = notes;
        job.partsReplaced = parts;
        job.cost = cost;
        job.resolvedAt = new Date().toISOString().split('T')[0];

        // Handle evidence upload
        const techEvidenceInput = document.getElementById("tech-evidence-upload");
        function finalizeTechResolve() {
            saveStateToStorage("issues");

            // Transition asset status back to OPERATIONAL
            const asset = state.assets.find(a => a.id === job.assetId);
            if (asset) {
                asset.status = "operational";
                saveStateToStorage("assets");
                addLogEntry(asset.id, "Issue Resolved", `Work finalized. Replaced parts: ${parts}. Cost: PKR ${cost}. Details: ${notes}.`, state.currentUser?.name);
            }

            state.selectedTechJobId = null;
            renderTechnicianQueue();
        }

        if (techEvidenceInput && techEvidenceInput.files.length > 0) {
            const reader = new FileReader();
            reader.onload = function(ev) {
                job.evidenceUrl = ev.target.result;
                finalizeTechResolve();
            };
            reader.readAsDataURL(techEvidenceInput.files[0]);
        } else {
            finalizeTechResolve();
        }
    });

    function renderTechnicianResolvedLogs() {
        const tbody = document.getElementById("tech-resolved-history-list");
        tbody.innerHTML = "";

        const techName = state.currentUser?.name || "Tech Bilal";
        const resolvedJobs = state.issues.filter(i => i.assignedTo === techName && i.status === "Resolved");

        if (resolvedJobs.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No completed jobs logged.</td></tr>`;
            return;
        }

        resolvedJobs.forEach(job => {
            const asset = state.assets.find(a => a.id === job.assetId);
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><span class="text-sm text-muted">${job.resolvedAt}</span></td>
                <td><strong>${asset ? asset.code : "Asset"}</strong></td>
                <td>${asset ? asset.room : "Gulshan"}</td>
                <td><span class="text-sm">${job.techNotes}</span></td>
                <td><strong>PKR ${job.cost}</strong></td>
            `;
            tbody.appendChild(tr);
        });
    }

    /* ==========================================
       PUBLIC REPORTER SCANNER SIMULATOR (MOBILE MOCKUP)
       ========================================== */
    const scanSelect = document.getElementById("sim-asset-qr-select");
    const complaintForm = document.getElementById("phone-complaint-form");
    const issueTitleInput = document.getElementById("phone-issue-title");
    const issueDescInput = document.getElementById("phone-issue-desc");
    const aiFeedbackBox = document.getElementById("phone-ai-feedback");
    
    let activeAiTriageResult = {
        category: "General",
        priority: "Low",
        diagnostic: "General inspection needed by building team."
    };

    function populateReporterScannerDropdown() {
        const cctvGroup = document.getElementById("phone-optgroup-cctv");
        const hvacGroup = document.getElementById("phone-optgroup-hvac");

        cctvGroup.innerHTML = "";
        hvacGroup.innerHTML = "";

        state.assets.forEach(asset => {
            const opt = document.createElement("option");
            opt.value = asset.id;
            opt.innerText = `${asset.code} - ${asset.name}`;

            if (asset.type === "cctv") {
                cctvGroup.appendChild(opt);
            } else {
                hvacGroup.appendChild(opt);
            }
        });
    }

    function resetReporterPhoneView() {
        populateReporterScannerDropdown();
        scanSelect.value = "";
        
        // Toggle screen states inside device mockup
        document.getElementById("phone-state-scan").classList.remove("hide");
        document.getElementById("phone-state-scan").classList.add("active-state");
        document.getElementById("phone-state-report").classList.add("hide");
        document.getElementById("phone-state-report").classList.remove("active-state");
        document.getElementById("phone-state-success").classList.add("hide");
        document.getElementById("phone-state-success").classList.remove("active-state");

        complaintForm.reset();
        aiFeedbackBox.classList.add("hide");

        // Reset evidence input
        const evidenceInput = document.getElementById("phone-evidence-upload");
        if (evidenceInput) evidenceInput.value = "";
    }

    // Trigger QR Scan Selection
    scanSelect.addEventListener("change", function() {
        const assetId = this.value;
        const asset = state.assets.find(a => a.id === assetId);
        if (!asset) return;

        // Transition Screen to Form Panel
        document.getElementById("phone-state-scan").classList.remove("active-state");
        document.getElementById("phone-state-scan").classList.add("hide");
        document.getElementById("phone-state-report").classList.remove("hide");
        document.getElementById("phone-state-report").classList.add("active-state");

        // Load asset labels
        document.getElementById("phone-asset-id-val").value = asset.id;
        document.getElementById("phone-asset-title-lbl").innerText = asset.name;
        document.getElementById("phone-asset-location-lbl").innerText = asset.location;
        document.getElementById("phone-asset-code-lbl").innerText = asset.code;

        const statusLabel = document.getElementById("phone-asset-status-lbl");
        statusLabel.className = `status-pill status-${asset.status}`;
        statusLabel.innerText = asset.status;
    });

    document.getElementById("phone-cancel-report-btn").addEventListener("click", resetReporterPhoneView);
    document.getElementById("phone-reset-btn").addEventListener("click", resetReporterPhoneView);

    /* ==========================================
       REAL-TIME AI TRIAGE PARSER (WOW FACTOR)
       ========================================== */
    function performAiTriageAnalysis() {
        const title = issueTitleInput.value.toLowerCase();
        const desc = issueDescInput.value.toLowerCase();
        const text = title + " " + desc;

        // Keywords classification map
        const hvacKeywords = ["leak", "water", "cool", "hot", "temperature", "blow", "fan", "noise", "swing", "heat", "filter", "gas", "ice", "cooling"];
        const cctvKeywords = ["black", "feed", "blur", "screen", "camera", "dark", "offline", "lens", "wire", "night", "glitch", "static", "recording"];

        let isHvac = false;
        let isCctv = false;

        hvacKeywords.forEach(kw => { if (text.includes(kw)) isHvac = true; });
        cctvKeywords.forEach(kw => { if (text.includes(kw)) isCctv = true; });

        // Build predictions
        if (isHvac) {
            activeAiTriageResult.category = "HVAC";
            // Set priority based on critical terms
            if (text.includes("leak") || text.includes("water") || text.includes("hot") || text.includes("burning")) {
                activeAiTriageResult.priority = "High";
                activeAiTriageResult.diagnostic = "Leakage / thermal anomaly detected. MaintainIQ AI recommends immediate drain hose flush and condenser breaker check.";
            } else {
                activeAiTriageResult.priority = "Medium";
                activeAiTriageResult.diagnostic = "Low airflow predicted. Check standard filter debris level and remote control setting configurations.";
            }
        } else if (isCctv) {
            activeAiTriageResult.category = "Security";
            if (text.includes("black") || text.includes("offline") || text.includes("no feed")) {
                activeAiTriageResult.priority = "Critical";
                activeAiTriageResult.diagnostic = "Signal blackout detected. Triage suggests checking PoE network switches and RJ45 crimping stability.";
            } else {
                activeAiTriageResult.priority = "Medium";
                activeAiTriageResult.diagnostic = "Lens blur or misalignment. Verify structural brackets and polish lens dome with clean microfiber.";
            }
        } else {
            // Default Fallback
            activeAiTriageResult.category = "General";
            activeAiTriageResult.priority = "Low";
            activeAiTriageResult.diagnostic = "Generic issue logged. MaintainIQ routes ticket to dispatcher for standard visual inspections.";
        }

        // Apply triaged fields to phone view
        document.getElementById("phone-triage-category").innerText = activeAiTriageResult.category;
        document.getElementById("phone-triage-priority").innerText = activeAiTriageResult.priority;
        document.getElementById("phone-triage-diagnostic-lbl").innerText = activeAiTriageResult.diagnostic;

        // Show AI box with transition animation
        if (text.length > 5) {
            aiFeedbackBox.classList.remove("hide");
        } else {
            aiFeedbackBox.classList.add("hide");
        }
    }

    // Bind real-time keyboard inputs to run Triage simulation
    issueTitleInput.addEventListener("input", performAiTriageAnalysis);
    issueDescInput.addEventListener("input", performAiTriageAnalysis);

    // Form Submission
    complaintForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const assetId = document.getElementById("phone-asset-id-val").value;
        const reporterName = document.getElementById("reporter-name").value.trim();
        const title = issueTitleInput.value.trim();
        const desc = issueDescInput.value.trim();

        const asset = state.assets.find(a => a.id === assetId);
        if (!asset) return;

        // Generate Ticket ID
        const ticketCode = `TKT-${Math.floor(1000 + Math.random() * 9000)}`;

        const newIssue = {
            id: `issue-${Math.floor(Math.random() * 10000000)}`,
            assetId: asset.id,
            title,
            description: desc,
            category: activeAiTriageResult.category,
            priority: activeAiTriageResult.priority,
            status: "Pending Assignment",
            assignedTo: "",
            reportedBy: reporterName,
            reportedAt: new Date().toISOString().split('T')[0] + " " + new Date().toTimeString().split(' ')[0].substring(0, 5),
            resolvedAt: "",
            techNotes: "",
            partsReplaced: "",
            cost: 0,
            evidenceUrl: ""
        };

        // Handle evidence upload
        const evidenceInput = document.getElementById("phone-evidence-upload");
        function finalizeReport() {
            state.issues.push(newIssue);
            saveStateToStorage("issues");

            // Transition asset status to faulty
            asset.status = "faulty";
            saveStateToStorage("assets");

            // Add timeline history log
            addLogEntry(asset.id, "Issue Reported", `Issue registered by reporter (${reporterName}). Title: ${title}. AI triaged priority: ${activeAiTriageResult.priority}.`, reporterName);

            // Load Receipt values
            document.getElementById("phone-success-ticket-code").innerText = `#${ticketCode}`;
            document.getElementById("phone-success-asset").innerText = asset.name;
            
            const prioritySpan = document.getElementById("phone-success-priority");
            prioritySpan.innerText = activeAiTriageResult.priority;
            prioritySpan.className = `font-bold text-${activeAiTriageResult.priority === 'Low' ? 'muted' : (activeAiTriageResult.priority === 'Medium' ? 'warning' : 'danger')}`;

            // Shift views inside simulator
            document.getElementById("phone-state-report").classList.remove("active-state");
            document.getElementById("phone-state-report").classList.add("hide");
            document.getElementById("phone-state-success").classList.remove("hide");
            document.getElementById("phone-state-success").classList.add("active-state");
        }

        if (evidenceInput && evidenceInput.files.length > 0) {
            const reader = new FileReader();
            reader.onload = function(ev) {
                newIssue.evidenceUrl = ev.target.result;
                finalizeReport();
            };
            reader.readAsDataURL(evidenceInput.files[0]);
        } else {
            finalizeReport();
        }
    });

    // Make global app helper hooks if needed externally
    window.app = {
        showSection,
        state
    };

    /* ==========================================
       INITIALIZATION
       ========================================== */
    window.addEventListener("DOMContentLoaded", () => {
        initLocalStorage();
        populateReporterScannerDropdown();
    });

})();
