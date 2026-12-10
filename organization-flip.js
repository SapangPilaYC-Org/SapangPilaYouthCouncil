
/* SPYC ORGANIZATION FLIP CARDS + FILTER */

document.addEventListener("DOMContentLoaded", () => {

  const organization = document.querySelector("#organization");

  if (!organization) return;

  /* 1. OFFICER DETAILS */

  const officerDetails = [
    {
      match: "ADVISER",
      position: "Organizational Adviser",
      duties: "Provides guidance and institutional support to SPYC. Advises officers on organizational development, leadership, decision-making, and implementation of council initiatives."
    },
    {
      match: "PRESIDENT",
      position: "President",
      duties: "Provides overall organizational direction, presides over official meetings, supervises approved plans and decisions, and represents SPYC in official engagements."
    },
    {
      match: "VICE PRESIDENT",
      position: "Vice President",
      duties: "Assists the President, coordinates delegated executive functions, supports organizational activities, and assumes leadership responsibilities when necessary."
    },
    {
      match: "SECRETARY-GENERAL",
      position: "Secretary-General",
      duties: "Coordinates administrative operations, maintains official records and communications, prepares organizational reports, and ensures coordination among SPYC bodies."
    },
    {
      match: "SECRETARIAT",
      position: "Secretariat",
      duties: "Provides administrative assistance during meetings and activities. Prepares minutes, attendance sheets, correspondence, documentation, and official organizational records."
    },
    {
      match: "TREASURER",
      position: "Treasurer",
      duties: "Manages organizational financial resources, maintains records of income and expenditures, safeguards funds, and prepares financial reports."
    },
    {
      match: "AUDITOR",
      position: "Auditor",
      duties: "Reviews financial records, receipts, disbursements, and liquidation reports to promote accuracy, accountability, and transparency."
    },
    {
      match: "PEACE OFFICER",
      position: "Peace Officer",
      duties: "Helps maintain peace, order, discipline, and safety during meetings and activities. Promotes respectful conduct and a safe environment."
    },
    {
      match: "SPORTS",
      position: "Councilor – Sports",
      committee: "Sports and Recreation Committee",
      duties: "Plans and supports sports tournaments, recreational activities, and physical fitness initiatives that promote teamwork and sportsmanship."
    },
    {
      match: "LIVELIHOOD",
      position: "Councilor – Livelihood",
      committee: "Livelihood Committee",
      duties: "Supports livelihood opportunities, entrepreneurship, skills development, and capacity-building programs for young people."
    },
    {
      match: "GAD",
      position: "Councilor – Gender and Development",
      committee: "Gender and Development Committee",
      duties: "Promotes gender equality, inclusion, equal opportunities, and gender-responsive programs and awareness campaigns."
    },
    {
      match: "EDUCATION",
      position: "Councilor – Education",
      committee: "Education Committee",
      duties: "Supports academic assistance, literacy initiatives, educational campaigns, and learning opportunities for young people."
    },
    {
      match: "GOVERNANCE",
      position: "Councilor – Governance",
      committee: "Governance Committee",
      duties: "Promotes transparency, accountability, policy development, institutional planning, and effective organizational governance."
    },
    {
      match: "ENVIRONMENT",
      position: "Councilor – Environment",
      committee: "Environment Committee",
      duties: "Leads environmental awareness, waste management, recycling, conservation, and sustainability initiatives."
    },
    {
      match: "HEALTH",
      position: "Councilor – Health and Sanitation",
      committee: "Health and Sanitation Committee",
      duties: "Supports health awareness, hygiene, sanitation, preventive health activities, and community wellness initiatives."
    },
    {
      match: "PEACE BUILDING",
      position: "Councilor – Peace Building and Security",
      committee: "Peace Building and Security Committee",
      duties: "Promotes peace-building, conflict prevention, community safety, dialogue, unity, and responsible citizenship."
    }
  ];

  function getDetails(role) {
    const normalized = role.toUpperCase();

    return officerDetails.find(item =>
      normalized.includes(item.match)
    ) || {
      position: "SPYC Officer",
      duties: "Contributes to the leadership, programs, projects, and community initiatives of SPYC."
    };
  }

  /* 2. INITIALIZE FLIP CARDS */

  const cards = organization.querySelectorAll(".officer-card");

  cards.forEach(card => {

    const info = card.querySelector(".officer-info");

    if (!info || card.dataset.flipReady === "true") return;

    const role = info.querySelector(".officer-role")?.textContent.trim() || "SPYC MEMBER";
    const name = info.querySelector("h3")?.textContent.trim() || "SPYC Officer";

    const details = getDetails(role);

    const inner = document.createElement("div");
    inner.className = "flip-inner";

    const front = document.createElement("div");
    front.className = "flip-front";

    const back = document.createElement("div");
    back.className = "flip-back";

    Array.from(card.childNodes).forEach(node => {
      front.appendChild(node);
    });

    const heading = document.createElement("strong");
    heading.textContent = name;

    const position = document.createElement("small");
    position.className = "details-position";
    position.textContent = details.position;

    const label = document.createElement("p");
    label.className = "details-label";
    label.textContent = "DUTIES AND RESPONSIBILITIES";

    const duties = document.createElement("p");
    duties.className = "details-description";
    duties.textContent = details.duties;

    back.append(heading, position, label, duties);

    if (details.committee) {
      const committee = document.createElement("p");
      committee.className = "details-committee";
      committee.textContent = "Committee: " + details.committee;
      back.appendChild(committee);
    }

    const hint = document.createElement("small");
    hint.className = "flip-hint";
    hint.textContent = "Tap or click to flip back";

    back.appendChild(hint);

    inner.append(front, back);
    card.appendChild(inner);

    card.dataset.flipReady = "true";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-pressed", "false");
    card.setAttribute(
      "aria-label",
      `${name}, ${details.position}. Activate to view responsibilities.`
    );

    const toggle = () => {
      const flipped = card.classList.toggle("is-flipped");

      card.setAttribute("aria-pressed", String(flipped));
    };

    card.addEventListener("click", event => {
      if (event.target.closest("a, button")) return;
      toggle();
    });

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });

  });

  /* 3. ORGANIZATION BODY FILTER */

  const filterButtons = organization.querySelectorAll(".org-filter-btn");

  const executive = organization.querySelector(".executive-level");
  const branches = organization.querySelector(".org-branches");

  const admin = branches?.querySelectorAll(".org-body-panel")[0];
  const legislative = branches?.querySelectorAll(".org-body-panel")[1];

  const adviser = organization.querySelector(".adviser-level");
  const connector = organization.querySelector(".org-connector");

  const allSections = [
    adviser,
    connector,
    executive,
    admin,
    legislative
  ].filter(Boolean);

  const filterGroups = {
    all: allSections,
    executive: [executive],
    administrative: [admin],
    legislative: [legislative]
  };

  function applyFilter(selected) {

    allSections.forEach(section => {
      section.hidden = true;
    });

    (filterGroups[selected] || filterGroups.all).forEach(section => {
      if (section) section.hidden = false;
    });

    filterButtons.forEach(button => {
      const active = button.dataset.orgFilter === selected;

      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });

  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      applyFilter(button.dataset.orgFilter);
    });
  });

  applyFilter("all");

});
