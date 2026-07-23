export const workoutData = {
  templates: {
    "Upper Body": [
      { name: "Bicep Curls", type: "reps" },
      { name: "Lateral Raises", type: "reps" },
      { name: "Dips", type: "reps" },
      { name: "Pushups", type: "reps" },
      { name: "Weighted Crunches", type: "reps" }
    ],
    "Lower Body": [
      { name: "Goblet Squats", type: "reps" },
      { name: "Bulgarian Split Squats", type: "reps" },
      { name: "Glute Bridges", type: "reps" },
      { name: "Calf Raises", type: "reps" },
      { name: "Plank", type: "hold" } // hold = seconds
    ]
  },
  schedule: [
    "Upper Body",      // Day 1
    "Lower Body",      // Day 2
    "Rest",            // Day 3
    "Upper Body",      // Day 4
    "Lower Body",      // Day 5
    "Active Recovery", // Day 6
    "Rest"             // Day 7
  ]
};
