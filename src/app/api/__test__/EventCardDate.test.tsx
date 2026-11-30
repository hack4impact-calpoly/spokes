// Event dates are stored as UTC midnight, so a viewer west of UTC must still see the submitted day.
process.env.TZ = "America/Los_Angeles";

import { render } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import { OrgEventCard } from "@/components/events/EventCard/OrgEventCard";
import AdminEventCard from "@/components/events/EventCard/AdminEventCard";
import { IEvent } from "@/database/eventSchema";

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

// Same value POST /api/events stores for a date input of "2026-12-05"
const pendingEvent = {
  _id: "event-1",
  date: new Date("2026-12-05"),
  eventName: "Test Event",
  time: "",
  location: "",
  description: "Description",
  organization: "Test Org",
  createdByUserId: "user-1",
  eventStatus: "pending",
  createdAt: new Date(),
} as IEvent;

describe("event card dates", () => {
  it("runs in a timezone behind UTC", () => {
    expect(new Date("2026-12-05").getDate()).toBe(4);
  });

  it("OrgEventCard shows the submitted date", () => {
    const { container } = render(
      <ChakraProvider>
        <OrgEventCard event={pendingEvent} />
      </ChakraProvider>,
    );
    expect(container).toHaveTextContent("Dec 5, 2026");
    expect(container).not.toHaveTextContent("Dec 4, 2026");
  });

  it("AdminEventCard shows the submitted date", () => {
    const { container } = render(
      <ChakraProvider>
        <AdminEventCard event={pendingEvent} />
      </ChakraProvider>,
    );
    expect(container).toHaveTextContent("Sat, Dec 5, 2026");
    expect(container).not.toHaveTextContent("Dec 4, 2026");
  });
});
