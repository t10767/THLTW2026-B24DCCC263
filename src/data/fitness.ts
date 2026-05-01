import { WorkoutLog, HealthMetrics, Goal, Exercise, calculateBMI } from '@/models/fitness';

// Current date context (for April 2026)
const now = new Date('2026-04-29');

// Generate dates for the current month
function getDateInMonth(day: number): string {
  const date = new Date(now.getFullYear(), now.getMonth(), day);
  return date.toISOString().split('T')[0];
}

// Generate dates for previous months
function getDateInPreviousMonth(monthOffset: number, day: number): string {
  const date = new Date(now.getFullYear(), now.getMonth() - monthOffset, day);
  return date.toISOString().split('T')[0];
}

export const initialWorkoutLogs: WorkoutLog[] = [
  // Recent workouts (this month - April 2026)
  {
    id: 'workout-001',
    date: getDateInMonth(25),
    type: 'HIIT',
    duration: 30,
    calories: 450,
    notes: 'Morning session, felt energetic',
    status: 'Completed',
  },
  {
    id: 'workout-002',
    date: getDateInMonth(24),
    type: 'Strength',
    duration: 45,
    calories: 320,
    notes: 'Chest and back workout',
    status: 'Completed',
  },
  {
    id: 'workout-003',
    date: getDateInMonth(23),
    type: 'Cardio',
    duration: 40,
    calories: 380,
    notes: 'Running on treadmill',
    status: 'Completed',
  },
  {
    id: 'workout-004',
    date: getDateInMonth(22),
    type: 'Yoga',
    duration: 60,
    calories: 180,
    notes: 'Relaxing evening session',
    status: 'Completed',
  },
  {
    id: 'workout-005',
    date: getDateInMonth(21),
    type: 'Strength',
    duration: 50,
    calories: 350,
    notes: 'Leg day',
    status: 'Completed',
  },
  {
    id: 'workout-006',
    date: getDateInMonth(20),
    type: 'Cardio',
    duration: 35,
    calories: 320,
    notes: 'Cycling session',
    status: 'Missed',
  },
  {
    id: 'workout-007',
    date: getDateInMonth(19),
    type: 'HIIT',
    duration: 25,
    calories: 400,
    notes: 'Quick morning HIIT',
    status: 'Completed',
  },
  {
    id: 'workout-008',
    date: getDateInMonth(18),
    type: 'Strength',
    duration: 45,
    calories: 330,
    notes: 'Upper body focus',
    status: 'Completed',
  },
  {
    id: 'workout-009',
    date: getDateInMonth(17),
    type: 'Cardio',
    duration: 45,
    calories: 400,
    notes: 'Long run',
    status: 'Completed',
  },
  {
    id: 'workout-010',
    date: getDateInMonth(16),
    type: 'Yoga',
    duration: 50,
    calories: 150,
    notes: 'Vinyasa flow',
    status: 'Completed',
  },
];

export const initialHealthMetrics: HealthMetrics[] = [
  {
    id: 'metric-001',
    date: getDateInMonth(25),
    weight: 72.5,
    height: 175,
    bmi: calculateBMI(72.5, 175),
    restingHeartRate: 62,
    sleepHours: 7.5,
  },
  {
    id: 'metric-002',
    date: getDateInMonth(24),
    weight: 72.8,
    height: 175,
    bmi: calculateBMI(72.8, 175),
    restingHeartRate: 64,
    sleepHours: 6.5,
  },
  {
    id: 'metric-003',
    date: getDateInMonth(23),
    weight: 73.0,
    height: 175,
    bmi: calculateBMI(73.0, 175),
    restingHeartRate: 65,
    sleepHours: 7,
  },
  {
    id: 'metric-004',
    date: getDateInMonth(22),
    weight: 73.2,
    height: 175,
    bmi: calculateBMI(73.2, 175),
    restingHeartRate: 63,
    sleepHours: 8,
  },
  {
    id: 'metric-005',
    date: getDateInMonth(21),
    weight: 73.5,
    height: 175,
    bmi: calculateBMI(73.5, 175),
    restingHeartRate: 62,
    sleepHours: 7,
  },
  {
    id: 'metric-006',
    date: getDateInMonth(20),
    weight: 73.3,
    height: 175,
    bmi: calculateBMI(73.3, 175),
    restingHeartRate: 61,
    sleepHours: 7.5,
  },
  {
    id: 'metric-007',
    date: getDateInMonth(19),
    weight: 74.0,
    height: 175,
    bmi: calculateBMI(74.0, 175),
    restingHeartRate: 63,
    sleepHours: 6.5,
  },
  {
    id: 'metric-008',
    date: getDateInMonth(18),
    weight: 74.2,
    height: 175,
    bmi: calculateBMI(74.2, 175),
    restingHeartRate: 64,
    sleepHours: 7,
  },
  {
    id: 'metric-009',
    date: getDateInMonth(17),
    weight: 74.5,
    height: 175,
    bmi: calculateBMI(74.5, 175),
    restingHeartRate: 65,
    sleepHours: 8,
  },
  {
    id: 'metric-010',
    date: getDateInMonth(1),
    weight: 75.0,
    height: 175,
    bmi: calculateBMI(75.0, 175),
    restingHeartRate: 68,
    sleepHours: 6,
  },
];

export const initialGoals: Goal[] = [
  {
    id: 'goal-001',
    name: 'Giảm cân 5kg',
    type: 'Weight Loss',
    targetValue: 5,
    currentValue: 2.5,
    unit: 'kg',
    deadline: getDateInMonth(30),
    status: 'In Progress',
    createdDate: getDateInPreviousMonth(2, 1),
  },
  {
    id: 'goal-002',
    name: 'Tăng cơ bắp cánh tay',
    type: 'Muscle Gain',
    targetValue: 2,
    currentValue: 0.8,
    unit: 'cm',
    deadline: getDateInMonth(30),
    status: 'In Progress',
    createdDate: getDateInPreviousMonth(1, 15),
  },
  {
    id: 'goal-003',
    name: 'Chạy được 10km liên tục',
    type: 'Endurance',
    targetValue: 10,
    currentValue: 6.5,
    unit: 'km',
    deadline: getDateInMonth(15),
    status: 'In Progress',
    createdDate: getDateInPreviousMonth(3, 1),
  },
  {
    id: 'goal-004',
    name: 'Tập 25 ngày/tháng',
    type: 'Other',
    targetValue: 25,
    currentValue: 10,
    unit: 'ngày',
    deadline: getDateInMonth(30),
    status: 'In Progress',
    createdDate: getDateInPreviousMonth(1, 1),
  },
];

export const initialExercises: Exercise[] = [
  {
    id: 'ex-001',
    name: 'Push-up',
    muscleGroup: 'Chest',
    difficulty: 'Medium',
    description: 'Bài tập cơ bản tăng sức mạnh cơ ngực',
    caloriesPerHour: 360,
    instructions:
      '1. Nằm sấp, hai tay đặt rộng bằng vai\n2. Đẩy cơ thể lên cho đến khi tay duỗi thẳng\n3. Hạ cơ thể xuống cho đến khi ngực gần chạm đất\n4. Lặp lại 10-15 lần',
  },
  {
    id: 'ex-002',
    name: 'Squats',
    muscleGroup: 'Legs',
    difficulty: 'Medium',
    description: 'Tập luyện cơ chân hiệu quả',
    caloriesPerHour: 300,
    instructions:
      '1. Đứng thẳng, chân rộng bằng vai\n2. Hạ hông xuống như ngồi ghế\n3. Đảm bảo đầu gối không vượt quá mũi chân\n4. Đứng thẳng lên\n5. Lặp lại 15-20 lần',
  },
  {
    id: 'ex-003',
    name: 'Plank',
    muscleGroup: 'Core',
    difficulty: 'Easy',
    description: 'Bài tập co lõm hiệu quả cho cơ lõm',
    caloriesPerHour: 240,
    instructions:
      '1. Nằm sấp, cùi chỏ trên mặt đất\n2. Giơ cơ thể lên, chỉ có chân và cùi chỏ chạm đất\n3. Giữ vị trí thẳng từ đầu đến chân\n4. Giữ 30-60 giây',
  },
  {
    id: 'ex-004',
    name: 'Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Hard',
    description: 'Bài tập nâng tạ từ mặt đất',
    caloriesPerHour: 420,
    instructions:
      '1. Đứng trước tạ trên mặt đất\n2. Cúi xuống với lưng thẳng\n3. Nắm tạ với cách cầm rộng\n4. Nâng tạ bằng cách duỗi hông và đầu gối\n5. Giữ tạ tại mức hông\n6. Hạ tạ xuống kiểm soát',
  },
  {
    id: 'ex-005',
    name: 'Pull-ups',
    muscleGroup: 'Back',
    difficulty: 'Hard',
    description: 'Bài tập lưng nâng cao',
    caloriesPerHour: 480,
    instructions:
      '1. Treo trên xà với tay rộng bằng vai\n2. Kéo cơ thể lên cho đến khi ngực gần xà\n3. Hạ cơ thể xuống kiểm soát\n4. Lặp lại 8-12 lần',
  },
  {
    id: 'ex-006',
    name: 'Jumping Jacks',
    muscleGroup: 'Full Body',
    difficulty: 'Easy',
    description: 'Bài tập cardio toàn thân',
    caloriesPerHour: 300,
    instructions:
      '1. Đứng thẳng, chân khép lại\n2. Nhảy lên, mở chân ra ngang vai\n3. Đồng thời giơ hai tay lên trên đầu\n4. Nhảy trở lại vị trí ban đầu\n5. Lặp lại nhanh chóng 20-30 lần',
  },
  {
    id: 'ex-007',
    name: 'Dumbbell Curl',
    muscleGroup: 'Arms',
    difficulty: 'Easy',
    description: 'Bài tập tăng cơ cánh tay',
    caloriesPerHour: 180,
    instructions:
      '1. Đứng thẳng, nắm tạ nhỏ ở hai bên\n2. Gập cẳng tay, nâng tạ lên vai\n3. Hạ tạ xuống kiểm soát\n4. Lặp lại 12-15 lần',
  },
  {
    id: 'ex-008',
    name: 'Yoga Flow',
    muscleGroup: 'Full Body',
    difficulty: 'Medium',
    description: 'Bài tập yoga kết hợp linh hoạt và sức mạnh',
    caloriesPerHour: 200,
    instructions:
      '1. Bắt đầu từ vị trí đứng\n2. Cúi xuống chạm tay đến chân\n3. Đi tay về vị trí plank\n4. Hạ người xuống và đẩy lên\n5. Cúi người lên cao\n6. Đứng thẳng\n7. Lặp lại 10 lần',
  },
  {
    id: 'ex-009',
    name: 'Shoulder Press',
    muscleGroup: 'Shoulders',
    difficulty: 'Medium',
    description: 'Bài tập vai nâng tạ lên đầu',
    caloriesPerHour: 280,
    instructions:
      '1. Đứng thẳng, cầm tạ ở độ cao vai\n2. Đẩy tạ lên trên đầu\n3. Hạ tạ về vị trí ban đầu\n4. Lặp lại 10-12 lần',
  },
  {
    id: 'ex-010',
    name: 'Burpees',
    muscleGroup: 'Full Body',
    difficulty: 'Hard',
    description: 'Bài tập HIIT toàn thân',
    caloriesPerHour: 600,
    instructions:
      '1. Đứng thẳng\n2. Cúi xuống đặt tay trên đất\n3. Nhảy chân về phía sau vào vị trí plank\n4. Thực hiện push-up\n5. Nhảy chân trở lại vị trí cúi xuống\n6. Nhảy lên cao với tay lên trên đầu\n7. Lặp lại 10 lần',
  },
];
