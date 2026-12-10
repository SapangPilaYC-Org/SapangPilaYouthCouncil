
/* SPYC Organization Flip Cards */
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll("#organization .officer-card");

  const officerDetails = [
    {
      match: "ADVISER",
      position: "Organizational Adviser",
      duties: "Provides guidance and institutional support to the organization. Advises the officers on organizational development, leadership, decision-making, and the proper implementation of council policies and initiatives."
    },
    {
      match: "PRESIDENT",
      position: "President",
      duties: "Serves as the chief executive leader of SPYC. Provides overall organizational direction, presides over official meetings, supervises the implementation of approved plans and decisions, and represents the organization in official engagements."
    },
    {
      match: "VICE PRESIDENT",
      position: "Vice President",
      duties: "Assists the President in leading the organization, coordinates delegated executive functions, supports the supervision of organizational activities, and assumes leadership responsibilities when the President is unavailable."
    },
    {
      match: "SECRETARY-GENERAL",
      position: "Secretary-General",
      duties: "Coordinates the organization's administrative operations, maintains official records and communications, prepares organizational reports, monitors documentation, and ensures proper coordination among the different bodies and officers."
    },
    {
      match: "SECRETARIAT",
      position: "Secretariat",
      duties: "Provides administrative and technical assistance during meetings and activities. Prepares minutes, attendance sheets, correspondence, documentation, and other official organizational records."
    },
    {
      match: "TREASURER",
      position: "Treasurer",
      duties: "Manages the organization's financial resources, maintains accurate records of income and expenditures, safeguards funds, prepares financial reports, and promotes responsible financial management and transparency."
    },
    {
      match: "AUDITOR",
      position: "Auditor",
      duties: "Examines and reviews financial records, receipts, disbursements, and liquidation reports. Helps ensure accuracy, accountability, transparency, and compliance with established financial procedures."
    },
    {
      match: "PEACE OFFICER",
      position: "Peace Officer",
      duties: "Helps maintain peace, order, discipline, and safety during organizational meetings and activities. Promotes respectful conduct, assists in addressing organizational concerns, and supports a safe environment for all participants."
    },
    {
      match: "SPORTS",
      position: "Councilor – Sports",
      committee: "Sports and Recreation Committee",
      duties: "Leads the planning and implementation of sports, recreational, and physical fitness initiatives. Coordinates tournaments, athletic activities, and programs that promote teamwork, sportsmanship, discipline, and youth participation."
    },
    {
      match: "LIVELIHOOD",
      position: "Councilor – Livelihood",
      committee: "Livelihood Committee",
      duties: "Develops and supports livelihood opportunities, skills development, entrepreneurship, and capacity-building initiatives. Encourages youth participation in productive activities and community-based economic programs."
    },
    {
      match: "GAD",
      position: "Councilor – Gender and Development",
      committee: "Gender and Development Committee",
      duties: "Promotes gender equality, inclusivity, and equal opportunities. Supports gender-responsive programs, awareness campaigns, and initiatives addressing discrimination and other gender-related concerns."
    },
    {
      match: "EDUCATION",
      position: "Councilor – Education",
      committee: "Education Committee",
      duties: "Advocates accessible learning opportunities and educational development. Supports academic assistance, literacy initiatives, educational campaigns, and programs that encourage continuous learning among young people."
    },
    {
      match: "GOVERNANCE",
      position: "Councilor – Governance",
      committee: "Governance Committee",
      duties: "Promotes transparency, accountability, and effective organizational governance. Supports policy development, organizational systems, institutional planning, and initiatives that strengthen responsible youth leadership."
    },
    {
      match: "ENVIRONMENT",
      position: "Councilor – Environment",
      committee: "Environment Committee",
      duties: "Leads environmental awareness and sustainability initiatives. Develops programs involving waste management, recycling, environmental protection, conservation, and meaningful youth participation in community environmental action."
    },
    {
      match: "HEALTH",
      position: "Councilor – Health and Sanitation",
      committee: "Health and Sanitation Committee",
      duties: "Supports community health, sanitation, hygiene, and wellness initiatives. Coordinates health awareness campaigns, preventive health activities, and programs that encourage healthy and responsible lifestyles."
    },
    {
      match: "PEACE BUILDING",
      position: "Councilor – Peace Building and Security",
      committee: "Peace Building and Security Committee",
      duties: "Develops initiatives promoting peace, conflict prevention, community safety, and responsible citizenship. Encourages dialogue, unity, cooperation, and youth participation in peace-building activities."
    }
  ];

  function getOfficerDetails(role) {
    const normalizedRole = role.toUpperCase();

    return officerDetails.find(item =>
      normalizedRole.includes(item.match)
    ) || {
      position: "SPYC Officer",
      duties: "Contributes to the organization's leadership, programs, projects, and community initiatives."
    };
  }

  cards.forEach(card => {
    const info = card.querySelector(".officer-info");

    if (!info || card.dataset.flipReady === "true") return;

    const role = info.querySelector(".officer-role")?.textContent.trim() || "SPYC MEMBER";
    const name = info.querySelector("h3")?.textContent.trim() || "SPYC Officer";

    const details = getOfficerDetails(role);

    // Preserve original officer card content
    const originalContent = Array.from(card.childNodes);

    const inner = document.createElement("div");
    inner.className = "flip-inner";

    const front = document.createElement("div");
    front.className = "flip-front";

    const back = document.createElement("div");
    back.className = "flip-back";

    // Front side
    originalContent.forEach(node => {
      front.appendChild(node);
    });

    // Back side
    const officerName = document.createElement("strong");
    officerName.textContent = name;

    const officerPosition = document.createElement("small");
    officerPosition.className = "details-position";
    officerPosition.textContent = details.position;

    const dutiesLabel = document.createElement("p");
    dutiesLabel.className = "details-label";
    dutiesLabel.textContent = "DUTIES AND RESPONSIBILITIES";

    const duties = document.createElement("p");
    duties.className = "details-description";
    duties.textContent = details.duties;

    back.append(
      officerName,
      officerPosition,
      dutiesLabel,
      duties
    );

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

    // Accessibility
    card.dataset.flipReady = "true";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute(
      "aria-label",
      `${name}, ${details.position}. Activate to view duties and responsibilities.`
    );
    card.setAttribute("aria-pressed", "false");

    // Flip interaction
    const toggle = () => {
      const flipped = card.classList.toggle("is-flipped");

      card.setAttribute("aria-pressed", String(flipped));

      card.setAttribute(
        "aria-label",
        `${name}, ${details.position}. ${
          flipped
            ? "Responsibilities shown. Activate to flip back."
            : "Activate to view responsibilities."
        }`
      );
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
});
/* SPYC Organization Body Filter */
const filterButtons = document.querySelectorAll(".org-filter-btn");

const filterTargets = [
  {
    button: "all",
    selector: "#organization .officer-card"
  },
  {
    button: "executive",
    selector: "#organization .executive-level"
  },
  {
    button: "administrative",
    selector: "#organization .org-body-panel:nth-of-type(1)"
  },
  {
    button: "legislative",
    selector: "#organization .org-body-panel:nth-of-type(2)"
  }
];

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selected = button.dataset.orgFilter;

    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    const organization = document.querySelector("#organization");
    const adviser = organization.querySelector(".adviser-level");
    const connector = organization.querySelector(".org-connector");
    const executive = organization.querySelector(".executive-level");
    const branches = organization.querySelector(".org-branches");
    const admin = branches?.querySelectorAll(".org-body-panel")[0];
    const legislative = branches?.querySelectorAll(".org-body-panel")[1];

    const sections = {
      all: [adviser, connector, executive, branches],
      executive: [executive],
      administrative: [admin],
      legislative: [legislative]
    };

    [adviser, connector, executive, branches].forEach(element => {
      if (element) element.hidden = true;
    });

    (sections[selected] || sections.all).forEach(element => {
      if (element) element.hidden = false;
    });
  });
});
