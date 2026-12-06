// ============================================================================
// DATA DUMMY TALENTPULSE (HR)
// ============================================================================

const candidates = [
  {
    id: "CAND-001",
    name: "Alya Putri",
    role: "Frontend Engineer",
    email: "alya.putri@example.com",
    status: "interview",
    yearsExp: 3,
    score: 92,
    profile: { city: "Jakarta" },
  },
  {
    id: "CAND-002",
    name: "Bima Sakti",
    role: "Backend Engineer",
    email: "bima.sakti@example.com",
    status: "applied",
    yearsExp: 1,
    score: 0, // Sengaja 0 untuk menguji nullish coalescing (??)
    profile: null, // Sengaja null untuk menguji optional chaining (?.)
  },
  {
    id: "CAND-003",
    name: "Citra Lestari",
    role: "Product Designer",
    email: "citra.lestari@example.com",
    status: "interview",
    yearsExp: 4,
    score: 88,
    profile: { city: "Bandung" },
  },
  {
    id: "CAND-004",
    name: "Dimas Pratama",
    role: "DevOps Engineer",
    email: "dimas.p@example.com",
    status: "hired",
    yearsExp: 5,
    score: null, // Belum ada skor
    profile: {},
  },
  {
    id: "CAND-005",
    name: "Eka Wijaya",
    role: "QA Automation",
    email: "eka.wijaya@example.com",
    status: "applied",
    yearsExp: 2,
    score: 79,
    profile: { city: "Yogyakarta" },
  },
];

const rawSkills = ["React", "TS", "React", "CSS", "TS", "Next.js", "CSS"];

const jobs = [
  { id: "JOB-101", title: "Senior Frontend Engineer" },
  { id: "JOB-102", title: "Node.js Backend Developer" },
  { id: "JOB-103", title: "UI/UX Product Designer" },
];

const applications = [
  { candidateName: "Alya Putri", jobId: "JOB-101" },
  { candidateName: "Bima Sakti", jobId: "JOB-102" },
  { candidateName: "Citra Lestari", jobId: "JOB-103" },
  { candidateName: "Eka Wijaya", jobId: "JOB-999" }, // ID lowongan tidak ditemukan
];

const hrNotes = [
  {
    text: "Kandidat sangat kuat di arsitektur React.",
    replies: [
      {
        text: "Setuju, jawaban live coding-nya juga bersih.",
        replies: [
          {
            text: "Lanjut ke tahap offering minggu depan.",
            replies: [],
          },
        ],
      },
      {
        text: "Perlu cek ekspektasi gaji terlebih dahulu.",
        replies: [],
      },
    ],
  },
  {
    text: "Portofolio desain UI sangat rapi dan terstruktur.",
    replies: [],
  },
];

// ============================================================================
// 10 FUNGSI TRANSFORMASI DATA
// ============================================================================

// 1. Immutable Update
function updateCandidateStatus(candidate, newStatus) {
  return {
    ...candidate,
    status: newStatus,
  };
}

// 2. Safe Access (?. & ??)
function getCandidateSafeInfo(candidate) {
  const city = candidate?.profile?.city ?? "Remote";
  const score = candidate?.score ?? "No Score";

  return { city, score };
}

// 3. Filtering (.filter())
function filterQualifiedInterviews(candidateList) {
  return candidateList.filter(
    (candidate) => candidate.status === "interview" && candidate.yearsExp >= 2
  );
}

// 4. Mapping (.map())
function mapCandidatesToSummary(candidateList) {
  return candidateList.map(({ id, name, role }) => ({
    id,
    label: `${name} - ${role}`,
  }));
}

// 5. Grouping / Counting (.reduce())
function countCandidatesByStatus(candidateList) {
  return candidateList.reduce((acc, candidate) => {
    const currentStatus = candidate.status;
    acc[currentStatus] = (acc[currentStatus] ?? 0) + 1;
    return acc;
  }, {});
}

// 6. Non-Mutating Sort
function sortCandidatesByScoreDesc(candidateList) {
  // Menggunakan [...candidateList] (atau .toSorted() di ES2023+) agar array asli tidak berubah
  // Kandidat dengan score null/undefined ditempatkan paling bawah (-Infinity)
  return [...candidateList].sort((a, b) => {
    const scoreA = a.score ?? -Infinity;
    const scoreB = b.score ?? -Infinity;
    return scoreB - scoreA;
  });
}

// 7. Deduplikasi (Set)
function getUniqueSkills(skills) {
  return [...new Set(skills)];
}

// 8. Fast Lookup O(n) (Map)
function joinApplicationsWithJobs(jobList, applicationList) {
  // Bangun lookup Map O(n): jobId -> jobTitle
  const jobMap = new Map(jobList.map((job) => [job.id, job.title]));

  // Gabungkan dalam O(m) tanpa .find()
  return applicationList.map((app) => ({
    candidateName: app.candidateName,
    jobTitle: jobMap.get(app.jobId) ?? "Unknown Position",
  }));
}

// 9. Condition Check (.some() & .every())
function checkCandidateConditions(candidateList) {
  const hasTopScorer = candidateList.some(
    (candidate) => typeof candidate.score === "number" && candidate.score >= 90
  );

  const allHaveValidEmail = candidateList.every(
    (candidate) =>
      typeof candidate.email === "string" && candidate.email.trim().length > 0
  );

  return {
    hasTopScorer,
    allHaveValidEmail,
  };
}

// 10. Rekursi Dasar (Flatten Comments)
function flattenNotes(notes) {
  const result = [];

  for (const note of notes) {
    result.push(note.text);

    if (Array.isArray(note.replies) && note.replies.length > 0) {
      result.push(...flattenNotes(note.replies));
    }
  }

  return result;
}

// ============================================================================
// EKSEKUSI & VERIFIKASI HASIL
// ============================================================================

console.log("=== 1. Immutable Update ===");
const updatedCand = updateCandidateStatus(candidates[1], "interview");
console.log("Asli (tetap 'applied'):", candidates[1].status);
console.log("Baru (berubah 'interview'):", updatedCand.status);

console.log("\n=== 2. Safe Access (?. & ??) ===");
console.log("Bima (score 0, profile null):", getCandidateSafeInfo(candidates[1]));
console.log("Dimas (score null, profile {}):", getCandidateSafeInfo(candidates[3]));

console.log("\n=== 3. Filtering (interview & yearsExp >= 2) ===");
console.log(filterQualifiedInterviews(candidates));

console.log("\n=== 4. Mapping ({ id, label }) ===");
console.log(mapCandidatesToSummary(candidates));

console.log("\n=== 5. Grouping / Counting per Status ===");
console.log(countCandidatesByStatus(candidates));

console.log("\n=== 6. Non-Mutating Sort (Score Tertinggi -> Terendah) ===");
const sortedCandidates = sortCandidatesByScoreDesc(candidates);
console.log(
  "Hasil Sort:",
  sortedCandidates.map((c) => `${c.name}: ${c.score}`)
);
console.log(
  "Urutan Array Asli (Tidak Berubah):",
  candidates.map((c) => `${c.name}: ${c.score}`)
);

console.log("\n=== 7. Deduplikasi Skill (Set) ===");
console.log(getUniqueSkills(rawSkills));

console.log("\n=== 8. Fast Lookup O(n) (Map) ===");
console.log(joinApplicationsWithJobs(jobs, applications));

console.log("\n=== 9. Condition Check (.some() & .every()) ===");
console.log(checkCandidateConditions(candidates));

console.log("\n=== 10. Rekursi Dasar (Flatten Comments) ===");
console.log(flattenNotes(hrNotes));