type Device = {
  id: string;
  name: string;
  type: string;
  status: "online" | "offline";
  location?: string;
  lastSeen?: string;
};

const mockDevices: Device[] = [
  {
    id: "ATF0000001",
    name: "Any Time Farm Node",
    type: "esp32",
    status: "online",
    location: "Field 1",
    lastSeen: "2025-12-05T12:00:00Z"
  },
  {
    id: "EDSP0001",
    name: "EDisplay Signage Controller",
    type: "rpi",
    status: "offline",
    location: "Lab A212",
    lastSeen: "2025-12-04T09:30:00Z"
  }
];

export default function Page() {
  return (
    <main className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-xs text-slate-400">Total Devices</p>
          <p className="mt-2 text-2xl font-semibold">{mockDevices.length}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-xs text-slate-400">Online</p>
          <p className="mt-2 text-2xl font-semibold">
            {mockDevices.filter(d => d.status === "online").length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-xs text-slate-400">Offline</p>
          <p className="mt-2 text-2xl font-semibold">
            {mockDevices.filter(d => d.status === "offline").length}
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-medium text-slate-100">Devices</h2>
          <p className="text-xs text-slate-500">
            Initial mock data • wire this to Go API later
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-left text-xs uppercase text-slate-400">
                <th className="px-2 py-2">ID</th>
                <th className="px-2 py-2">Name</th>
                <th className="px-2 py-2">Type</th>
                <th className="px-2 py-2">Status</th>
                <th className="px-2 py-2">Location</th>
                <th className="px-2 py-2">Last seen</th>
              </tr>
            </thead>
            <tbody>
              {mockDevices.map(device => (
                <tr
                  key={device.id}
                  className="border-b border-slate-900/60 last:border-none"
                >
                  <td className="px-2 py-2 font-mono text-xs text-slate-300">
                    {device.id}
                  </td>
                  <td className="px-2 py-2 text-slate-100">{device.name}</td>
                  <td className="px-2 py-2 text-slate-300">{device.type}</td>
                  <td className="px-2 py-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        device.status === "online"
                          ? "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/40"
                          : "bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/40"
                      }`}
                    >
                      <span className="mr-1 h-1.5 w-1.5 rounded-full bg-current" />
                      {device.status}
                    </span>
                  </td>
                  <td className="px-2 py-2 text-slate-300">
                    {device.location || "-"}
                  </td>
                  <td className="px-2 py-2 text-xs text-slate-400">
                    {device.lastSeen || "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
