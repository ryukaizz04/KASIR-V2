(function () {
  const SESSION_KEY = "fintrack_session_user";
  const LEGACY_KEY = "loggedInUser";

  function getCurrentUser() {
    try {
      const s = sessionStorage.getItem(SESSION_KEY) || sessionStorage.getItem(LEGACY_KEY);
      if (s && s.trim()) return s.trim();
      const l = localStorage.getItem(SESSION_KEY);
      if (l && l.trim()) return l.trim();
    } catch (e) {}
    return null;
  }

  function setCurrentUser(username, remember = false) {
    const clean = String(username || "").trim();
    if (!clean) return;
    try {
      sessionStorage.setItem(SESSION_KEY, clean);
      sessionStorage.setItem(LEGACY_KEY, clean);
      if (remember) {
        localStorage.setItem(SESSION_KEY, clean);
      }
    } catch (e) {}
  }

  function logoutUser() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(LEGACY_KEY);
      localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
    window.location.replace("login.html");
  }

  function requireAuth(targetElementId) {
    const user = getCurrentUser();
    if (!user) {
      window.location.replace("login.html");
      return null;
    }
    if (targetElementId) {
      const el = document.getElementById(targetElementId);
      if (el) el.textContent = user;
    }
    return user;
  }

  function redirectIfAuthenticated(targetPage = "dasboard.html") {
    const user = getCurrentUser();
    if (user) {
      window.location.replace(targetPage);
    }
  }

  window.getCurrentUser = getCurrentUser;
  window.setCurrentUser = setCurrentUser;
  window.logoutUser = logoutUser;
  window.requireAuth = requireAuth;
  window.redirectIfAuthenticated = redirectIfAuthenticated;
})();
