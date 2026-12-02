
import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEY = '@fitness_activities';

export const ACTIVITY_OPTIONS = [
  'Walking',
  'Running',
  'Cycling',
  'Yoga',
  'Workout'
];

export const getCurrentDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

// Save activity
export const saveActivity = async (newActivity) => {
  try {
    const existingActivities = await AsyncStorage.getItem(STORAGE_KEY);

    const activities = existingActivities
      ? JSON.parse(existingActivities)
      : [];

    activities.push(newActivity);

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(activities)
    );

  } catch (error) {
    console.error('Error saving activity:', error);
    throw error;
  }
};

// Get activities
export const getActivities = async () => {
  try {
    const existingActivities = await AsyncStorage.getItem(STORAGE_KEY);

    return existingActivities
      ? JSON.parse(existingActivities)
      : [];

  } catch (error) {
    console.error('Error retrieving activities:', error);
    throw error;
  }
};
