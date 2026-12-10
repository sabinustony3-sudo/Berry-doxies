import type { ReactNode } from "react";
import { render, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PuppyCard } from "@/components/kattypups/puppy-card";
import { pups } from "@/lib/pups";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: ReactNode }) => <a href="#">{children}</a>,
}));

describe("PuppyCard", () => {
  it("shows puppy facts before the adopt action", () => {
    const willow = pups.find((pup) => pup.name === "Willow");
    if (!willow) throw new Error("Willow sample is missing");

    const { container } = render(<PuppyCard pup={willow} />);
    const card = container.querySelector(".puppy-card");
    if (!card) throw new Error("Puppy card was not rendered");

    const cardContent = within(card);
    const facts = card.querySelector(".puppy-facts");
    expect(facts).toHaveTextContent(
      "CoatSilver dappleWeight2.8 lbsEnergyCalmHouseholdSolo CompanionFee$800.00",
    );
    expect(within(facts!).queryByText("Ideal home")).not.toBeInTheDocument();

    const fee = cardContent.getByText("$800.00");
    const adopt = cardContent.getByText("Adopt").closest("a");
    expect(adopt).not.toBeNull();
    expect(fee.compareDocumentPosition(adopt!)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });
});
