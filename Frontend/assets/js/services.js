/* Live marketplace, using the existing search/filter HTML. */
(() => {
  const icons = {
    chat:
      '<rect x="7" y="9" width="48" height="34" rx="5"/>' +
      '<path d="m15 43-3 10 14-10M17 20h28M17 30h20"/>',
    chart:
      '<path d="M8 9v45h48M14 43l13-16 12 7 16-20"/>' +
      '<circle cx="27" cy="27" r="3"/>' +
      '<circle cx="39" cy="34" r="3"/>' +
      '<circle cx="55" cy="14" r="3"/>',
    bars:
      '<path d="M8 9v45h48"/>' +
      '<rect x="15" y="34" width="9" height="20"/>' +
      '<rect x="29" y="22" width="9" height="32"/>' +
      '<rect x="43" y="12" width="9" height="42"/>',
    eye:
      '<rect x="7" y="12" width="50" height="40" rx="4"/>' +
      '<circle cx="45" cy="22" r="4"/>' +
      '<path d="m8 46 15-19 11 13 8-8 14 14"/>',
    text:
      '<rect x="10" y="7" width="44" height="50" rx="4"/>' +
      '<path d="M18 19h28M18 29h28M18 39h18M18 48h23"/>',
    network:
      '<path d="M10 15 32 10 54 20 46 46 24 54 10 35 10 15 32 32 54 20M32 10v22l14 14M10 35l22-3-8 22"/>' +
      '<g fill="currentColor">' +
      '<circle cx="10" cy="15" r="3"/>' +
      '<circle cx="32" cy="10" r="3"/>' +
      '<circle cx="54" cy="20" r="3"/>' +
      '<circle cx="46" cy="46" r="3"/>' +
      '<circle cx="24" cy="54" r="3"/>' +
      '<circle cx="10" cy="35" r="3"/>' +
      '<circle cx="32" cy="32" r="4"/>' +
      "</g>",
  };

  const service = location.pathname.endsWith("/services.html");
  const $ = (id) => document.getElementById(id);
  const target = $("results");
  let records = [];
  let category = new URLSearchParams(location.search).get("category") || "";

  if (category === "Language Processing") {
    category = "Natural Language Processing";
  }

  const node = (tag, text, cls) => {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (cls) element.className = cls;
    return element;
  };

  const api = async (action) => {
    const response = await fetch("/backend/api.php?action=" + action);
    const json = await response.json();
    if (!response.ok || !json.ok) {
      throw new Error(json.error || "Could not load database records.");
    }
    return json.data;
  };

  function render() {
    const query = $("search").value.trim().toLowerCase();
    const band =
      document.querySelector(
        "[name=" + (service ? "price" : "budget") + "]:checked",
      )?.value || "all";
    const selectedSkills = [
      ...document.querySelectorAll("[name=skill]:checked"),
    ].map((input) => input.value.toLowerCase());
    const sort = $("sort").value;

    let items = records.filter((record) => {
      const text = [
        record.title,
        record.description,
        record.name,
        record.service,
        record.client,
        record.freelancer,
        record.skills,
      ]
        .join(" ")
        .toLowerCase();
      const value = Number(service ? record.price : record.budget);
      const low = service ? 100 : 250;
      const high = service ? 250 : 500;

      if (query && !text.includes(query)) return false;
      if (
        category &&
        (service ? record.category : record.service) !== category
      ) {
        return false;
      }
      if (
        (band === "low" && value >= low) ||
        (band === "mid" && (value < low || value > high)) ||
        (band === "high" && value <= high)
      ) {
        return false;
      }

      if (service) {
        const days =
          document.querySelector("[name=days]:checked")?.value || "all";
        return (
          (days === "all" || Number(record.days) <= Number(days)) &&
          Number(record.rating || 0) >= Number($("rating").value)
        );
      }

      const due = $("deadline").value;
      return (
        (due === "all" || record.days <= Number(due)) &&
        selectedSkills.every((skill) =>
          (record.skills || "").toLowerCase().split(", ").includes(skill),
        )
      );
    });

    const sorters = {
      price: (a, b) => a.price - b.price,
      rating: (a, b) => Number(b.rating) - Number(a.rating),
      days: (a, b) => a.days - b.days,
      high: (a, b) => b.budget - a.budget,
      low: (a, b) => a.budget - b.budget,
      deadline: (a, b) => a.days - b.days,
    };
    if (sorters[sort]) items.sort(sorters[sort]);

    target.replaceChildren();
    $("count").textContent =
      items.length + " " + (service ? "services" : "projects") + " found";
    $("endnote").textContent = items.length
      ? "Live results from SQL Server"
      : "No matching records.";

    for (const [index, record] of items.entries()) {
      const article = node("article", undefined, "card");
      const recordCategory =
        record.category || record.service || record.name || "AI";
      const link = node(
        "a",
        service ? "View details ↗" : "View project ↗",
        "details",
      );
      link.href =
        (service ? "service_details.html" : "project-details.html") +
        "?id=" +
        encodeURIComponent(record.id);

      if (service) {
        const cover = node(
          "div",
          undefined,
          "cover" + (index % 2 ? " light" : ""),
        );
        const coverText = node("div");
        coverText.append(
          node("small", recordCategory.toUpperCase()),
          node("strong", record.name || recordCategory),
        );

        const svg = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "svg",
        );
        for (const [key, value] of Object.entries({
          viewBox: "0 0 64 64",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.5",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true",
        })) {
          svg.setAttribute(key, value);
        }

        const icon = /chat|generative/i.test(recordCategory)
          ? "chat"
          : /vision|image/i.test(recordCategory)
            ? "eye"
            : /language|nlp/i.test(recordCategory)
              ? "text"
              : /deep/i.test(recordCategory)
                ? "network"
                : /data/i.test(recordCategory)
                  ? "bars"
                  : "chart";
        svg.innerHTML = icons[icon];
        cover.append(coverText, svg);

        const body = node("div", undefined, "cardbody");
        const profile = node("div", undefined, "profile");
        profile.append(
          node(
            "span",
            String(record.freelancer || "")
              .split(/\s+/)
              .slice(0, 2)
              .map((name) => name[0])
              .join(""),
            "avatar",
          ),
          document.createTextNode(record.freelancer || ""),
        );

        const meta = node("div", undefined, "meta");
        meta.append(
          node(
            "b",
            record.rating == null
              ? "Not rated"
              : "★ " + Number(record.rating).toFixed(1),
          ),
          node("span", record.days + " days delivery"),
        );

        const bottom = node("div", undefined, "bottom");
        const price = node("div", undefined, "price");
        price.append(
          node("small", "Starting at"),
          node("b", "$" + record.price),
        );
        bottom.append(price, link);
        body.append(
          profile,
          node("h3", record.title),
          node("p", record.description || "", "description"),
          meta,
          bottom,
        );
        article.append(cover, body);
      } else {
        const top = node("div", undefined, "cardtop");
        top.append(
          node("span", recordCategory, "category"),
          node("span", "Open", "posted"),
        );

        const skills = node("div", undefined, "skills");
        for (const skill of (record.skills || "")
          .split(", ")
          .filter(Boolean)) {
          skills.append(node("span", skill, "skill"));
        }

        const facts = node("div", undefined, "facts");
        for (const [label, value] of [
          ["Fixed budget", "$" + record.budget],
          ["Apply by", record.deadline],
        ]) {
          const fact = node("div");
          fact.append(node("small", label), node("strong", value));
          facts.append(fact);
        }

        const bottom = node("div", undefined, "bottom");
        const status = node("span", undefined, "status");
        status.append(
          node("span", undefined, "dot"),
          document.createTextNode(
            (record.proposal_count || 0) + " proposals",
          ),
        );
        bottom.append(status, link);
        article.append(
          top,
          node("h3", record.title),
          node("div", record.client, "company"),
          node("p", record.description || "", "description"),
          skills,
          facts,
          bottom,
        );
      }

      target.append(article);
    }

    if (!items.length) {
      target.append(
        node(
          "div",
          "No matching records. Try another search or clear the filters.",
          "empty",
        ),
      );
    }
  }

  function categories() {
    const box = $("categories");
    box.replaceChildren();
    const values = [
      "",
      ...new Set(
        records.map((record) => (service ? record.category : record.service))
          .filter(Boolean),
      ),
    ];

    for (const value of values) {
      const button = node(
        "button",
        value || "All " + (service ? "services" : "projects"),
        "chip",
      );
      button.type = "button";
      button.classList.toggle("active", value === category);
      button.setAttribute("aria-pressed", String(value === category));
      button.onclick = () => {
        category = value;
        categories();
        render();
      };
      box.append(button);
    }
  }

  $("searchform").addEventListener("submit", (event) => {
    event.preventDefault();
    render();
  });
  $("search").addEventListener("input", render);
  document
    .querySelectorAll('input[type="radio"], input[type="checkbox"], select')
    .forEach((input) => input.addEventListener("change", render));
  $("reset").onclick = () => {
    $("search").value = "";
    category = "";
    document
      .querySelectorAll('input[type="radio"]')
      .forEach((input) => (input.checked = input.value === "all"));
    document
      .querySelectorAll('input[type="checkbox"]')
      .forEach((input) => (input.checked = false));
    document
      .querySelectorAll("select")
      .forEach((select) => (select.selectedIndex = 0));
    categories();
    render();
  };

  api(service ? "explore_services" : "explore_projects")
    .then((data) => {
      records = data.map((record) => ({
        ...record,
        days: service
          ? Number(record.days)
          : Math.ceil(
              (Date.parse(record.deadline + "T23:59:59") - Date.now()) /
                86400000,
            ),
      }));
      if (
        category &&
        !records.some(
          (record) =>
            (service ? record.category : record.service) === category,
        )
      ) {
        category = "";
      }
      categories();
      render();
    })
    .catch((error) => {
      $("count").textContent = "Cannot load records";
      target.textContent = error.message;
    });
})();

// The public marketplace remains accessible to signed-in users and guests.
import("/frontend/assets/js/public-session.js")
  .then(({ initPublicSession }) => initPublicSession())
  .catch((error) => console.warn("Public navigation:", error.message));
