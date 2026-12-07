const form = document.getElementById("registerForm");
const pw = document.getElementById("password");
const confirmPw = document.getElementById("confirm");
const notice = document.getElementById("notice");

function showNotice(message) {
  notice.textContent = message;
  notice.hidden = false;
}

function validateMatch() {
  confirmPw.setCustomValidity(
    confirmPw.value && confirmPw.value !== pw.value
      ? "Passwords do not match."
      : ""
  );
}

pw.addEventListener("input", validateMatch);
confirmPw.addEventListener("input", validateMatch);

document.querySelectorAll("[data-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const field = document.getElementById(button.dataset.toggle);
    const show = field.type === "password";

    field.type = show ? "text" : "password";
    button.setAttribute("aria-pressed", String(show));
    button.setAttribute(
      "aria-label",
      (show ? "Hide " : "Show ") +
        (field.id === "confirm" ? "confirm password" : "password")
    );
  });
});


form.addEventListener("submit", async event => {
 event.preventDefault();
 validateMatch();
 if (!form.reportValidity()) return;
 const button=form.querySelector('[type="submit"]');button.disabled=true;
 showNotice("Please wait…");
 try {
  if(location.protocol==='file:') throw new Error('Open this page through the PHP server (http://127.0.0.1:8001), not directly as a file.');
  const api='/backend/api.php?action=';
  const session=await (await fetch(api+'session')).json();if(!session.ok) throw new Error(session.error);
  const response=await fetch(api+'register',{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':session.data.csrf},body:JSON.stringify({name:form.elements.name.value.trim(),email:form.elements.email.value.trim(),role:form.elements.role.value,password:pw.value,confirm:confirmPw.value,terms:form.elements.terms.checked})});
  const result=await response.json();if(!response.ok||!result.ok) throw new Error(result.error||'Request failed.');
  form.reset(); validateMatch(); showNotice("Account created successfully! Please log in.");
 } catch(e) {showNotice(e.message);} finally {button.disabled=false;}
});

document.querySelectorAll("[data-preview]").forEach((button) => {
  button.addEventListener("click", () => {
    showNotice(button.dataset.preview);
  });
});