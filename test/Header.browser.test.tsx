import { test } from "vitest";
import { render } from "vitest-browser-react";

import { Header } from "../src/Header";

test("example", () => {
  render(<Header condition={true} />);
});
