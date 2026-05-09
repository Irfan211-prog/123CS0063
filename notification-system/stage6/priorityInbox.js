const { Heap } = require("heap-js");

const notifications = [
  {
    id: 1,
    type: "Placement",
    message: "Amazon hiring",
    createdAt: Date.now() - 1000
  },
  {
    id: 2,
    type: "Result",
    message: "Exam results published",
    createdAt: Date.now() - 5000
  },
  {
    id: 3,
    type: "Event",
    message: "Tech fest tomorrow",
    createdAt: Date.now() - 10000
  }
];

const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

function calculateScore(notification) {

  const weight = weights[notification.type] || 0;

  const recencyBonus = notification.createdAt;

  return weight * 10000000000000 + recencyBonus;
}

const minHeap = new Heap(
  (a, b) => a.score - b.score
);

for (const notification of notifications) {

  const score = calculateScore(notification);

  minHeap.push({
    ...notification,
    score
  });

  if (minHeap.size() > 10) {
    minHeap.pop();
  }
}

const topNotifications = minHeap
  .toArray()
  .sort((a, b) => b.score - a.score);

console.log(topNotifications);