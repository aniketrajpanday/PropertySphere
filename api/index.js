const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const properties = [
  {
    id: 1,
    title: "Luxury Apartment",
    location: "Patna, Bihar",
    type: "Apartment",
    price: 18000,
    bedrooms: 3,
    status: "Available",
  },
  {
    id: 2,
    title: "Modern Family House",
    location: "Kankarbagh, Patna",
    type: "House",
    price: 25000,
    bedrooms: 4,
    status: "Available",
  },
  {
    id: 3,
    title: "Premium Studio",
    location: "Boring Road, Patna",
    type: "Studio",
    price: 12000,
    bedrooms: 1,
    status: "Available",
  },
];

let inquiries = [];
let applications = [];
let maintenance = [];

app.get("/", (req, res) => {
  res.send("PropertySphere API Running Successfully!");
});

app.get("/api/properties", (req, res) => {
  res.json(properties);
});

app.get("/api/inquiries", (req, res) => {
  res.json(inquiries);
});

app.post("/api/inquiries", (req, res) => {
  const { name, propertyId, message } = req.body;

  const property = properties.find((p) => p.id === Number(propertyId));

  if (!name?.trim() || !property || !message?.trim()) {
    return res.status(400).json({
      message: "Valid name, property and message required",
    });
  }

  const inquiry = {
    id: Date.now(),
    name: name.trim(),
    property: property.title,
    message: message.trim(),
    status: "New",
  };

  inquiries.push(inquiry);
  res.status(201).json(inquiry);
});

app.get("/api/applications", (req, res) => {
  res.json(applications);
});

app.post("/api/applications", (req, res) => {
  const { name, propertyId, phone } = req.body;

  const property = properties.find((p) => p.id === Number(propertyId));

  if (!name?.trim() || !property || !phone?.trim()) {
    return res.status(400).json({
      message: "Valid application details required",
    });
  }

  const application = {
    id: Date.now(),
    name: name.trim(),
    property: property.title,
    phone: phone.trim(),
    status: "Pending",
  };

  applications.push(application);
  res.status(201).json(application);
});

app.get("/api/maintenance", (req, res) => {
  res.json(maintenance);
});

app.post("/api/maintenance", (req, res) => {
  const { tenant, propertyId, issue } = req.body;

  const property = properties.find((p) => p.id === Number(propertyId));

  if (!tenant?.trim() || !property || !issue?.trim()) {
    return res.status(400).json({
      message: "Valid maintenance details required",
    });
  }

  const request = {
    id: Date.now(),
    tenant: tenant.trim(),
    property: property.title,
    issue: issue.trim(),
    status: "Open",
  };

  maintenance.push(request);
  res.status(201).json(request);
});

app.listen(5000, () => {
  console.log("PropertySphere API running on port 5000");
});
