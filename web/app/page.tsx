"use client";

import { useEffect, useState } from "react";

const API = "http://localhost:5000";

export default function Home() {
  const [properties, setProperties] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [maintenance, setMaintenance] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [propertyId, setPropertyId] = useState("");
  const [message, setMessage] = useState("");
  const [issue, setIssue] = useState("");
  const [notice, setNotice] = useState("");

  async function loadData() {
    try {
      const [p, i, a, m] = await Promise.all([
        fetch(`${API}/api/properties`),
        fetch(`${API}/api/inquiries`),
        fetch(`${API}/api/applications`),
        fetch(`${API}/api/maintenance`),
      ]);

      if (![p, i, a, m].every((r) => r.ok)) {
        throw new Error("API error");
      }

      setProperties(await p.json());
      setInquiries(await i.json());
      setApplications(await a.json());
      setMaintenance(await m.json());
    } catch {
      setNotice("Backend connection failed. Please start API server.");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function sendRequest(endpoint: string, body: object) {
    try {
      const response = await fetch(`${API}/api/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        setNotice(data.message || "Request failed");
        return;
      }

      setNotice("Request submitted successfully!");
      setMessage("");
      setIssue("");
      setPhone("");
      loadData();
    } catch {
      setNotice("Unable to connect to server.");
    }
  }

  const card = "rounded-2xl bg-white p-6 shadow-sm border border-slate-200";
  const field = "w-full rounded-lg border border-slate-300 p-3 text-slate-900";
  const btn =
    "rounded-lg bg-blue-700 p-3 font-semibold text-white hover:bg-blue-800";

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-950 px-6 py-6 text-white">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold">PropertySphere</h1>
            <p className="text-slate-300">
              Property & Rental Management Platform
            </p>
          </div>
          <span className="rounded-full bg-blue-700 px-4 py-2 text-sm">
            Real Estate Portal
          </span>
        </div>
      </header>

      <section className="bg-blue-900 px-6 py-16 text-center text-white">
        <h2 className="text-4xl font-bold">Find Your Perfect Property</h2>
        <p className="mt-3 text-blue-100">
          Explore properties, apply for rentals and manage maintenance.
        </p>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 p-6">
        {notice && (
          <div className="rounded-lg bg-blue-100 p-4 text-blue-900">
            {notice}
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Properties", properties.length],
            ["Inquiries", inquiries.length],
            ["Applications", applications.length],
            ["Maintenance", maintenance.length],
          ].map(([label, value]) => (
            <div key={label} className={card}>
              <p className="text-slate-500">{label}</p>
              <p className="mt-2 text-3xl font-bold">{value}</p>
            </div>
          ))}
        </section>

        <section>
          <h2 className="mb-5 text-2xl font-bold">Available Properties</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {properties.map((property) => (
              <article key={property.id} className={card}>
                <div className="mb-4 flex h-36 items-center justify-center rounded-xl bg-blue-100 text-5xl">
                  🏠
                </div>
                <h3 className="text-xl font-bold">{property.title}</h3>
                <p className="mt-2 text-slate-500">📍 {property.location}</p>
                <p className="mt-2">
                  {property.type} · {property.bedrooms} Bedrooms
                </p>
                <p className="mt-3 text-2xl font-bold text-blue-800">
                  ₹{property.price.toLocaleString("en-IN")}
                  <span className="text-sm font-normal text-slate-500">
                    {" "}
                    / month
                  </span>
                </p>
                <p className="mt-2 text-green-700">{property.status}</p>
                <button
                  className={`${btn} mt-4 w-full`}
                  onClick={() => {
                    setPropertyId(String(property.id));
                    document
                      .getElementById("forms")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Apply / Enquire
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="forms" className="grid gap-6 lg:grid-cols-2">
          <div className={card}>
            <h2 className="mb-4 text-2xl font-bold">Property Inquiry</h2>
            <div className="space-y-3">
              <input
                className={field}
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <select
                className={field}
                value={propertyId}
                onChange={(e) => setPropertyId(e.target.value)}
              >
                <option value="">Select property</option>
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
              <textarea
                className={field}
                placeholder="Your inquiry message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button
                className={`${btn} w-full`}
                onClick={() =>
                  sendRequest("inquiries", { name, propertyId, message })
                }
              >
                Send Inquiry
              </button>
            </div>
          </div>

          <div className={card}>
            <h2 className="mb-4 text-2xl font-bold">Rental Application</h2>
            <div className="space-y-3">
              <input
                className={field}
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                className={field}
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <select
                className={field}
                value={propertyId}
                onChange={(e) => setPropertyId(e.target.value)}
              >
                <option value="">Select property</option>
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
              <button
                className={`${btn} w-full`}
                onClick={() =>
                  sendRequest("applications", { name, phone, propertyId })
                }
              >
                Submit Application
              </button>
            </div>
          </div>
        </section>

        <section className={card}>
          <h2 className="mb-4 text-2xl font-bold">Maintenance Request</h2>
          <div className="grid gap-3 md:grid-cols-3">
            <input
              className={field}
              placeholder="Tenant name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <select
              className={field}
              value={propertyId}
              onChange={(e) => setPropertyId(e.target.value)}
            >
              <option value="">Select property</option>
              {properties.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
            <input
              className={field}
              placeholder="Describe issue"
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
            />
          </div>
          <button
            className={`${btn} mt-4`}
            onClick={() =>
              sendRequest("maintenance", { tenant: name, propertyId, issue })
            }
          >
            Submit Maintenance Request
          </button>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {[
            [
              "Recent Inquiries",
              inquiries.map((x) => `${x.name} - ${x.property} (${x.status})`),
            ],
            [
              "Rental Applications",
              applications.map(
                (x) => `${x.name} - ${x.property} (${x.status})`,
              ),
            ],
            [
              "Maintenance Requests",
              maintenance.map((x) => `${x.tenant} - ${x.issue} (${x.status})`),
            ],
          ].map(([title, items]: any) => (
            <div key={title} className={card}>
              <h2 className="mb-4 text-xl font-bold">{title}</h2>
              {items.length === 0 ? (
                <p className="text-slate-500">No records yet.</p>
              ) : (
                items.map((item: string, index: number) => (
                  <p
                    key={index}
                    className="mb-2 rounded-lg bg-slate-100 p-3 text-sm"
                  >
                    {item}
                  </p>
                ))
              )}
            </div>
          ))}
        </section>
      </div>

      <footer className="bg-slate-950 p-5 text-center text-white">
        PropertySphere · Property Management Demo
      </footer>
    </main>
  );
}
