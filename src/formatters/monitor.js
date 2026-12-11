/* eslint-disable camelcase */
export function formatMonitor(monitor, appName, item) {
  if (typeof monitor === "boolean") {
    return monitor ? "Enabled" : "Disabled";
  }
  if (
    typeof monitor !== "object" ||
    monitor === null ||
    Object.keys(monitor).length === 0
  ) {
    return "Disabled";
  }
  const {
    alert,
    // `generate_bug` replaces `alert`, which is used while metrics are transitioned
    generate_bug = alert,
    platforms = [],
    bugzilla_notification_emails = [],
    lower_is_better,
    change_detection_technique,
    change_detection_args = [],
    labels = [],
    extra_keys = [],
  } = monitor;
  const bugzillaNotificationEmails =
    Array.isArray(bugzilla_notification_emails) &&
    bugzilla_notification_emails.length > 0
      ? bugzilla_notification_emails
      : [];
  const json = {
    generateBug: generate_bug ? "Enabled" : "Disabled",
    platforms: platforms.length ? platforms : [],
    bugzillaNotificationEmails,
    lowerIsBetter: lower_is_better === undefined ? null : !!lower_is_better,
    changeDetectionTechnique: change_detection_technique || null,
    changeDetectionArgs: change_detection_args,
    labels,
    extraKeys: extra_keys,
  };

  const metric_name = item.name.replace(".", "_");
  const url = `https://alerts.telemetry.moz.tools/?probe=${metric_name}`;
  return [
    '<a href="',
    url,
    '">Alert Dashboard</a>',
    "<br><br>",
    "<pre><code>",
    JSON.stringify(json, null, 2),
    "</code></pre>",
  ].join("");
}
