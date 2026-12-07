// The public home page Post a project button always opens the login page.
document.querySelectorAll('a[href="../client/post-project.html"]').forEach(a => { a.href = 'login.html'; });

// The public marketplace remains accessible to signed-in users and guests.
import("/frontend/assets/js/public-session.js")
  .then(({ initPublicSession }) => initPublicSession())
  .catch((error) => console.warn("Public navigation:", error.message));
