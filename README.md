# 🤖 AI-Mock-API-Testing-Suite

## 📌 Project Overview
A robust, automated API testing suite built with **TypeScript**, **Jest**, and **Supertest**. 

This project simulates the testing environment of an AI-driven text generation service (LLM endpoint). While it utilizes a mock REST API (`JSONPlaceholder`) for demonstration purposes, the testing architecture, validation strategies, and edge-case handling are designed to reflect real-world scenarios encountered when testing AI products.

## 🎯 Why This Matters for AI Testing
Testing AI-driven products requires shifting focus from standard deterministic logic to handling non-deterministic outputs, latency challenges, and strict schema validations. This suite demonstrates core QA engineering principles necessary for AI endpoints:
* **Schema Validation:** Ensuring the AI response maintains a predictable structure, even if the content varies.
* **Performance/Latency Testing:** AI models can be slow. Validating response times is critical for user experience.
* **Edge Case Handling:** Testing how the system reacts to empty prompts, malformed payloads, or invalid context.

## 🛠️ Tech Stack
* **Language:** TypeScript
* **Testing Framework:** Jest / ts-jest
* **HTTP Assertions:** Supertest
* **Target API:** JSONPlaceholder (Mocking AI responses)

## 🧪 Test Scenarios Covered

### 1. Happy Path & Data Validation
* `GET /posts/1`: Verifies successful data retrieval (Status 200).
* **Schema Validation:** Ensures the response body contains the correct data types (`id` as number, `title` and `body` as strings), mimicking the structural validation of an AI's JSON output.

### 2. Performance Testing
* **Latency Check:** Measures the response time of the endpoint. Asserts that the "AI" responds within an acceptable threshold (< 800ms).

### 3. Workflow Simulation
* `POST /posts`: Simulates submitting a new prompt/context to the AI and verifies the creation of a new resource (Status 201) along with the correct payload mapping.

### 4. Negative & Edge Cases
* **Invalid Endpoints:** Asserts graceful error handling (Status 404) for non-existent AI endpoints.
* **Missing Payload:** Simulates sending an empty prompt or missing context to observe the system's fallback behavior.

## 🚀 How to Run Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com/YOUR_USERNAME/AI-Mock-API-Testing-Suite.git](https://github.com/YOUR_USERNAME/AI-Mock-API-Testing-Suite.git)