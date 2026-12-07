import "dotenv/config";
import request from "supertest";
import mongoose from "mongoose";
import app from "../server.js";
import User from "../models/User.js";

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI);
});

afterEach(async () => {
    await User.deleteMany({
        email: "mahi1234@gmail.com"
    });
});

afterAll(async () => {
    await mongoose.connection.close();
});

describe("Authentication API", () => {

    // Test 1: Register a new user
    test("should register a new user", async () => {

        const response = await request(app)
            .post("/api/users/register")
            .send({
                username: "Mahima S",
                email: "mahi1234@gmail.com",
                password: "mahi@12345"
            });

        expect(response.statusCode).toBe(201);

        expect(response.body.message).toBe(
            "User registered successfully"
        );

        expect(response.body.user.email).toBe(
            "mahi1234@gmail.com"
        );

        const user = await User.findOne({
            email: "mahi1234@gmail.com"
        });

        expect(user).not.toBeNull();

        expect(user.password).not.toBe("mahi@12345");
    });


    // Test 2: Reject duplicate email
    test("should reject duplicate email", async () => {

        await request(app)
            .post("/api/users/register")
            .send({
                username: "Mahima S",
                email: "mahi1234@gmail.com",
                password: "mahi@12345"
            });

        const response = await request(app)
            .post("/api/users/register")
            .send({
                username: "Another Mahima S",
                email: "mahi1234@gmail.com",
                password: "mahi@12345"
            });

        expect(response.statusCode).toBe(400);
    });


    // Test 3: Reject registration without password
    test("should reject registration without password", async () => {

        const response = await request(app)
            .post("/api/users/register")
            .send({
                username: "Mahima S",
                email: "mahi1234@gmail.com"
            });

        expect(response.statusCode).toBe(400);
    });
    test("should login a registered user", async () => {

    // Register user first
    await request(app)
        .post("/api/users/register")
        .send({
            username: "Mahima S",
            email: "mahi1234@gmail.com",
            password: "mahi@12345"
        });

    // Login user
    const response = await request(app)
        .post("/api/users/login")
        .send({
            email: "mahi1234@gmail.com",
            password: "mahi@12345"
        });

    // Check status code
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Login successful");
    expect(response.body.token).toBeDefined();
    expect(response.body.user.email).toBe("mahi1234@gmail.com");

});
test("should reject login with incorrect password", async () => {

    // Register user first
    await request(app)
        .post("/api/users/register")
        .send({
            username: "Mahima S",
            email: "mahi1234@gmail.com",
            password: "mahi@12345"
        });
    // Try to login with incorrect password
    const response = await request(app)
        .post("/api/users/login")
        .send({
            email: "mahi1234@gmail.com",
            password: "wrongpassword"
        });
    // Check status code
    expect(response.statusCode).toBe(401);
});
}); 