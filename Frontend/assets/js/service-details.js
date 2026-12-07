(async () => {
  const main = document.querySelector("main");
  const id = new URLSearchParams(location.search).get("id");
  const query = (selector) => main.querySelector(selector);
  const all = (selector) => [...main.querySelectorAll(selector)];
  const set = (selector, value) => {
    const element = query(selector);
    if (element) element.textContent = value ?? "—";
  };

  function showError(message) {
    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    const link = document.createElement("a");
    link.href = "services.html";
    link.textContent = "Back to services";

    main.replaceChildren(paragraph, link);
  }

  if (!id) {
    showError("Choose a service from the marketplace.");
    return;
  }

  try {
    const response = await fetch(
      "/backend/api.php?action=service&id=" + encodeURIComponent(id),
    );
    const json = await response.json();
    if (!json.ok) throw new Error(json.error);

    const service = json.data;

    set(".breadcrumb strong", service.name);
    set(".intro .tag", service.name.toUpperCase());
    set(".intro h1", service.title);

    all(".intro .profile-name,.seller .profile-name").forEach(
      (element) => (element.textContent = service.freelancer),
    );
    all(".intro .avatar,.seller .avatar").forEach(
      (element) =>
        (element.textContent = service.freelancer
          .split(/\s+/)
          .slice(0, 2)
          .map((word) => word[0])
          .join("")),
    );

    set(
      ".intro .profile .small",
      service.professional_title || "AI Freelancer",
    );
    set(
      ".intro .seller-rating",
      service.rating == null
        ? "Not rated"
        : "★ " + Number(service.rating).toFixed(1),
    );
    set(".cover strong", service.title);
    set(".cover p", service.name);
    set(
      ".details > p",
      service.description || "No service description.",
    );
    set(
      ".seller .profile .small",
      service.professional_title || "AI Freelancer",
    );
    set(".seller > p", service.bio || "No professional bio provided.");

    const sellerInfo = all(".seller-info b");
    sellerInfo[0].textContent = service.name;
    sellerInfo[1].textContent =
      service.rating == null
        ? "Not rated"
        : "★ " + Number(service.rating).toFixed(1) + " / 5";
    sellerInfo[2].textContent = "Not specified";

    set(".side .price", "$" + service.price + " USD");
    set(".side .panel > p", service.description || "");
    set(".price-meta span:first-child", service.days + " days delivery");
    set(".price-meta span:last-child", service.revisions + " revisions");

    all(".deliverables,.details .skills,.side .checks").forEach((element) =>
      element.replaceChildren(),
    );
    const deliverables = query(".deliverables");
    if (deliverables) {
      for (const d of service.deliverables || []) {
        const item = document.createElement("li"); item.textContent = d.deliverable_text; deliverables.append(item);
      }
      if (!(service.deliverables || []).length) set(".details h3", "Deliverables to be agreed with the freelancer");
    }
    all(".reviews article").forEach((element) => element.remove());
    set(
      ".reviews .rating",
      service.rating == null
        ? "Not rated"
        : "★ " + Number(service.rating).toFixed(1),
    );
    set(
      ".reviews > .small",
      "Rating shown is the freelancer’s overall rating.",
    );

    query('[data-action="project"]').onclick = () => {
      location.href = "login.html";
    };

    for (const action of ["request", "contact"]) {
      const button = query('[data-action="' + action + '"]');
      button.disabled = true;
      button.title =
        "Use Post a project; service checkout and messaging are not implemented.";
    }

    set(".side .note", "Use Post a project to work with AI freelancers.");
  } catch (error) {
    showError(error.message);
  }
})();

// The public marketplace remains accessible to signed-in users and guests.
import("/frontend/assets/js/public-session.js")
  .then(({ initPublicSession }) => initPublicSession())
  .catch((error) => console.warn("Public navigation:", error.message));
