// Project calendar. Update at the end of every milestone:
// mark finished tasks with `done: true`, move `status.milestone` forward
// and rewrite `status.summary`.

export const status = {
  updated: '14 Dec 2026',
  milestone: 4,
  summary: 'The MVP is complete and integrated on dev: a user describes a 5G network in plain language, the LLM planner turns it into a validated NetworkSpec, and SND generates the Open5GS + UERANSIM configs and deploys them on Proxmox VMs (1 or 3) with Ansible, where runtime checks report the result and a diagnosis agent explains any failure. The four MVP scenarios (basic, 10 UEs, two DNNs, two slices) pass end to end on Proxmox. Next is the MS4 presentation.',
};

export const entries = [
  {
    phase: 'Inception',
    items: [
      { title: 'Project Website', from: '22 Sep', to: '29 Sep', done: true },
      { title: 'GitHub Organization / Repository', from: '22 Sep', to: '29 Sep', done: true },
      { title: 'Project Calendar', from: '22 Sep', to: '29 Sep', done: true },
      { title: 'Communication Plan', from: '22 Sep', to: '29 Sep', done: true },
      { title: 'Context & Problem', from: '22 Sep', to: '29 Sep', done: true },
      { title: 'Goals & Task Planning', from: '22 Sep', to: '29 Sep', done: true },
      { title: 'Expected Results', from: '22 Sep', to: '29 Sep', done: true },
      { title: 'Related Work / State of the Art', from: '22 Sep', to: '29 Sep', done: true },
    ],
  },
  { milestone: 'MS1', title: 'Presentation', from: '29 Sep' },
  {
    phase: 'Elaboration',
    items: [
      { title: 'Requirements Assessment', from: '30 Sep', to: '13 Oct', done: true },
      { title: 'Use Cases', from: '30 Sep', to: '13 Oct', done: true },
      { title: 'System Architecture', from: '30 Sep', to: '13 Oct', done: true },
      { title: 'Data Model Definition', from: '30 Sep', to: '13 Oct', done: true },
      { title: 'Architecture Validation', from: '30 Sep', to: '13 Oct', done: true },
    ],
  },
  { milestone: 'MS2', title: 'Lifecycle Architecture Presentation / Validation', from: '13 Oct', to: '20 Oct' },
  {
    phase: 'Construction',
    items: [
      { title: 'Legal Requirements (GDPR, Licensing, Regulations, T&C)', from: '14 Oct', to: '03 Nov', done: true },
      { title: 'Accessibility Requirements & User Interface Design', from: '14 Oct', to: '03 Nov', done: true },
      { title: 'Interface Prototype & Usability/Accessibility Evaluation', from: '14 Oct', to: '03 Nov', done: true },
    ],
  },
  { milestone: 'MS3', title: 'Legal Requirements and Digital Accessibility', from: '03 Nov', to: '10 Nov' },
  {
    phase: 'Construction',
    items: [
      { title: 'Open5GS + UERANSIM study and manual deployment of the 4 MVP scenarios', from: '04 Nov', to: '15 Nov', done: true },
      { title: '5G Network Data Model (NetworkSpec) and validation', from: '11 Nov', to: '02 Dec', done: true },
      { title: 'MVP scenario specifications (S1-S4)', from: '15 Nov', to: '19 Nov', done: true },
      { title: 'Proxmox infrastructure and SND VM template', from: '16 Nov', to: '24 Nov', done: true },
      { title: 'Open5GS / UERANSIM configuration generation', from: '15 Nov', to: '29 Nov', done: true },
      { title: 'Automated deployment with Ansible and runtime checks', from: '16 Nov', to: '30 Nov', done: true },
      { title: 'Database and API (PostgreSQL, FastAPI)', from: '15 Nov', to: '02 Dec', done: true },
      { title: 'Open5GS knowledge base and RAG', from: '16 Nov', to: '12 Dec', done: true },
      { title: 'LLM planner: user intent to NetworkSpec', from: '16 Nov', to: '10 Dec', done: true },
      { title: 'Deployment on one VM or three (core / gNB / UEs)', from: '28 Nov', to: '03 Dec', done: true },
      { title: 'Diagnosis agent (checks, logs, iperf traffic test)', from: '04 Dec', to: '14 Dec', done: true },
      { title: 'Job worker: planning, deployment and stop through the API', from: '10 Dec', to: '12 Dec', done: true },
      { title: 'User interface connected to the API, Docker Compose for the whole stack', from: '10 Dec', to: '13 Dec', done: true },
      { title: 'End-to-end testing on Proxmox and MVP documentation', from: '09 Dec', to: '14 Dec', done: true },
    ],
  },
  { milestone: 'MS4', title: 'MVP Presentation with Supervisors & Peer Evaluation', from: '15 Dec', to: '16 Dec' },
];
