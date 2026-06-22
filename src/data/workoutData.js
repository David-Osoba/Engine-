export const workoutData = {
  months: [
    {
      id: 1,
      name: "Month 1",
      accentColor: "#C8A96E", // warm gold
      days: [
        {
          id: 1,
          name: "Chest + Triceps + Forearms",
          exercises: [
            { name: "Decline DB Press", meta: "3 × 12" },
            { name: "Decline DB Flyes", meta: "3 × 12" },
            { name: "Bench Dips", meta: "4 × 15" },
            { name: "Overhead Tricep Extension", meta: "3 × 12" },
            { name: "Diamond Push-ups", meta: "3 × 12" },
            { name: "DB Wrist Curl", meta: "3 × 20" },
            { name: "Reverse Wrist Curl", meta: "3 × 20" },
            { name: "Finisher — Shuttle Steps", meta: "4 rounds", timer: 30 }
          ]
        },
        {
          id: 2,
          name: "Back + Biceps + Forearms",
          exercises: [
            { name: "Bent-Over DB Row", meta: "3 × 12" },
            { name: "Single-Arm DB Row", meta: "3 × 12 each" },
            { name: "DB Bicep Curl", meta: "3 × 12" },
            { name: "Hammer Curls", meta: "3 × 12" },
            { name: "Farmer Carry", meta: "3 rounds", timer: 40 },
            { name: "DB Zottman Curl", meta: "3 × 12" },
            { name: "Finisher — Jump Rope", meta: "4 rounds", timer: 45 }
          ]
        },
        {
          id: 3,
          name: "Shoulders + Pelvic Floor",
          exercises: [
            { name: "Seated DB Press", meta: "3 × 12" },
            { name: "Lateral Raises", meta: "3 × 15" },
            { name: "Front Raises", meta: "3 × 12" },
            { name: "Rear Delt Flyes", meta: "3 × 15" },
            { name: "Kegel Contractions", meta: "3 × 15" },
            { name: "Glute Bridge", meta: "3 × 15" },
            { name: "Dead Bug", meta: "3 × 10 each" },
            { name: "Finisher — High Knees", meta: "4 rounds", timer: 30 }
          ]
        },
        {
          id: 4,
          name: "Legs + Pelvic Floor",
          exercises: [
            { name: "Goblet Squat", meta: "3 × 12" },
            { name: "Romanian Deadlift", meta: "3 × 12" },
            { name: "DB Reverse Lunge", meta: "3 × 10 each" },
            { name: "Calf Raises", meta: "4 × 20" },
            { name: "Sumo Squat Hold", meta: "3 rounds", timer: 30 },
            { name: "Kegel Contractions", meta: "3 × 15" },
            { name: "Finisher — Lateral Bounds", meta: "3 × 10 each" }
          ]
        },
        {
          id: 5,
          name: "Abs + Match Conditioning",
          exercises: [
            { name: "Decline Crunches", meta: "3 × 20" },
            { name: "Leg Raises", meta: "3 × 15" },
            { name: "Plank", meta: "3 rounds", timer: 30 },
            { name: "Bicycle Crunches", meta: "3 × 20" },
            { name: "Interval Walk-Jog", meta: "6 rounds (1m/1m)", timer: 60 },
            { name: "Bodyweight Squats", meta: "3 × 20" }
          ]
        }
      ]
    },
    {
      id: 2,
      name: "Month 2",
      accentColor: "#E07B39", // burnt orange
      days: [
        {
          id: 1,
          name: "Chest + Triceps + Forearms (Heavy)",
          exercises: [
            { name: "Decline DB Press", meta: "4 × 10" },
            { name: "Decline Flyes", meta: "3 × 12" },
            { name: "Bench Dips", meta: "4 × 15" },
            { name: "Close-Grip DB Press", meta: "3 × 10" },
            { name: "Diamond Push-ups", meta: "3 × 15" },
            { name: "Wrist Curls", meta: "3 × 20" },
            { name: "Reverse Wrist Curl", meta: "3 × 20" },
            { name: "Finisher — Shuttle Sprints", meta: "5 rounds", timer: 20 }
          ]
        },
        {
          id: 2,
          name: "Back + Biceps + Forearms (Heavy)",
          exercises: [
            { name: "Bent-Over Row", meta: "4 × 10" },
            { name: "Single-Arm Row", meta: "4 × 10 each" },
            { name: "Incline DB Curl (Low Incline on Decline Bench)", meta: "3 × 10" },
            { name: "Hammer Curl", meta: "3 × 12" },
            { name: "Farmer Carry", meta: "3 rounds", timer: 45 },
            { name: "DB Zottman Curl", meta: "3 × 12" },
            { name: "Finisher — Jump Rope", meta: "5 rounds", timer: 60 }
          ]
        },
        {
          id: 3,
          name: "Shoulders + Abs + Pelvic Floor",
          exercises: [
            { name: "Standing DB Press", meta: "4 × 10" },
            { name: "Lateral Raises", meta: "4 × 15" },
            { name: "Rear Delt Flyes", meta: "3 × 15" },
            { name: "Decline Crunches", meta: "3 × 25" },
            { name: "Leg Raises", meta: "3 × 20" },
            { name: "Plank", meta: "3 rounds", timer: 45 },
            { name: "Bicycle Crunches", meta: "3 × 25" },
            { name: "Glute Bridge", meta: "3 × 20" },
            { name: "Kegel Contractions", meta: "3 × 20" },
            { name: "Finisher — High Knees/Butt Kicks", meta: "4 rounds", timer: 30 }
          ]
        },
        {
          id: 4,
          name: "Legs + Pelvic Floor (Progressive)",
          exercises: [
            { name: "Goblet Squat", meta: "4 × 12" },
            { name: "Romanian Deadlift", meta: "4 × 10" },
            { name: "DB Walking Lunge", meta: "3 × 12 each" },
            { name: "Calf Raises", meta: "4 × 25" },
            { name: "Sumo Squat Hold", meta: "3 rounds", timer: 40 },
            { name: "Kegel Contractions", meta: "3 × 20" },
            { name: "Finisher — Lateral Bounds/Backpedal", meta: "4 × 10 each" }
          ]
        },
        {
          id: 5,
          name: "Full Body Burn",
          exercises: [
            { name: "DB Thruster", meta: "3 × 10" },
            { name: "Bent-Over Row", meta: "3 × 10" },
            { name: "DB Romanian Deadlift", meta: "3 × 10" },
            { name: "Lateral Raises", meta: "3 × 15" },
            { name: "Decline Crunches", meta: "3 × 25" },
            { name: "Leg Raises", meta: "3 × 20" },
            { name: "Plank", meta: "3 rounds", timer: 60 },
            { name: "Interval Sprint-Jog", meta: "8 rounds (30s/30s)", timer: 30 }
          ]
        }
      ]
    },
    {
      id: 3,
      name: "Month 3",
      accentColor: "#4A9B7F", // deep teal-green
      days: [
        {
          id: 1,
          name: "Chest + Triceps + Forearms (Max Effort)",
          exercises: [
            { name: "Decline DB Press", meta: "4 × 8" },
            { name: "Decline Flyes", meta: "4 × 10" },
            { name: "Bench Dips", meta: "4 × 20" },
            { name: "Close-Grip DB Press", meta: "4 × 8" },
            { name: "DB Skull Crusher", meta: "3 × 10" },
            { name: "Wrist Curls", meta: "4 × 25" },
            { name: "Finisher — Shuttle Sprints", meta: "6 rounds", timer: 20 }
          ]
        },
        {
          id: 2,
          name: "Back + Biceps + Forearms (Max Effort)",
          exercises: [
            { name: "Bent-Over Row", meta: "4 × 8" },
            { name: "Single-Arm Row", meta: "4 × 8 each" },
            { name: "Incline DB Curl (Low Incline on Decline Bench)", meta: "4 × 10" },
            { name: "Concentration Curl", meta: "3 × 12" },
            { name: "Farmer Carry", meta: "4 rounds", timer: 60 },
            { name: "DB Zottman Curl", meta: "4 × 12" },
            { name: "Finisher — Jump Rope", meta: "6 rounds", timer: 60 }
          ]
        },
        {
          id: 3,
          name: "Shoulders + Pelvic Floor (Sculpt)",
          exercises: [
            { name: "Arnold Press", meta: "4 × 10" },
            { name: "Lateral Raises", meta: "4 × 15" },
            { name: "Upright Row", meta: "3 × 12" },
            { name: "Rear Delt Flyes", meta: "4 × 15" },
            { name: "Glute Bridge w/ Hold", meta: "4 × 15" },
            { name: "Kegel Contractions", meta: "3 × 20" },
            { name: "Dead Bug", meta: "3 × 12 each" },
            { name: "Finisher — High Knees/Butt Kicks", meta: "5 rounds", timer: 30 }
          ]
        },
        {
          id: 4,
          name: "Legs (Full Power)",
          exercises: [
            { name: "Goblet Squat", meta: "4 × 10" },
            { name: "Romanian Deadlift", meta: "4 × 8" },
            { name: "DB Step-Up", meta: "3 × 12 each" },
            { name: "Calf Raises", meta: "5 × 20" },
            { name: "Sumo Squat Hold", meta: "3 rounds", timer: 45 },
            { name: "Kegel Contractions", meta: "3 × 20" },
            { name: "Finisher — Lateral Bounds/Backpedal", meta: "5 × 10 each" }
          ]
        },
        {
          id: 5,
          name: "Full Body + Abs Finisher",
          exercises: [
            { name: "DB Thruster", meta: "4 × 10" },
            { name: "Renegade Row", meta: "3 × 8 each" },
            { name: "DB Deadlift", meta: "4 × 10" },
            { name: "Lateral Raises", meta: "3 × 15" },
            { name: "Decline Crunches", meta: "4 × 25" },
            { name: "Leg Raises", meta: "4 × 20" },
            { name: "Plank", meta: "3 rounds", timer: 60 },
            { name: "Bicycle Crunches", meta: "3 × 30" },
            { name: "Interval Sprint-Jog", meta: "10 rounds (30s/30s)", timer: 30 }
          ]
        }
      ]
    }
  ]
};
