export const FIND_NEAREST_BRANCH_EVENT = "rcc:find-nearest-branch";

export function triggerNearestBranchLookup() {
  window.dispatchEvent(new Event(FIND_NEAREST_BRANCH_EVENT));
}
