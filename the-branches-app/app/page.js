function BranchesMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-800 text-white">
        <svg viewBox="0 0 64 64" className="h-8 w-8" fill="none">
          <path d="M32 12V52" stroke="white" strokeWidth="4" strokeLinecap="round"/>
          <path d="M20 22H44" stroke="white" strokeWidth="4" strokeLinecap="round"/>
        </svg>
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-emerald-700 font-semibold">
          The Branches
        </p>
        <h1 className="text-xl font-bold text-gray-900">
          The Branches
        </h1>
      </div>
    </div>
  );
}

export default function Page() {

  const stats = [
    { label: "New Requests", value: 6 },
    { label: "Unassigned", value: 4 },
    { label: "Active Teams", value: 7 },
    { label: "Follow Ups", value: 5 }
  ];

  const requests = [
    {
      id: "REQ-1042",
      title: "Lawn mowing for elderly homeowner",
      location: "Emmaus, PA",
      status: "Needs Review"
    },
    {
      id: "REQ-1041",
      title: "Furniture moving help",
      location: "Allentown, PA",
      status: "Ready to Assign"
    },
    {
      id: "REQ-1038",
      title: "Neighborhood cleanup",
      location: "Bethlehem, PA",
      status: "Assigned"
    }
  ];

  const volunteers = [
    {
      name: "Chris M.",
      skills: "Yard Work, Cleanup",
      availability: "Saturday"
    },
    {
      name: "Alyssa T.",
      skills: "Moving, Errands",
      availability: "Weeknights"
    },
    {
      name: "Ben R.",
      skills: "Cleanup, Donation Pickup",
      availability: "Friday / Saturday"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4 flex justify-between items-center">
          <BranchesMark />
          <button className="bg-emerald-700 text-white px-4 py-2 rounded-lg">
            New Request
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-6xl px-6 py-8">

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-5 shadow">
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Requests */}
        <div className="bg-white rounded-xl p-6 shadow mb-10">
          <h2 className="text-xl font-bold mb-4">Service Requests</h2>

          {requests.map((r) => (
            <div key={r.id} className="border-t py-4">
              <p className="font-semibold">{r.title}</p>
              <p className="text-sm text-gray-500">{r.location}</p>
              <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                {r.status}
              </span>
            </div>
          ))}
        </div>

        {/* Volunteers */}
        <div className="bg-white rounded-xl p-6 shadow">
          <h2 className="text-xl font-bold mb-4">Volunteers</h2>

          {volunteers.map((v) => (
            <div key={v.name} className="border-t py-4">
              <p className="font-semibold">{v.name}</p>
              <p className="text-sm text-gray-500">{v.skills}</p>
              <p className="text-sm text-gray-400">{v.availability}</p>
            </div>
          ))}
        </div>

      </main>

    </div>
  );
}