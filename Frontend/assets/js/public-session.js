// Keep the public marketplace navigation in sync with the PHP login session.
// Do not create or clear sessions in JavaScript; logout uses the protected API.
const api = "/backend/api.php?action=";
const dashboards = {
  client: "/frontend/client/dashboard.html",
  freelancer: "/frontend/freelancer/dashboard.html",
  admin: "/frontend/admin/dashboard.html",
  manager: "/frontend/manager/dashboard.html",
};

export async function getPublicSession() {
  const response = await fetch(api + "session", {
    credentials: "same-origin",
    cache: "no-store",
  });
  const result = await response.json();
  if (!response.ok || !result.ok) {
    throw new Error(result.error || "Unable to check login session.");
  }
  return result.data;
}

let initialized = false;
export async function initPublicSession() {
  if (initialized) return;
  initialized = true;
  const header = document.querySelector("header");
  const login = header?.querySelector('a[href="login.html"]');
  const signup = header?.querySelector('a[href="register.html"]');
  const brand = header?.querySelector("a.brand");
  if (!login || !signup) return;
  const original = {
    login: login.textContent,
    signup: signup.textContent,
    brand: brand?.getAttribute("href"),
    loginTitle: login.getAttribute("title"),
  };
  function showGuest() {
    login.textContent = original.login;
    login.href = "login.html";
    if (original.loginTitle === null) login.removeAttribute("title");
    else login.setAttribute("title", original.loginTitle);
    signup.textContent = original.signup;
    signup.href = "register.html";
    signup.onclick = null;
    if (brand && original.brand !== null) brand.href = original.brand;
  }
  async function refresh() {
    try {
      const session = await getPublicSession();
      const user = session.user;
      const dashboard = user && Object.hasOwn(dashboards, user.role)
        ? dashboards[user.role] : null;
      if (!dashboard) {
        showGuest();
        return;
      }
      login.textContent = "Dashboard";
      login.href = dashboard;
      login.title = "Signed in as " + user.name;
      if (brand) brand.href = dashboard;
      signup.textContent = "Sign out";
      signup.href = "/frontend/Public/login.html";
      signup.onclick = async (event) => {
        event.preventDefault();
        if (signup.dataset.busy === "1") return;
        signup.dataset.busy = "1";
        try {
          // Fetch the latest token in case another tab renewed the session.
          const current = await getPublicSession();
          if (current.user) {
            const response = await fetch(api + "logout", {
              method: "POST",
              credentials: "same-origin",
              headers: {
                "Content-Type": "application/json",
                "X-CSRF-Token": current.csrf,
              },
              body: "{}",
            });
            const result = await response.json();
            if (!response.ok || !result.ok) {
              throw new Error(result.error || "Sign out failed.");
            }
          }
          location.replace("/frontend/Public/login.html");
        } catch (error) {
          alert(error.message);
        } finally {
          delete signup.dataset.busy;
        }
      };
    } catch (error) {
      // A failed session check is not a logout. Leave the current navigation intact.
      console.warn("ProLancelk session check:", error.message);
    }
  }
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) void refresh();
  });
  await refresh();
}
