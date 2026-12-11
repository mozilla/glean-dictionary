import { formatMonitor } from "../src/formatters/monitor";

describe("formatMonitor", () => {
  it("returns 'Enabled' for boolean true", () => {
    expect(formatMonitor(true)).toBe("Enabled");
  });

  it("returns 'Disabled' for boolean false", () => {
    expect(formatMonitor(false)).toBe("Disabled");
  });

  it("returns 'Disabled' for non-object, non-boolean", () => {
    expect(formatMonitor(123)).toBe("Disabled");
    expect(formatMonitor("foo")).toBe("Disabled");
    expect(formatMonitor(null)).toBe("Disabled");
  });

  it("returns markdown JSON for a full monitor object", () => {
    const monitor = {
      generate_bug: true,
      platforms: ["Windows", "Linux"],
      bugzilla_notification_emails: ["a@b.com", "c@d.com"],
      lower_is_better: true,
      change_detection_technique: "cdf-squared",
      change_detection_args: ["threshold=0.85"],
      labels: ["label_a", "label_b"],
      extra_keys: ["latency"],
    };
    const result = formatMonitor(monitor, "app", { name: "metric" });
    expect(result).toContain("<pre><code>");
    expect(result).toContain('"generateBug": "Enabled"');
    expect(result).toContain(
      '"platforms": [\n    "Windows",\n    "Linux"\n  ]'
    );
    expect(result).toContain(
      '"bugzillaNotificationEmails": [\n    "a@b.com",\n    "c@d.com"\n  ]'
    );
    expect(result).toContain('"lowerIsBetter": true');
    expect(result).toContain('"changeDetectionTechnique": "cdf-squared"');
    expect(result).toContain(
      '"changeDetectionArgs": [\n    "threshold=0.85"\n  ]'
    );
    expect(result).toContain('"labels": [\n    "label_a",\n    "label_b"\n  ]');
    expect(result).toContain('"extraKeys": [\n    "latency"\n  ]');
    expect(result).toContain("</code></pre>");
  });

  it("returns markdown JSON with defaults for missing fields", () => {
    const monitor = { generate_bug: false };
    const result = formatMonitor(monitor, "app", { name: "metric" });
    expect(result).toContain('"generateBug": "Disabled"');
    expect(result).toContain('"platforms": []');
    expect(result).toContain('"bugzillaNotificationEmails": []');
    expect(result).toContain('"lowerIsBetter": null');
    expect(result).toContain('"changeDetectionTechnique": null');
    expect(result).toContain('"changeDetectionArgs": []');
    expect(result).toContain('"labels": []');
    expect(result).toContain('"extraKeys": []');
  });

  it("uses alert for generateBug when generate_bug is not set", () => {
    const item = { name: "metric" };
    expect(formatMonitor({ alert: true }, "app", item)).toContain(
      '"generateBug": "Enabled"'
    );
    expect(
      formatMonitor({ alert: true, generate_bug: false }, "app", item)
    ).toContain('"generateBug": "Disabled"');
  });
});
