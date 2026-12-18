const mongoose = require("mongoose");
const request = require("supertest");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../src/app");
const { Application } = require("../src/models/Application");

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterEach(async () => {
  await Application.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("application API", () => {
  test("creates an application and applies model defaults", async () => {
    const response = await request(app)
      .post("/api/applications")
      .send({ company: "Northstar Labs", role: "Designer" });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      company: "Northstar Labs",
      role: "Designer",
      status: "Applied",
      notes: "",
    });
    expect(response.body.appliedDate).toBeDefined();
  });

  test("rejects invalid create input with 400", async () => {
    const response = await request(app)
      .post("/api/applications")
      .send({ company: "  ", role: "Designer" });

    expect(response.status).toBe(400);
    expect(response.body.message).toMatch(/company must be a non-empty string/i);
  });

  test("lists applications and filters by status", async () => {
    await Application.create([
      { company: "Applied Co", role: "Engineer", status: "Applied" },
      { company: "Interview Co", role: "Designer", status: "Interview" },
    ]);

    const allResponse = await request(app).get("/api/applications");
    const filteredResponse = await request(app).get("/api/applications?status=Interview");

    expect(allResponse.status).toBe(200);
    expect(allResponse.body).toHaveLength(2);
    expect(filteredResponse.status).toBe(200);
    expect(filteredResponse.body).toHaveLength(1);
    expect(filteredResponse.body[0].company).toBe("Interview Co");
  });

  test("returns a count for every status", async () => {
    await Application.create([
      { company: "Applied Co", role: "Engineer", status: "Applied" },
      { company: "Offer Co", role: "Designer", status: "Offer" },
      { company: "Offer Co 2", role: "Designer", status: "Offer" },
    ]);

    const response = await request(app).get("/api/applications/stats");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      Applied: 1,
      Interview: 0,
      Offer: 2,
      Rejected: 0,
    });
  });

  test("gets an application by id", async () => {
    const application = await Application.create({
      company: "Northstar Labs",
      role: "Designer",
    });

    const response = await request(app).get(`/api/applications/${application.id}`);

    expect(response.status).toBe(200);
    expect(response.body._id).toBe(application.id);
  });

  test("returns 400 for an invalid ObjectId", async () => {
    const response = await request(app).get("/api/applications/not-an-id");

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid application ID");
  });

  test("returns 404 for a valid but missing id", async () => {
    const missingId = new mongoose.Types.ObjectId().toString();

    const response = await request(app).get(`/api/applications/${missingId}`);

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Application not found");
  });

  test("updates an application", async () => {
    const application = await Application.create({
      company: "Northstar Labs",
      role: "Designer",
    });

    const response = await request(app)
      .put(`/api/applications/${application.id}`)
      .send({ status: "Interview", notes: "Second round" });

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("Interview");
    expect(response.body.notes).toBe("Second round");
  });

  test("deletes an application", async () => {
    const application = await Application.create({
      company: "Northstar Labs",
      role: "Designer",
    });

    const response = await request(app).delete(`/api/applications/${application.id}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Application deleted successfully");
    await expect(Application.findById(application.id)).resolves.toBeNull();
  });
});
