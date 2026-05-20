export class HealthRecordNode {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

export function createHealthRecord(values) {
  if (values.length === 0) return null;

  let head = new HealthRecordNode(values[0]);
  let current = head;

  for (let i = 1; i < values.length; i++) {
    current.next = new HealthRecordNode(values[i]);
    current = current.next;
  }

  return head;
}