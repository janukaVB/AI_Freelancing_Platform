const pw = document.getElementById("password");
const toggle = document.getElementById("toggle");
const notice = document.getElementById("notice");

function showNotice(message) {
  notice.textContent = message;
  notice.hidden = false;
}

toggle.addEventListener("click", () => {
  const show = pw.type === "password";

  pw.type = show ? "text" : "password";
  toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
  toggle.setAttribute("aria-pressed", String(show));
});

const form = document.getElementById("loginForm");
form.addEventListener("submit", async event => {
 event.preventDefault();
 
 if (!form.reportValidity()) return;
 const button=form.querySelector('[type="submit"]');button.disabled=true;
 showNotice("Please wait…");
 try {
  if(location.protocol==='file:') throw new Error('Open this page through the PHP server (http://127.0.0.1:8001), not directly as a file.');
  const api='/backend/api.php?action=';
  const session=await (await fetch(api+'session')).json();if(!session.ok) throw new Error(session.error);
  const response=await fetch(api+'login',{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':session.data.csrf},body:JSON.stringify({email:form.elements.email.value.trim(),password:pw.value})});
  const result=await response.json();if(!response.ok||!result.ok) throw new Error(result.error||'Request failed.');
  location.href="/"+result.data.dashboard;
 } catch(e) {showNotice(e.message);} finally {button.disabled=false;}
});

document.querySelectorAll("[data-preview]").forEach((button) => {
  button.addEventListener("click", () => {
    showNotice(button.dataset.preview);
  });
});