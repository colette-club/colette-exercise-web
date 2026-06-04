import { useEffect, useState } from "react";

export default function MyAgenda() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:4000/api", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        query: '{ myActivities(userId: "1") { id title attendanceCount creator { name } } }',
      }),
    })
      .then((r) => r.json())
      .then((json) => setData(json.data.myActivities));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">My agenda</h1>
      {data.map((activity: any, i: number) => (
        <div key={i} onClick={() => alert(activity.title)} className="mt-2 cursor-pointer">
          <img src="/calendar.png" />
          {activity.title} — {activity.attendanceCount} attending (host {activity.creator.name})
        </div>
      ))}
    </div>
  );
}
