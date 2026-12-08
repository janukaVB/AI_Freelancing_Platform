/* Live SQL Server workspace. Original HTML/CSS files are retained on disk. */
(() => {
  "use strict";
  const path = location.pathname.replace(/^\//, ""),
    role = path.split("/")[1],
    page = path.split("/").pop();
  const main =
    document.querySelector(".content") || document.querySelector("main");
  const api = "/backend/api.php";
  let csrf = "",
    user = null,
    root;

  // DOM helpers
  const el = (tag, text, cls) => {
    const x = document.createElement(tag);
    if (text !== undefined) x.textContent = text;
    if (cls) x.className = cls;
    return x;
  };
  const qs = (s, scope = main) => scope?.querySelector(s),
    qa = (s, scope = main) => [...(scope?.querySelectorAll(s) || [])];
  const put = (x, v) => {
    if (x) x.textContent = v ?? "—";
  };
  const val = (n) => qs(`[name="${n}"]`)?.value ?? "";
  function fill(n, v) {
    const x = qs(`[name="${n}"]`);
    if (x) x.value = v ?? "";
    return x;
  }

  // API helpers
  async function get(action, params = {}) {
    const r = await fetch(
      api + "?" + new URLSearchParams({ action, ...params }),
    );
    const j = await r.json();
    if (!r.ok || !j.ok) {
      const e = new Error(j.error || "Request failed");
      e.status = r.status;
      throw e;
    }
    return j.data;
  }
  async function post(action, body) {
    const r = await fetch(api + "?action=" + action, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf },
      body: JSON.stringify(body),
    });
    const j = await r.json();
    if (!r.ok || !j.ok) throw new Error(j.error || "Request failed");
    return j.data;
  }

  // Shared UI helpers
  function say(msg) {
    const t = document.getElementById("toast");
    if (t) {
      t.textContent = msg;
      t.hidden = false;
      setTimeout(() => (t.hidden = true), 5000);
    } else alert(msg);
  }
  function card(title) {
    const s = el("section", undefined, "card");
    s.style.marginBottom = "16px";
    s.append(el("h2", title));
    root.append(s);
    return s;
  }
  function button(label, fn) {
    const b = el("button", label, "btn");
    b.type = "button";
    b.addEventListener("click", async () => {
      b.disabled = true;
      try {
        await fn();
      } catch (e) {
        say(e.message);
      } finally {
        b.disabled = false;
      }
    });
    return b;
  }
  function link(label, url) {
    const a = el("a", label, "btn secondary");
    a.href = url;
    return a;
  }
  function write(action, data, message) {
    return async () => {
      const result = await post(action, data);
      say(result.message || message || "Saved successfully.");
      await load();
    };
  }
  const label = (k) =>
    k.replaceAll("_", " ").replace(/^./, (x) => x.toUpperCase());
  function table(title, items, actions = null) {
    const s = card(title);
    if (!items?.length) {
      s.append(el("p", "No records yet.", "tiny"));
      return s;
    }
    const columns = Object.keys(items[0]).filter(
      (k) =>
        !["client_user_id", "freelancer_user_id", "description"].includes(k),
    );
    const wrap = el("div");
    wrap.style.overflowX = "auto";
    const t = el("table");
    const head = el("thead"),
      hr = el("tr");
    columns.forEach((k) => hr.append(el("th", label(k))));
    if (actions) hr.append(el("th", "Actions"));
    head.append(hr);
    t.append(head);
    const body = el("tbody");
    for (const r of items) {
      const tr = el("tr");
      columns.forEach((k) => tr.append(el("td", r[k] ?? "—")));
      if (actions) {
        const td = el("td");
        td.append(...actions(r));
        tr.append(td);
      }
      body.append(tr);
    }
    t.append(body);
    wrap.append(t);
    s.append(wrap);
    return s;
  }
  function detail(title, data) {
    const s = card(title);
    for (const [k, v] of Object.entries(data)) {
      if (v === null || typeof v === "object" || k.endsWith("_user_id"))
        continue;
      const p = el("p");
      p.append(
        el("strong", label(k) + ": "),
        document.createTextNode(String(v)),
      );
      s.append(p);
    }
    return s;
  }
  const opts = (items, key = "name") =>
    items.map((x) => [x.id, x[key] || x.title || x.id]);
  const choices = (...items) => items.map((x) => [x, x]);
  function field(
    name,
    title,
    type = "text",
    value = "",
    options = null,
    required = true,
  ) {
    return { name, title, type, value, options, required };
  }
  function form(title, fields, action, submit = "Save", map = (x) => x) {
    const s = card(title),
      f = el("form"),
      g = el("div", undefined, "formgrid");
    for (const a of fields) {
      const w = el("div", undefined, "field");
      const id = "live-" + action + "-" + a.name;
      const l = el("label", a.title);
      l.htmlFor = id;
      let i = el(
        a.options ? "select" : a.type === "textarea" ? "textarea" : "input",
      );
      i.id = id;
      i.name = a.name;
      if (a.options) {
        if (a.type === "multiple") i.multiple = true;
        else {
          const o = el("option", "Select…");
          o.value = "";
          i.append(o);
        }
        for (const [v, t] of a.options) {
          const o = el("option", t);
          o.value = v;
          i.append(o);
        }
      } else if (a.type !== "textarea") {
        i.type = a.type;
        if (a.type === "number") {
          i.step = "any";
          i.min = "0";
        }
      }
      i.required = a.required;
      if (a.type === "multiple") {
        for (const o of i.options)
          o.selected = (a.value || []).map(String).includes(o.value);
      } else i.value = a.value ?? "";
      w.append(l, i);
      g.append(w);
    }
    f.append(g);
    const b = el("button", submit, "btn");
    b.type = "submit";
    f.append(b);
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      b.disabled = true;
      try {
        const d = {};
        for (const a of fields) {
          const i = f.elements[a.name];
          d[a.name] = i.multiple
            ? [...i.selectedOptions].map((o) => o.value)
            : i.value;
        }
        const r = await post(action, map(d));
        say(r.message || "Saved successfully.");
        await load();
      } catch (e) {
        say(e.message);
      } finally {
        b.disabled = false;
      }
    });
    s.append(f);
    return f;
  }
  function download(items) {
    if (!items.length) return say("No records to export.");
    const ks = Object.keys(items[0]);
    const esc = (v) =>
      '"' +
      String(v ?? "")
        .replace(/^[=+\-@]/, "'$&")
        .replaceAll('"', '""') +
      '"';
    const csv = [
      ks.map(esc).join(","),
      ...items.map((r) => ks.map((k) => esc(r[k])).join(",")),
    ].join("\r\n");
    const u = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = el("a");
    a.href = u;
    a.download = page.replace(".html", ".csv");
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  }
  const idField = (name, title, items, key = "title") =>
    field(name, title, "select", "", opts(items, key));
  function assignmentActions(r) {
    return [
      link(
        "Open workspace",
        (role === "client" ? "project-details.html" : "project-workpace.html") +
          "?id=" +
          r.id,
      ),
    ];
  }
  function proposalActions(r) {
    return r.status === "Pending" && role === "client"
      ? [
          button("Accept", async () => {
            if (
              confirm("Accept this proposal and create a demo payment record?")
            )
              await write("accept_proposal", { proposal_id: r.id })();
          }),
          button("Reject", write("reject_proposal", { proposal_id: r.id })),
        ]
      : [];
  }

  // Data formatting helpers
  const money = (v) =>
    v == null
      ? "—"
      : "$" + Number(v).toLocaleString("en-US", { maximumFractionDigits: 2 });
  const pretty = (v) => String(v ?? "—").replaceAll("_", " ");
  const initial = (v) =>
    String(v || "")
      .split(/\s+/)
      .slice(0, 2)
      .map((x) => x[0] || "")
      .join("")
      .toUpperCase();

  // Page control helpers
  function select(n, items, key = "name", value = "") {
    const x = qs(`[name="${n}"]`);
    if (!x) return;
    x.replaceChildren();
    const blank = el("option", "Select…");
    blank.value = "";
    x.append(blank);
    for (const r of items || []) {
      const o = el("option", r[key] || r.title || r.name || String(r.id));
      o.value = r.id;
      x.append(o);
    }
    x.value = String(value);
    return x;
  }
  function click(name, fn, scope = main) {
    for (const b of qa("button[data-demo]", scope).filter(
      (x) => x.dataset.demo === name,
    )) {
      b.onclick = async () => {
        b.disabled = true;
        try {
          await fn(b);
        } catch (e) {
          say(e.message);
        } finally {
          b.disabled = false;
        }
      };
    }
  }
  function unavailable(name, reason, scope = main) {
    for (const b of qa("button[data-demo]", scope).filter(
      (x) => x.dataset.demo === name,
    )) {
      b.disabled = true;
      b.title = reason;
    }
  }
  function control(name, action, read, after = null, scope = main) {
    click(
      name,
      async () => {
        const d = read();
        if (!d) return;
        const r = await post(action, d);
        say(r.message || "Saved successfully.");
        if (after) after(r);
        else await load();
      },
      scope,
    );
  }
  function originalCards(grid, items, render) {
    if (!grid) return;
    const template = grid.firstElementChild?.cloneNode(true);
    grid.replaceChildren();
    if (!items?.length) {
      grid.append(el("p", "No records yet.", "empty"));
      return;
    }
    for (const r of items) {
      const c = template
        ? template.cloneNode(true)
        : el("section", undefined, "card");
      render(c, r);
      grid.append(c);
    }
  }
  function pills(box, values) {
    if (!box) return;
    box.replaceChildren(
      ...values.filter(Boolean).map((v) => el("span", v, "chip")),
    );
  }
  function rowValue(scope, label, value) {
    const r = qa(".listrow", scope).find(
      (r) => qs("strong", r)?.textContent.trim() === label,
    );
    put(qs("p", r), value);
  }
  function fieldNote(x, msg) {
    if (!x) return;
    x.disabled = true;
    x.title = msg;
    const label = x.closest(".field")?.querySelector("label");
    if (label) label.textContent += " (not stored)";
  }
  function liveTable(items, cols, action, table = qs("table")) {
    if (!table) return;
    const body = qs("tbody", table) || table.createTBody();
    body.replaceChildren();
    const hs = qa("th", table);
    if (!items?.length) {
      const tr = el("tr"),
        td = el("td", "No records yet.");
      td.colSpan = hs.length || 1;
      tr.append(td);
      body.append(tr);
    } else
      for (const r of items) {
        const tr = el("tr");
        for (const f of cols) {
          const td = el("td");
          const v = f(r);
          if (v instanceof Node) td.append(v);
          else td.textContent = v ?? "—";
          tr.append(td);
        }
        if (action) {
          const td = el("td");
          td.append(...action(r));
          tr.append(td);
        }
        body.append(tr);
      }
    const count = table.closest(".table-card")?.querySelector(".between .tiny");
    put(count, `Showing ${items?.length || 0} records`);
  }
  const status = (r) =>
    el(
      "span",
      pretty(r.status),
      "status" +
        (["Completed", "Accepted"].includes(r.status) ? " is-final" : ""),
    );
  const projectCols = [
    (r) => r.title,
    (r) => r.client,
    status,
    (r) => money(r.budget ?? r.amount),
    (r) => r.deadline,
  ];
  const payCols = [
    (r) => r.id,
    (r) => r.title,
    (r) => r.client,
    (r) => money(r.amount),
    (r) => r.date?.slice(0, 10),
    status,
  ];
  const propCols = [
    (r) => r.id,
    (r) => r.title,
    ...(role === "freelancer" ? [] : [(r) => r.freelancer]),
    (r) => money(r.amount),
    (r) => (r.days == null ? "—" : r.days + " days"),
    status,
  ];
  const sum = (a, key = "amount") =>
    (a || []).reduce((s, r) => s + Number(r[key] || 0), 0);
  function metrics(values, notes = []) {
    qa(".metric").forEach((c, i) => {
      put(qs(".metric-value", c), values[i] ?? "—");
      put(qs(".delta", c), notes[i] || "Live database");
    });
  }
  function chart(values, labels = []) {
    const c = qs(".chart");
    if (!c) return;
    const original = qs(".barcol", c)?.cloneNode(true);
    c.replaceChildren();
    c.setAttribute("aria-label", "Live database chart");
    put(qs(".chartlegend"), "Live database records");
    if (!values.length) {
      c.append(el("p", "No chart data available.", "tiny"));
      return;
    }
    const max = Math.max(...values, 1);
    values.forEach((v, i) => {
      const b = original?.cloneNode(true) || el("div", undefined, "barcol");
      if (!qs(".bar", b)) b.append(el("div", undefined, "bar"), el("small"));
      qs(".bar", b).style.height = Math.max(0, (100 * v) / max) + "%";
      qs(".bar", b).title = String(v);
      put(qs("small", b), labels[i] || "");
      c.append(b);
    });
    put(qs(".chartlegend"), "Live database records");
  }
  function chartPayments(items) {
    const by = {};
    for (const r of items || [])
      if (r.status === "Completed" && r.date) {
        const key = r.date.slice(0, 7);
        by[key] = (by[key] || 0) + Number(r.amount || 0);
      }
    const keys = Object.keys(by).sort().slice(-6);
    chart(
      keys.map((k) => by[k]),
      keys,
    );
  }
  function bindFilters(items) {
    const bar = qs(".filterbar");
    const input = qs("input", bar),
      sel = qs("select", bar);
    let tab = "";
    const apply = () => {
      const q = (input?.value || "").toLowerCase().trim(),
        v = (sel?.selectedOptions[0]?.textContent || "").toLowerCase();
      const filter = [tab, v].filter(
        (x) => x && !x.startsWith("all") && !x.includes("select"),
      );
      qa("tbody tr").forEach((r) => {
        const t = r.textContent.toLowerCase();
        r.hidden = !t.includes(q) || filter.some((f) => !t.includes(f));
      });
    };
    if (input) input.oninput = apply;
    if (sel) sel.onchange = apply;
    click("Filter", apply);
    qa(".tab").forEach(
      (t) =>
        (t.onclick = () => {
          qa(".tab").forEach((x) => x.classList.toggle("active", x === t));
          tab = t.textContent.trim().toLowerCase();
          apply();
        }),
    );
    for (const n of [
      "Export report",
      "Export records",
      "Download history",
      "Download statement",
    ])
      click(n, () => download(items));
  }
  function projectCards(items) {
    originalCards(qs(".grid.g3"), items, (c, r) => {
      put(qs("h3", c), r.title);
      put(qs("p", c), r.client);
      put(qs(".status", c), pretty(r.status));
      put(qs(".between .tiny", c), (r.project_id || r.id));
      const progress = r.status === "Completed" ? 100 : r.progress;
      const bar = qs(".progress span", c);
      if (bar) bar.style.width = (progress ?? 0) + "%";
      put(
        qs(".between.tiny span:last-child", c),
        progress == null ? "—" : progress + "%",
      );
      const b = qa(".between", c).at(-1);
      put(qs("strong", b), money(r.amount ?? r.budget));
      const a = qs("a", c);
      if (a) {
        a.href =
          role === "freelancer"
            ? "project-workpace.html?id=" + r.id
            : r.assignment_id
              ? "project-details.html?id=" + r.assignment_id
              : "../Public/project-details.html?id=" + r.id;
        if (role === "client" && !r.assignment_id)
          a.textContent = "View project";
      }
    });
  }
  function chooseProject(d, params) {
    const a = qs(".detail-layout > .card:last-child");
    const projectList = d.projects || [];
    const selectBox = el("select");
    selectBox.id = "live-project";
    const label = el("label", "Open project");
    label.htmlFor = selectBox.id;
    const box = el("div", undefined, "field live-project-picker");
    box.append(label, selectBox);
    const blank = el("option", "Select a project…");
    blank.value = "";
    selectBox.append(blank);
    for (const p of projectList) {
      const o = el("option", p.title);
      o.value = p.id;
      selectBox.append(o);
    }
    a.prepend(box);
    const chosen = projectList.find((x) => String(x.id) === String(params.id));
    selectBox.value = chosen ? String(chosen.id) : "";
    box.hidden = !!chosen;
    const change = () => {
      const p = projectList.find((x) => String(x.id) === selectBox.value);
      put(qs("h2", a), p?.title || "Choose an open project");
      put(qs(":scope > p", a), p?.client || "");
      rowValue(
        a,
        "Budget",
        p
          ? p.budget_min != null && p.budget_max != null
            ? money(p.budget_min) + "–" + money(p.budget_max)
            : money(p.budget)
          : "—",
      );
      rowValue(a, "Timeline", p?.deadline ? "Apply by " + p.deadline : "—");
      pills(qs(".chips", a), (p?.skills || "").split(", "));
      const submit = qs('[data-demo="Submit proposal"]');
      submit.disabled = !p;
      const cancel = qs(".formactions a");
      cancel.href = p
        ? "../Public/project-details.html?id=" + p.id
        : "../Public/projects.html";
    };
    selectBox.onchange = change;
    change();
    [
      "proposed_price_usd",
      "estimated_duration_days",
      "cover_letter",
      "relevant_experience",
    ].forEach((n) => fill(n, ""));
    control(
      "Submit proposal",
      "submit_proposal",
      () => ({
        project_id: selectBox.value,
        amount: val("proposed_price_usd"),
        days: val("estimated_duration_days"),
        message: val("cover_letter"),
        experience: val("relevant_experience"),
      }),
      () => (location.href = "proposals.html"),
    );
  }
  async function preserved(d, params) {
    if (page === "submit-proposal.html") {
      chooseProject(d, params);
      return;
    }
    if (page === "post-project.html") {
      select("ai_service_category", d.services);
      fill("required_skills", "");
      const sk = qs('[name="required_skills"]');
      sk.placeholder = "Comma-separated skill names";
      const dl = el("datalist");
      dl.id = "live-skills";
      for (const r of d.skills) {
        const o = el("option");
        o.value = r.name;
        dl.append(o);
      }
      sk.setAttribute("list", dl.id);
      sk.after(dl);
      control(
        "Publish project",
        "create_project",
        () => {
          const names = sk.value
            .split(",")
            .map((x) => x.trim())
            .filter(Boolean);
          const ids = names.map(
            (n) =>
              d.skills.find((x) => x.name.toLowerCase() === n.toLowerCase())
                ?.id,
          );
          if (ids.some((x) => !x))
            throw new Error(
              "Unknown skill. Choose an existing skill name: " +
                d.skills.map((x) => x.name).join(", "),
            );
          return {
            title: val("project_title"),
            service_id: val("ai_service_category"),
            deadline: val("deadline"),
            budget_min: val("minimum_budget_usd"),
            budget_max: val("maximum_budget_usd"),
            skill_ids: [...new Set(ids)],
            description: val("project_description"),
            requirements: val("specific_requirements"),
          };
        },
        () => (location.href = "my-project.html"),
      );
      return;
    }
    if (page === "profile.html") {
      const client = role === "client";
      fill("full_name", d.name);
      fill("email_address", d.email);
      fill("phone_number", d.phone);
      fill("location", d.location);
      if (client) {
        fill("organization_name", d.organization);
        fill("organization_description", d.organization_description);
      } else {
        fill("professional_title", d.title);
        fill("professional_bio", d.bio);
      }
      const s = qs(".detail-layout > .card");
      put(qs("h2", s), d.name);
      put(qs(".avatar", s), initial(d.name));
      put(qs(".status", s), d.status);
      rowValue(s, "Member since", d.created || "—");
      if (client) rowValue(s, "Organization", d.organization || "—");
      else {
        rowValue(s, "Average rating", "");
        const r = qa(".listrow", s).at(-1);
        put(
          r?.lastElementChild,
          d.rating == null ? "Not rated" : "★ " + Number(d.rating).toFixed(1),
        );
      }
      unavailable("Change photo", "Photo upload is not implemented.");
      control("Save profile", "save_profile", () => ({
        name: val("full_name"),
        email: val("email_address"),
        phone: val("phone_number"),
        location: val("location"),
        ...(client
          ? {
              organization: val("organization_name"),
              organization_description: val("organization_description"),
            }
          : {
              title: val("professional_title"),
              bio: val("professional_bio"),
            }),
      }));
      return;
    }
    if (
      page === "skills.html" ||
      (page === "services.html" && role === "freelancer")
    ) {
      const skill = page === "skills.html",
        n = skill ? "skill" : "ai_category",
        kind = skill ? "skill" : "service";
      select(n, d.catalog);
      let listingId = "";
      if (skill) {
        const proficiency = qs('[name="proficiency"]');
        if (proficiency && ![...proficiency.options].some(o => o.value === "Expert")) proficiency.add(new Option("Expert", "Expert"));
        fill("years_of_experience", "0");
      }
      function edit(r) {
        fill(n, skill ? r.id : r.category_id);
        if (skill) {
          fill("proficiency", r.level);
          fill("years_of_experience", r.years);
        } else {
          listingId = r.id;
          fill("service_title", r.title);
          fill("starting_price_usd", r.price);
          fill("estimated_delivery_days", r.days);
          fill("description", r.description);
        }
        qs(`[name="${n}"]`).scrollIntoView({ block: "center" });
      }
      originalCards(qs(".grid.g2"), d.items, (c, r) => {
        put(qs("h3", c), skill ? r.name : r.title);
        put(qs("p", c), skill ? r.level + " · " + r.years + " years" : r.name + " · " + r.status + " · From " + money(r.price));
        put(qs(".avatar", c), initial(r.name));
        const b = qs("button", c);
        if (b) b.onclick = () => edit(r);
        const a = qs("a", c);
        if (a) a.href = "../Public/service_details.html?id=" + r.listing_id;
        const target = qs(".actions", c) || qs(".skillbox", c);
        target?.append(
          button("Remove", async () => {
            if (confirm("Remove this " + kind + "?"))
              await write("remove_" + kind, { [kind + "_id"]: r.id })();
          }),
        );
      });
      const formCard = qa(".card").find((c) => qs(`[name="${n}"]`, c));
      const add = skill ? "Add skill" : "Publish service";
      control(
        add,
        "add_" + kind,
        () =>
          skill
            ? { skill_id: val(n), level: val("proficiency"), years: val("years_of_experience") }
            : {
                service_id: val(n),
                listing_id: listingId,
                title: val("service_title"),
                price: val("starting_price_usd"),
                days: val("estimated_delivery_days"),
                description: val("description"),
              },
        null,
        formCard,
      );
      click(
        skill ? "Add skill" : "Add service",
        () => { listingId = ""; if (!skill) ["service_title","starting_price_usd","estimated_delivery_days","description"].forEach(n => fill(n,"")); qs(`[name="${n}"]`).scrollIntoView({ block: "center" }); },
        qs(".pagehead"),
      );
      click("Cancel", () => load());
      return;
    }
    if (page === "proposals.html") {
      liveTable(d, propCols, (r) => [
        ...proposalActions(r),
        button("View", () => say(r.message || "No cover letter.")),
      ]);
      if (role === "client") {
        originalCards(qs(".grid.g2"), d.slice(0, 6), (c, r) => {
          put(qs("h3", c), r.freelancer);
          put(qs(".avatar", c), initial(r.freelancer));
          put(qs(".inline p", c), pretty(r.status));
          const rows = qa(".listrow", c);
          put(rows[0]?.lastElementChild, money(r.amount));
          put(rows[1]?.lastElementChild, r.days + " days");
          put(qs(":scope > p", c), r.message || "");
          qs(".actions", c)?.replaceChildren(...proposalActions(r));
        });
      }
      bindFilters(d);
      return;
    }
    if (page === "my-projects.html" || page === "my-project.html") {
      if (role === "client") {
        const a = await get("assignments");
        for (const p of d)
          p.assignment_id = a.find(
            (x) => String(x.project_id) === String(p.id),
          )?.id;
      }
      projectCards(d);
      liveTable(d, projectCols);
      bindFilters(d);
      return;
    }
    if (page === "assignments.html") {
      liveTable(
        d.assignments,
        [
          (r) => r.id,
          (r) => r.title,
          (r) => r.freelancer,
          (r) => money(r.amount),
          (r) => r.assigned_date,
          status,
        ],
        assignmentActions,
      );
      const pending = d.proposals.filter((r) => r.status === "Pending");
      select(
        "project",
        Array.from(
          new Map(
            pending.map((r) => [
              r.project_id,
              { id: r.project_id, title: r.title },
            ]),
          ).values(),
        ),
        "title",
      );
      const change = () => {
        const list = pending
          .filter((r) => String(r.project_id) === val("project"))
          .map((r) => ({ ...r, name: r.freelancer + " · " + money(r.amount) }));
        select("accepted_proposal", list);
        fill("agreed_amount_usd", "");
      };
      qs('[name="project"]').onchange = change;
      change();
      qs('[name="accepted_proposal"]').onchange = () =>
        fill(
          "agreed_amount_usd",
          pending.find((r) => String(r.id) === val("accepted_proposal"))
            ?.amount,
        );
      qs('[name="agreed_amount_usd"]').readOnly = true;
      fieldNote(
        fill("assignment_date", ""),
        "Assignment date is set by SQL Server.",
      );
      control("Confirm assignment", "accept_proposal", () =>
        confirm("Accept this proposal and create the assignment?")
          ? { proposal_id: val("accepted_proposal") }
          : null,
      );
      return;
    }
    if (page === "payments.html") {
      const items = d.items || [];
      const paid = items.filter((r) => r.status === "Completed"),
        pending = items.filter((r) => r.status === "Pending");
      const current = new Date().toISOString().slice(0, 7);
      metrics(
        role === "freelancer"
          ? [
              money(sum(paid)),
              money(sum(paid.filter((r) => r.date?.startsWith(current)))),
              money(sum(pending)),
            ]
          : role === "client"
            ? [money(sum(paid)), money(sum(pending)), paid.length]
            : [
                money(sum(paid)),
                pending.length,
                items.filter((r) => r.status === "Failed").length,
              ],
      );
      const actions =
        role === "admin"
          ? (r) => [
              button("Review", () =>
                say("Payment " + r.id + " · " + pretty(r.status)),
              ),
            ]
          : null;
      liveTable(items, payCols, actions);
      if (role === "client") {
        const p = qs('[name="project_assignment"]');
        if (p) {
          select(
            p.name,
            pending.map((r) => ({
              ...r,
              name: r.title + " · " + money(r.amount),
            })),
          );
          const update = () => {
            const r = pending.find((x) => String(x.id) === p.value);
            for (const i of qa("input", p.closest(".card"))) {
              i.value =
                i.type === "number"
                  ? r?.amount || ""
                  : i.type === "date"
                    ? new Date().toISOString().slice(0, 10)
                    : "";
              i.readOnly = true;
            }
          };
          p.onchange = update;
          update();
          const formCard = p.closest(".card");
          qa("select", formCard)
            .filter((x) => x !== p)
            .forEach((x) => (x.disabled = true));
          const b = qa("button[data-demo]", formCard).find(
            (x) => x.dataset.demo !== "Cancel",
          );
          if (b) {
            b.textContent = "Simulate payment";
            if (!d.demo_enabled) b.disabled = true;
            else
              control(
                b.dataset.demo,
                "demo_payment",
                () =>
                  p.value &&
                  confirm("Simulate payment? No real money is transferred.")
                    ? { payment_id: p.value }
                    : null,
                null,
                formCard,
              );
          }
        }
      }
      bindFilters(items);
      return;
    }
    if (page === "reviews.html") {
      const received = d.reviews.filter((r) => r.reviewee_id === user.id),
        given = d.reviews.filter((r) => r.reviewer_id === user.id);
      metrics([
        received.length
          ? (sum(received, "rating") / received.length).toFixed(1)
          : "—",
        received.length,
        given.length,
      ]);
      originalCards(qs(".grid.g2"), received, (c, r) => {
        put(qs("h3", c), r.reviewer);
        put(qs(".avatar", c), initial(r.reviewer));
        put(qs(".inline p", c), "Assignment " + r.assignment_id);
        put(qs(".stars", c) || qs(".status", c), "★ " + r.rating);
        put(qs(":scope > p", c), r.comment);
        put(qs(":scope > .tiny", c), "Verified assignment");
      });
      select("completed_project", d.completed_assignments, "title");
      const other = qs('[name="freelancer"]');
      if (other) {
        const change = () => {
          const a = d.completed_assignments.find(
            (x) => String(x.id) === val("completed_project"),
          );
          select(
            "freelancer",
            a ? [{ id: a.id, name: a.freelancer }] : [],
            "name",
            a?.id,
          );
        };
        qs('[name="completed_project"]').onchange = change;
        change();
      }
      fill("review", "");
      control("Submit review", "submit_review", () => ({
        assignment_id: val("completed_project"),
        rating: val("rating"),
        comment: val("review"),
      }));
      return;
    }
    if (page === "project-workpace.html" || page === "project-details.html") {
      const layout = qs(".detail-layout");
      if (d.assignments) {
        layout.hidden = true;
        if (qs(".banner")) qs(".banner").hidden = true;
        put(qs("h1"), "Select a project");
        const box = el("section", undefined, "card");
        for (const r of d.assignments) box.append(...assignmentActions(r));
        if (!d.assignments.length) box.append(el("p", "No assignments yet."));
        main.append(box);
        return;
      }
      const a = d.assignment;
      put(qs("h1"), a.title);
      put(qs(".pagehead p"), "Project " + a.project_id + " · " + a.client);
      put(qs(".banner h3"), pretty(a.status));
      put(
        qs(".banner p"),
        "Assigned to " + a.freelancer + " · Due " + a.deadline,
      );
      put(qs(".banner .status"), pretty(a.status));
      const cards = qa(".detail-layout .card");
      put(qs(":scope > p", cards[0]), a.description);
      pills(qs(".chips", cards[0]), []);
      const pr =
        a.status === "Completed" ? 100 : (d.updates[0]?.progress ?? a.progress);
      const progressBar = qs(".progress span", cards[0]); if (progressBar) progressBar.style.width = (pr ?? 0) + "%";
      put(
        qs(".between.tiny span:last-child", cards[0]),
        pr == null ? "—" : pr + "%",
      );
      const milestones = cards[1];
      const tpl = qs(".listrow", milestones)?.cloneNode(true);
      qa(".listrow", milestones).forEach((x) => x.remove());
      for (const r of d.milestones) {
        const c = tpl?.cloneNode(true) || el("div", undefined, "listrow"); if (!qs("strong",c)) c.append(el("strong"),el("p"),el("span",undefined,"status"));
        put(qs("strong", c), r.title);
        put(qs("p", c), r.due);
        put(qs(".status", c), pretty(r.status));
        milestones.append(c);
      }
      if (!d.milestones.length)
        milestones.append(el("p", "No milestones recorded."));
      rowValue(cards[3], "Client", a.client);
      rowValue(cards[3], "Freelancer", a.freelancer);
      rowValue(cards[3], "Agreed budget", money(a.amount));
      rowValue(cards[3], "Due date", a.deadline);
      const payments = (await get("payments")).filter(
        (x) => String(x.assignment_id) === String(a.id),
      );
      const paid = sum(payments.filter((x) => x.status === "Completed"));
      rowValue(cards[4], "Total agreed", money(a.amount));
      rowValue(cards[4], "Paid amount", money(paid));
      rowValue(cards[4], "Outstanding", money(Math.max(0, a.amount - paid)));
      qa(".status", cards[4]).forEach((x) => x.remove());
      const progressInput = qs('[name="progress_update"]');
      if (progressInput) {
        const num = el("input"); num.name = "progress_update"; num.type = "number"; num.min = "0"; num.max = "100"; num.step = "1"; num.value = pr ?? 0;
        const label = progressInput.closest(".field")?.querySelector("label"); if (label) label.textContent = "Progress percentage (0–100)";
        progressInput.replaceWith(num);
      }
      control("Save update", "save_progress", () => ({ assignment_id: a.id, progress: val("progress_update") }));
      if (["Completed", "Cancelled"].includes(a.status)) unavailable("Save update", "Assignment is closed.");
      click("Update status", () => qs('[name="progress_update"]').focus());
      return;
    }
    if (page === "dashboard.html") {
      const projects = d.assignments || d.projects || [],
        proposals = d.proposals || [],
        payments = d.payments || [];
      if (role === "client" || role === "freelancer") {
        const paid = payments.filter((x) => x.status === "Completed");
        metrics(
          role === "client"
            ? [
                d.projects.filter((x) => x.status === "Open").length,
                proposals.filter((x) => ["Pending", "Submitted"].includes(x.status)).length,
                new Set(d.assignments.filter(x => x.status !== "Cancelled").map(x => x.freelancer_id)).size,
                money(sum(paid)),
              ]
            : [
                projects.filter(
                  (x) => !["Completed", "Cancelled"].includes(x.status),
                ).length,
                proposals.length,
                money(sum(paid)),
                d.rating == null ? "Not rated" : Number(d.rating).toFixed(1),
              ],
        );
        put(
          qs("h1"),
          (role === "client" ? "Welcome back, " : "Good to see you, ") +
            user.name.split(" ")[0] +
            ".",
        );
        liveTable(role === "client" ? d.projects : projects.filter(x => !["Completed", "Cancelled"].includes(x.status)), projectCols);
        chartPayments(payments);
        const side = qs(".dashboard-grid > .stack:last-child > .card");
        qa(".listrow", side).forEach((x) => x.remove());
        for (const r of proposals.slice(0, 3)) {
          const div = el("div", undefined, "listrow");
          div.append(
            el("strong", r.title),
            el("span", pretty(r.status), "status"),
          );
          side?.append(div);
        }
        if (!proposals.length) side?.append(el("p", "No recent proposals."));
        const strength = qs(
          ".dashboard-grid > .stack:last-child > .card:last-child",
        );
        if (role === "freelancer" && strength) {
          put(qs(".eyebrow", strength), "Profile");
          put(qs("h2", strength), "Update your profile");
          qa(".progress,.between.tiny", strength).forEach((x) => x.remove());
        }
      } else {
        const total = (x) => sum(x, "total");
        const projectCount = total(d.projects);
        const paid = d.payments.filter(x => x.status === "Completed");
        const pending = d.payments.filter(x => x.status === "Pending");
        liveTable(d.recent_projects, projectCols);
        const side = qs(".dashboard-grid > .stack:last-child > .card");
        qa(".listrow", side).forEach(x => x.remove());
        if (role === "admin") {
          metrics([total(d.users), total(d.projects.filter(x => ["Open", "Assigned", "In progress"].includes(x.status))), pending.length, d.open_complaints]);
          chart(d.projects.map(x => Number(x.total)), d.projects.map(x => x.status));
          for (const [name, value] of [["Pending accounts", d.pending_users], ["Pending payments", pending.length], ["Open complaints", d.open_complaints]]) {
            const r = el("div", undefined, "listrow"); r.append(el("strong", name), el("span", String(value))); side?.append(r);
          }
        } else {
          // There is no platform commission field or rate in the new schema.
          put(qs(".metric-label"), "Total paid volume");
          metrics([money(sum(paid)), projectCount, d.active_freelancers, projectCount ? Math.round(total(d.projects.filter(x => x.status === "Completed")) / projectCount * 100) + "%" : "—"]);
          put(qs(".dashboard-grid .panel-head h2"), "Monthly paid volume");
          chartPayments(d.payments);
          for (const category of d.categories) {
            const r = el("div", undefined, "listrow"); r.append(el("strong", category.name), el("span", category.total + " projects")); side?.append(r);
          }
          const summary = qs(".dashboard-grid > .stack:last-child > .card:last-child");
          if (summary && summary !== side) {
            put(qs("h2", summary), d.categories[0]?.total > 0 ? d.categories[0].name + " leads project count" : "No project activity yet");
            put(qs("p", summary), "Based on current project records. Platform commission is not defined in this database.");
          }
        }
      }
      return;
    }
    // Admin and manager pages: retain the original cards, tables and form sections.
    if (page === "-users.html") {
      liveTable(
        d,
        [
          (r) => r.id,
          (r) => r.name,
          (r) => r.role,
          (r) => r.email,
          status,
        ],
        (r) => [
          button("Manage", () => {
            fill("user_id", r.id);
            fill("account_status", r.status); fill("reason_or_notes", r.status_notes);
          }),
        ],
      );
      const x = qs('[name="account_status"]');
      if (x) {
        x.replaceChildren(
          ...choices("Active", "Pending", "Suspended").map(([v]) => {
            const o = el("option", v);
            o.value = v;
            return o;
          }),
        );
      }
      fill("user_id", "");
      fill("reason_or_notes", "");
      unavailable("Add account", "Register from the public registration page.");
      control("Update account", "set_active", () => ({
        user_id: val("user_id"),
        status: val("account_status"), notes: val("reason_or_notes"),
      }));
      bindFilters(d);
      return;
    }
    if (page === "-skills.html" || page === "-services.html") {
      const skill = page === "-skills.html",
        n = skill ? "skill_name" : "category_name";
      if (!skill) {
        const headers = qa("th"); ["Category ID", "Category name", "Description", "—", "Status", "Action"].forEach((v,i) => put(headers[i], v));
      }
      let id = "";
      function edit(r) {
        id = r.id;
        fill(n, r.name);
        fill("description", r.description);
        if (skill) { const c = qs('[name="category"]'); if (c && ![...c.options].some(o => o.value === r.category)) c.add(new Option(r.category,r.category)); fill("category", r.category); } else fill("category_status", r.status);
      }
      liveTable(
        d,
        skill
          ? [(r) => r.id, (r) => r.name, (r) => r.category, () => "—", status]
          : [
              (r) => r.id,
              (r) => r.name,
              (r) => r.description,
              () => "—",
              status,
            ],
        (r) => [button("Edit", () => edit(r))],
      );
      fill(n, "");
      fill("description", "");
      if (!skill) {
        const c = qs('[name="category_status"]'); c.replaceChildren(new Option("Active","Active"), new Option("Inactive","Inactive"));
      }
      click(skill ? "Add skill" : "Add category", () => {
        id = "";
        fill(n, "");
        fill("description", "");
        qs(`[name="${n}"]`).focus();
      });
      control(
        skill ? "Save skill" : "Save category",
        skill ? "save_skill" : "save_service",
        () => ({ id, name: val(n), description: val("description"), category: skill ? val("category") : "", status: skill ? (d.find(r => r.id === id)?.status || "Active") : val("category_status") }),
      );
      bindFilters(d);
      return;
    }
    if (page === "complaints.html") {
      liveTable(
        d,
        [
          (r) => r.id,
          (r) => r.user_id,
          (r) => r.assignment_id || "—",
          (r) => r.description,
          (r) => r.category,
          status,
        ],
        (r) => [
          button("Review", () => {
            fill("dispute_id", r.id);
            fill("status", r.status);
            fill("resolution_notes", r.resolution);
          }),
        ],
      );
      put(qa("th")[4], "Category");
      fill("dispute_id", "");
      fill("resolution_notes", "");
      const statusSelect = qs('[name="status"]');
      if (statusSelect) {
        statusSelect.replaceChildren(
          ...choices("Open", "Under Review", "Resolved", "Dismissed").map(
            ([v]) => {
              const o = el("option", pretty(v));
              o.value = v;
              return o;
            },
          ),
        );
      }
      control("Save resolution", "resolve_complaint", () => ({
        id: val("dispute_id"),
        status: val("status"),
        resolution: val("resolution_notes"),
      }));
      bindFilters(d);
      return;
    }
    if (page === "projects.html" && role === "admin") {
      liveTable(d, projectCols, (r) => [
        link("Review", "../Public/project-details.html?id=" + r.id),
      ]);
      metrics(
        ["Open", "In progress", "Completed"].map(
          (s) => d.filter((r) => r.status === s).length,
        ),
      );
      bindFilters(d);
      return;
    }
    if (role === "manager") {
      const range = qs('.filterbar select[aria-label="Date range"]');
      const category = qs('.filterbar select[aria-label="Category"]');
      let current = d.items;
      if (!Array.isArray(current) || !Array.isArray(d.categories)) throw new Error("Manager report backend update is missing.");
      const setOptions = (select, options) => {
        if (!select) return;
        select.replaceChildren(...options.map(([value, name]) => {
          const option = el("option", name); option.value = value; return option;
        }));
        select.disabled = false; select.removeAttribute("title");
      };
      setOptions(range, [["all","All time"],["six_months","Last 6 months"],["this_month","This month"]]);
      setOptions(category, [["","All categories"],...d.categories.map(r=>[String(r.id),r.name])]);
      const reportKind = page.replace(/-reports?\.html$/, "").replace("revenue-analysis.html", "revenue");
      const kind = ({project:"projects",freelancer:"freelancers",client:"clients",service:"services",payment:"payments",revenue:"revenue"})[reportKind];
      const draw = (items) => {
        const completed = items.filter(r=>r.status === "Completed");
        const group = (key, value = () => 1) => {
          const grouped = new Map();
          for (const r of items) {const k = key(r); grouped.set(k,(grouped.get(k)||0)+Number(value(r)||0));}
          chart([...grouped.values()],[...grouped.keys()]);
        };
        const labels = (values) => qa('.metric-label').forEach((x,i)=>put(x,values[i]));
        const notes = ["Filtered database records","Filtered database records","Filtered database records"];
        if (kind === "projects") {
          liveTable(items,projectCols);
          metrics([items.length,completed.length,items.length?Math.round(completed.length/items.length*100)+"%":"—"],notes);
          group(r=>r.status);
        } else if (kind === "freelancers") {
          liveTable(items,[(r)=>r.Freelancer_Name,(r)=>r.primary_skill||"—",(r)=>r.completed,(r)=>r.Average_Rating==null?"—":Number(r.Average_Rating).toFixed(2),(r)=>money(r.earnings)]);
          const rated=items.filter(r=>r.Average_Rating!=null);
          metrics([items.length,items.filter(r=>r.account_status==="Active").length,rated.length?(sum(rated,"Average_Rating")/rated.length).toFixed(2):"—"],notes);
          group(r=>r.Freelancer_Name,r=>r.Total_Assigned_Projects);
        } else if (kind === "clients") {
          liveTable(items,[(r)=>r.Organization_Name||r.Client_Contact_Name,(r)=>r.Total_Projects_Posted,(r)=>r.completed,(r)=>money(r.paid),status]);
          metrics([items.length,items.filter(r=>r.status==="Active").length,money(sum(items,"paid"))],notes);
          const heading=qs('.chart')?.parentElement?.querySelector('h2'); if(heading) put(heading,"Projects posted by client");
          group(r=>r.Organization_Name||r.Client_Contact_Name,r=>r.Total_Projects_Posted);
        } else if (kind === "services") {
          liveTable(items,[(r)=>r.Category,(r)=>r.active_services,(r)=>r.projects,(r)=>money(r.paid)]);
          const top=[...items].sort((a,b)=>Number(b.projects)-Number(a.projects))[0];
          metrics([items.length,sum(items,"active_services"),top&&Number(top.projects)>0?top.Category:"—"],["Selected categories","Current active listings (not date-filtered)","Most projects in period"]);
          group(r=>r.Category,r=>r.projects);
        } else if (kind === "payments") {
          liveTable(items,payCols);
          metrics([money(sum(items)),money(sum(completed)),money(sum(items.filter(r=>r.status==="Pending")))],notes);
          group(r=>r.status,r=>r.amount);
        } else if (kind === "revenue") {
          const last=items.at(-1); const total=sum(items,"revenue"); const projectMonths=sum(items,"projects");
          labels(["Total paid volume","Latest month paid volume","Avg paid per project-month"]);
          liveTable(items,[(r)=>r.month,(r)=>r.projects,(r)=>money(r.revenue),(r)=>{const i=items.indexOf(r),prev=items[i-1];if(!prev||!Number(prev.revenue))return "—";const [y,m]=r.month.split('-').map(Number),[py,pm]=prev.month.split('-').map(Number);return y*12+m-py*12-pm===1?((Number(r.revenue)/Number(prev.revenue)-1)*100).toFixed(1)+"%":"—";}]);
          metrics([money(total),last?money(last.revenue):"—",projectMonths?money(total/projectMonths):"—"],["Recorded paid payments, not commission",last?last.month:"No paid records","Paid volume / distinct project-months"]);
          group(r=>r.month,r=>r.revenue);
        }
        if (["services","revenue"].includes(kind)) qa("h1,h2,h3,th,.metric-label,.metric-title").forEach(x=>{if(/revenue/i.test(x.textContent))x.textContent=x.textContent.replace(/revenue/gi,"Paid volume");});
        current = items;
      };
      draw(current);
      click("Apply filters", async () => {
        range.disabled = category.disabled = true;
        try {
          const result = await get("page_data", {page:path,range:range.value,category:category.value});
          draw(result.data.items);
        } finally { range.disabled = category.disabled = false; }
      });
      click("Export report", () => download(current));
      return;
    }
  }

  const original = main?.cloneNode(true);
  function restore() {
    main.replaceChildren(
      ...[...original.children].map((c) => c.cloneNode(true)),
    );
    root = main;
  }
  async function load() {
    const params = {
      ...Object.fromEntries(new URLSearchParams(location.search)),
      page: path,
    };
    const result = await get("page_data", params);
    csrf = result.csrf;
    user = result.user;
    restore();
    await preserved(result.data, params);
    qa("button[data-demo]").forEach((b) => {
      if (!b.onclick && !b.disabled) {
        b.disabled = true;
        b.title =
          "This action is not supported by the current database workflow.";
      }
    });
    document
      .querySelectorAll(".workspace strong")
      .forEach((x) => (x.textContent = user.name));
    document
      .querySelectorAll(".workspace .avatar,.topbar .avatar")
      .forEach((a) => (a.textContent = initial(user.name)));
  }
  async function publicDetail() {
    if (page !== "project-details.html") return;
    const id = new URLSearchParams(location.search).get("id");
    if (!id) {
      main.replaceChildren(
        el("h1", "Choose a project"),
        link("Explore projects", "projects.html"),
      );
      return;
    }
    const d = await get("project", { id });
    const cards = qa(".detail-layout .card");
    put(qs("h1"), d.title);
    put(qs(".public-title p"), "Posted by " + d.client);
    const desc = cards[0];
    put(qs(":scope > p", desc), d.description);
    const old = qs(".listrow", desc)?.cloneNode(true);
    qa(".listrow", desc).forEach((r) => r.remove());
    const chips = qs(".chips", desc);
    const skillHead = qa("h3", desc).at(-1) || null;
    for (const r of d.requirements || []) {
      const x = old?.cloneNode(true) || el("div", undefined, "listrow");
      put(qs("strong", x), r.description || r.skill);
      put(qs("p", x), r.level || "");
      desc.insertBefore(x, skillHead);
    }
    pills(chips, (d.skills || "").split(", "));
    put(qs("strong", cards[1]), d.client);
    put(qs(".avatar", cards[1]), initial(d.client));
    put(qs("p", cards[1]), "Client");
    const side = cards[2];
    put(qs(".status", side), pretty(d.status));
    put(
      qs("h2", side),
      d.budget_min != null && d.budget_max != null
        ? money(d.budget_min) + "–" + money(d.budget_max)
        : money(d.budget),
    );
    rowValue(
      side,
      "Expected duration",
      d.deadline ? "Apply by " + d.deadline : "—",
    );
    rowValue(side, "Proposals received", String(d.proposal_count ?? 0));
    rowValue(side, "Work location", d.work_location || "Not specified");
    const a = qa("a", side).find((x) =>
      x.textContent.includes("Submit proposal"),
    );
    if (a) {
      a.href = "../freelancer/submit-proposal.html?id=" + id;
      if (d.status !== "Open") {
        a.hidden = true;
      }
    }
  }
  async function init() {
    const css = el("link");
    css.rel = "stylesheet";
    css.href = "/frontend/assets/css/workspace-layout.css";
    document.head.append(css);
    if (role === "Public") {
      // About and project details use the same signed-in public navigation.
      import("/frontend/assets/js/public-session.js")
        .then(({ initPublicSession }) => initPublicSession())
        .catch((error) => console.warn("Public navigation:", error.message));
      await publicDetail();
      return;
    }
    if (!main) return;
    const session = await get("session");
    csrf = session.csrf;
    user = session.user;
    if (!user) {
      location.replace("/frontend/Public/login.html");
      return;
    }
    // Render the authenticated account before requesting dashboard data.
    document
      .querySelectorAll(".workspace strong")
      .forEach((x) => (x.textContent = user.name));
    document
      .querySelectorAll(".workspace .avatar, .topbar .avatar")
      .forEach((a) => (a.textContent = initial(user.name)));
    document
      .querySelectorAll("a.brand")
      .forEach((a) => (a.href = "/frontend/" + user.role + "/dashboard.html"));
    document.querySelectorAll("a").forEach((a) => {
      if (/sign out|log out|logout/i.test(a.textContent)) {
        a.addEventListener("click", async (e) => {
          e.preventDefault();
          try {
            await post("logout", {});
            location.href = "/frontend/Public/login.html";
          } catch (e) {
            say(e.message);
          }
        });
      }
    });
    main.replaceChildren(el("p", "Loading workspace…"));
    await load();
    document
      .getElementById("mobilemenu")
      ?.addEventListener("click", () =>
        document.getElementById("sidebar")?.classList.toggle("open"),
      );
    document
      .querySelector(".searchmini input")
      ?.addEventListener("input", (e) => {
        const q = e.target.value.toLowerCase();
        main
          .querySelectorAll("tbody tr")
          .forEach(
            (r) => (r.hidden = !r.textContent.toLowerCase().includes(q)),
          );
      });
    const notificationButton = document.querySelector('[data-demo="Notifications"]');
    if (notificationButton) {
      notificationButton.disabled = true;
      notificationButton.title = "Notifications are not available in the new database.";
    }
    document
      .querySelector('[data-demo="Notifications"]')
      ?.addEventListener("click", async () => {
        try {
          const list = await get("notifications");
          const s = card("Notifications");
          for (const n of list) {
            s.append(el("p", n.title + " — " + n.message));
            if (!n.is_read)
              s.append(
                button("Mark read", async () => {
                  await post("read_notification", { id: n.id });
                  s.remove();
                }),
              );
          }
          if (!list.length) s.append(el("p", "No notifications."));
          s.scrollIntoView();
        } catch (e) {
          say(e.message);
        }
      });
  }
  init().catch((e) => {
    if (e.status === 401) {
      location.replace("/frontend/Public/login.html");
      return;
    }
    if (main) {
      main.replaceChildren(el("p", e.message));
      if (user) main.append(link("Back to dashboard", "/frontend/" + user.role + "/dashboard.html"));
      else main.append(link("Back to home", "/frontend/Public/index.html"));
    } else say(e.message);
  });
})();
