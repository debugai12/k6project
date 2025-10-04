# Performance Testing Documentation for User System App

This README file provides instructions on how to perform performance testing on the User System application using k6.

## Overview

The User System application consists of a Flask backend and a React Native frontend. Performance testing is crucial to ensure that the application can handle the expected load and to identify any potential bottlenecks.

## Prerequisites

Before running the performance tests, ensure that you have the following installed:

- [k6](https://k6.io/docs/getting-started/installation/)
- A running instance of the User System backend

## Running the Tests

1. **Start the Backend Server**: Make sure your Flask backend is running. You can start it by navigating to the `backend` directory and running:

   ```
   python app.py
   ```

2. **Run the k6 Test**: Navigate to the `performance/k6` directory and execute the following command:

   ```
   k6 run user-system-test.js
   ```

3. **Monitor the Output**: As the test runs, k6 will provide real-time output in the terminal, including metrics such as response times, request counts, and error rates.

## Interpreting Results

After the test completes, k6 will display a summary of the results. Key metrics to pay attention to include:

- **HTTP Request Duration**: Indicates how long it takes for the server to respond to requests.
- **Error Rate**: The percentage of requests that resulted in an error.
- **Throughput**: The number of requests processed per second.

These metrics will help you assess the performance of your application under load and identify areas for optimization.

## Conclusion

Regular performance testing is essential for maintaining the health of your application. Use the insights gained from these tests to make informed decisions about scaling and optimization.