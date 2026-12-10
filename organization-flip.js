
/* SPYC Organization Flip Cards */
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll("#organization .officer-card");

  const detailFor = (role) => {
    const r = role.toUpperCase();

    if (r.includes("ADVISER")) return "Provides guidance, advice, and organizational support to the council.";
    if (r.includes("PRESIDENT")) return "Leads the organization, guides its direction, and oversees the implementation of council decisions.";
    if (r.includes("VICE PRESIDENT")) return "Assists the President and helps ensure continuity of organizational leadership.";
    if (r.includes("SECRETARY-GENERAL")) return "Coordinates the council's administrative work, records, communications, and official documentation.";
    if (r.includes("SECRETARIAT")) return "Supports meetings, prepares records, and assists with official communications and documentation.";
    if (r.includes("TREASURER")) return "Handles the safekeeping, recording, and reporting of the organization's funds.";
    if (r.includes("AUDITOR")) return "Reviews financial records and helps promote accountability and transparency.";
    if (r.includes("PEACE OFFICER")) return "Helps maintain order, safety, and a respectful environment during council activities.";
    if (r.includes("SPORTS")) return "Committee assignment: plans and supports sports, recreation, and physical activity initiatives.";
    if (r.includes("LIVELIHOOD")) return "Committee assignment: supports livelihood development and skills-building initiatives.";
    if (r.includes("GAD")) return "Committee assignment: promotes gender equality, inclusion, and gender-responsive activities.";
    if (r.includes("EDUCATION")) return "Committee assignment: supports learning opportunities and education-related programs.";
    if (r.includes("GOVERNANCE")) return "Committee assignment: supports good governance, policy development, and organizational systems.";
    if (r.includes("ENVIRONMENT")) return "Committee assignment: leads environmental awareness, conservation, and sustainability initiatives.";
    if (r.includes("HEALTH")) return "Committee assignment: supports health, sanitation, and community wellness initiatives.";
    if (r.includes("PEACE BUILDING")) return "Committee assignment: promotes peace-building, community safety, and conflict prevention.";
    return "Member of the Sapang Pila Youth Council, contributing to its programs and community initiatives.";
  };

  cards.forEach((card) => {
    const info = card.querySelector(".officer-info");
    if (!info || card.dataset.flipReady === "true") return;

    const role = info.querySelector(".officer-role")?.textContent.trim() || "SPYC MEMBER";
    const name = info.querySelector("h3")?.textContent.trim() || "SPYC Officer";
    const originalContent = Array.from(card.childNodes);

    const inner = document.createElement("div");
    inner.className = "flip-inner";
    const front = document.createElement("div");
    front.className = "flip-front";
    const back = document.createElement("div");
    back.className = "flip-back";

    originalContent.forEach((node) => front.appendChild(node));
    const heading = document.createElement("strong");
    heading.textContent = name;
    const description = document.createElement("p");
    description.textContent = detailFor(role);
    const hint = document.createElement("small");
    hint.textContent = "Tap to flip back";
    back.append(heading, description, hint);
    inner.append(front, back);
    card.appendChild(inner);

    card.dataset.flipReady = "true";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${name}, ${role}. Activate to view details.`);
    card.setAttribute("aria-pressed", "false");

    const toggle = () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
      card.setAttribute("aria-label", `${name}, ${role}. ${flipped ? "Details shown. Activate to flip back." : "Activate to view details."}`);
    };

    card.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) return;
      toggle();
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  });
});
