import { test } from "vitest";
import { render } from "@testing-library/react";

import { Header } from "../src/Header";

test("example", () => {
  render(<Header condition={true} />);
});
