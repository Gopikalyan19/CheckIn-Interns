// Mobile menu functionality
const mobileMenuBtn = document.getElementById("mobile-menu-btn")
const mobileMenu = document.getElementById("mobile-menu")
const mobileMenuClose = document.getElementById("mobile-menu-close")

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("hidden")
})

mobileMenuClose.addEventListener("click", () => {
  mobileMenu.classList.add("hidden")
})

// Close mobile menu when clicking backdrop
mobileMenu.addEventListener("click", (e) => {
  if (e.target === mobileMenu) {
    mobileMenu.classList.add("hidden")
  }
})

// Login form functionality
const database = {
  psychiatry: {
    NAVYA001: { password: "navya123", name: "Navya Mounika", role: "Psychiatrist" },
    SHIVA001: { password: "shiva123", name: "Shivaram", role: "Psychiatrist" },
    PRIYA001: { password: "priya123", name: "Shivaram", role: "Psychiatrist" },
  },
  psychology: {
    PSYCH001: { password: "psych123", name: "Dr. Rachel Green", role: "Clinical Psychologist" },
    PSYCH002: { password: "psych456", name: "Dr. James Wilson", role: "Child Psychologist" },
  },
  counseling: {
    COUN001: { password: "coun123", name: "Sarah Miller", role: "Mental Health Counselor" },
    COUN002: { password: "coun456", name: "Michael Brooks", role: "Grief Counselor" },
  },
  support: {
    SUP001: { password: "sup123", name: "Jessica Thompson", role: "Support Specialist" },
    SUP002: { password: "sup456", name: "David Anderson", role: "Guidance Expert" },
  },
  therapy: {
    THER001: { password: "ther123", name: "Lisa Parker", role: "Art Therapist" },
    THER002: { password: "ther456", name: "Robert Johnson", role: "Behavioral Therapist" },
  },
  admin: {
    ADMIN001: { password: "admin123", name: "John Administrator", role: "System Admin" },
    ADMIN002: { password: "admin456", name: "Mary Supervisor", role: "Department Admin" },
    GOPI001: { password: "gopi123", name: "Gopi Kalyan", role: "Admin" },
  },
}

const loginAttempts = {}

const loginForm = document.getElementById("loginForm")
const userIDInput = document.getElementById("userID")
const passwordInput = document.getElementById("password")
const departmentSelect = document.getElementById("department")
const errorMessage = document.getElementById("errorMessage")
const loadingSpinner = document.getElementById("loading")
const submitButton = loginForm.querySelector("button[type='submit']")

loginForm.addEventListener("submit", (event) => {
  event.preventDefault()
  authenticate()
})

function authenticate() {
  const userID = userIDInput.value.trim().toUpperCase()
  const password = passwordInput.value.trim()
  const department = departmentSelect.value

  errorMessage.classList.add("hidden")
  document.querySelectorAll("input, select").forEach((element) => {
    element.classList.remove("border-red-500")
  })

  if (loginAttempts[userID] && loginAttempts[userID] >= 3) {
    errorMessage.textContent = "Too many failed attempts. Please try again later."
    errorMessage.classList.remove("hidden")
    return
  }

  loadingSpinner.classList.remove("hidden")
  submitButton.disabled = true

  setTimeout(() => {
    let isAuthenticated = false
    let userData = null
    let redirectUrl = ""

    const departmentUsers = database[department]
    if (departmentUsers && departmentUsers[userID] && departmentUsers[userID].password === password) {
      isAuthenticated = true
      userData = {
        id: userID,
        name: departmentUsers[userID].name,
        role: departmentUsers[userID].role,
        department: department,
        isAdmin: department === "admin",
      }

      if (department === "admin") {
        const adminPages = {
          ADMIN001: "Admin/Admin-dashboard.html",
          ADMIN002: "admin002-dashboard.html",
          GOPI001: "Admin/Admin-dashboard.html",
        }
        redirectUrl = adminPages[userID] || "default-admin-dashboard.html"
      } else {
        const professionalPages = {
          NAVYA001: "Doctors/Mounika Dashboard/index.html",
          SHIVA001: "Doctors/Shivaram Dashboard/index.html",
          PRIYA001: "Doctors/Priyanka Dashboard/index.html",
        }
        redirectUrl = professionalPages[userID] || "default-professional-dashboard.html"
      }
    }

    if (isAuthenticated) {
      const sessionData = {
        userData,
        expiry: new Date().getTime() + 60 * 60 * 1000, // 1 hour expiration
      }
      sessionStorage.setItem("userInfo", JSON.stringify(sessionData))
      window.location.href = redirectUrl
    } else {
      loginAttempts[userID] = (loginAttempts[userID] || 0) + 1

      errorMessage.textContent = "Invalid credentials. Please try again."
      errorMessage.classList.remove("hidden")
      userIDInput.classList.add("border-red-500")
      passwordInput.classList.add("border-red-500")
      departmentSelect.classList.add("border-red-500")
    }

    loadingSpinner.classList.add("hidden")
    submitButton.disabled = false
  }, 1000)
}

function checkSessionExpiration() {
  const sessionData = JSON.parse(sessionStorage.getItem("userInfo"))
  if (sessionData && sessionData.expiry < new Date().getTime()) {
    sessionStorage.removeItem("userInfo")
    alert("Your session has expired. Please log in again.")
    window.location.href = "login.html"
  }
}

// Check session every minute
setInterval(checkSessionExpiration, 60000)

// Close mobile menu with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !mobileMenu.classList.contains("hidden")) {
    mobileMenu.classList.add("hidden")
  }
})

