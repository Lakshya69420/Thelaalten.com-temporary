import { describe, expect, it } from "vitest";

import { formatNepalDateTime } from "@/lib/nepal-time";

describe("formatNepalDateTime", () => {
  it("shows Nepal time, 5 hours 45 minutes ahead of UTC", () => {
    const t = formatNepalDateTime(new Date("2026-12-23T13:55:09Z"));
    expect(`${t.hours}:${t.minutes}:${t.seconds}`).toBe("19:40:09");
    expect(t.date).toBe("Wed, 23 Dec 2026");
  });

  it("rolls over to the next day in Nepal before UTC does", () => {
    const t = formatNepalDateTime(new Date("2026-12-23T18:15:00Z"));
    expect(`${t.hours}:${t.minutes}:${t.seconds}`).toBe("00:00:00");
    expect(t.date).toBe("Thu, 24 Dec 2026");
  });
});
