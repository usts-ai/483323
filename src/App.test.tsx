jest.mock("framer-motion", () => require("./test/framerMotionStub"));

import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche la marque principale", () => {
  render(<App />);
  expect(screen.getAllByText(/PulseImmo IA/i).length).toBeGreaterThan(0);
});
