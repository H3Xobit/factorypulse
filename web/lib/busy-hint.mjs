/** Label for the shared in-flight flag. Diagnosis must not say an inject is running. */
export function busyHint(activity) {
  if (activity === "inject") return "Injecting...";
  if (activity === "diagnose") return "Diagnosing...";
  return "";
}
