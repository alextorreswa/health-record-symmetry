export function isHealthRecordSymmetric(head) {
  if (head === null || head.next === null) {
    return true;
  }

  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  let previous = null;
  let current = slow;

  while (current !== null) {
    let nextNode = current.next;
    current.next = previous;
    previous = current;
    current = nextNode;
  }

  let firstHalf = head;
  let secondHalf = previous;

  while (secondHalf !== null) {
    if (firstHalf.value !== secondHalf.value) {
      return false;
    }

    firstHalf = firstHalf.next;
    secondHalf = secondHalf.next;
  }

  return true;
}