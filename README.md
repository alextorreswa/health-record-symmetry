# Patient Health Record Symmetry Analysis

## Problem
This project checks whether a patient's health record is symmetric.  
The health record is represented as a singly linked list, where each node stores one health metric value.

Example:

80 → 90 → 100 → 90 → 80

This is symmetric, so the function returns true.

## Clarifying Questions

1. Can the health metric values be numbers only?
2. Can the list be empty?
3. Should a single-node list count as symmetric?
4. Do we need to preserve the original linked list structure?
5. Should repeated values be allowed?

## Approach

I use the fast and slow pointer technique.

1. Use slow and fast pointers to find the middle of the list.
2. Reverse the second half of the linked list.
3. Compare the first half with the reversed second half.
4. If all values match, return true.
5. Otherwise, return false.

## Diagram

Example:

Original:

80 → 90 → 100 → 90 → 80

Middle found at:

100

Reverse second half:

80 → 90

Compare:

80 == 80  
90 == 90  

Result: true

## Time and Space Complexity

Time Complexity: O(n)

The algorithm visits the nodes a limited number of times.

Space Complexity: O(1)

The solution reverses the second half of the linked list in place and does not use an extra array.

## Test Cases

### Normal Cases

1. Odd-length symmetric list: `[80, 90, 100, 90, 80]`
2. Even-length symmetric list: `[70, 85, 85, 70]`
3. Non-symmetric list: `[72, 80, 95, 100]`

### Edge Cases

1. Empty list: `[]`
2. One-node list: `[88]`
3. Two different values: `[88, 90]`

## Run Tests

```bash
npm install
npm test