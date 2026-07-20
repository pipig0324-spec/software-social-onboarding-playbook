const stepGuides = {
  idea: {
    title: "Idea & Initial Proposal",
    body: "Turn the initial campaign idea into a proposal that can be reviewed internally. Include the campaign mechanism, core details, timeline, prizes, expected launch date, and any partner or legal considerations.",
    chips: ["Mechanism", "Timeline", "Prize", "Initial proposal"]
  },
  internal: {
    title: "Internal Team Review",
    body: "Align within the Software team before engaging Design and GMK. Confirm the objective, feasibility, ownership, timeline, and key risks.",
    chips: ["Direction", "Owner", "Feasibility", "Risks"]
  },
  parallel: {
    title: "Parallel Tickets",
    body: "Once the direction is aligned internally, create the Design ticket and the GMK social support ticket in parallel. Design owns asset production; GMK supports slot confirmation, DRI assignment, copy direction, scheduling, and publishing.",
    chips: ["Design ticket", "GMK ticket", "Assets", "Social slot"]
  },
  alignment: {
    title: "Alignment Loop",
    body: "Keep Design and the Social DRI updated when campaign details, timing, assets, or copy direction change. Share the first design draft with the Social DRI before broader review to reduce late-stage rework.",
    chips: ["Design feedback", "DRI sync", "Copy direction", "Schedule changes"]
  },
  review: {
    title: "Final Review",
    body: "When assets and copy are stable, move into internal review. Add Partner or Legal review when the campaign involves partner IP, campaign rules, prizes, legal wording, regional limitations, or co-marketing claims.",
    chips: ["Internal review", "Partner review", "Legal review", "Final approval"]
  },
  publish: {
    title: "Scheduling & Publishing",
    body: "After final approval, the Social DRI supports scheduling and publishing. Before go-live, reconfirm the asset version, copy, links, timing, and target platforms.",
    chips: ["Schedule", "Copy", "Assets", "Go live"]
  },
  wrap: {
    title: "Performance Tracking / Wrap-up",
    body: "After launch, capture the post link, performance, campaign data, reward follow-up where applicable, and reusable learnings for future tickets or campaigns.",
    chips: ["Post link", "Performance", "Follow-up", "Reusable learnings"]
  }
};

const guide = document.querySelector("#stepGuide");
const steps = document.querySelectorAll(".step");

steps.forEach(step => {
  step.addEventListener("click", () => {
    steps.forEach(item => item.classList.remove("is-active"));
    step.classList.add("is-active");
    renderGuide(step.dataset.step);
  });
});

renderGuide("idea");

function renderGuide(key) {
  const item = stepGuides[key];
  guide.innerHTML = `
    <h3>${escapeHTML(item.title)}</h3>
    <p>${escapeHTML(item.body)}</p>
    <div class="chips">
      ${item.chips.map(chip => `<span class="chip">${escapeHTML(chip)}</span>`).join("")}
    </div>
  `;
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
