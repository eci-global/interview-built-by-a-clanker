import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { StarRating } from "./StarRating";

describe("StarRating", () => {
  it("renders five stars, the first four filled for a rating of 4", () => {
    const { container } = render(<StarRating rating={4} />);
    const stars = container.querySelectorAll("svg");
    expect(stars).toHaveLength(5);
    expect(stars[3]).toHaveAttribute("fill", "currentColor");
    expect(stars[4]).toHaveAttribute("fill", "none");
  });
});
