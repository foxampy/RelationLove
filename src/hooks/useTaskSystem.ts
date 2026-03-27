import { useState, useCallback } from 'react';
import { Task, TaskCategory, Reward, Punishment } from '../types';
import { taskDatabase, locations, times } from '../data/tasks';

export function useTaskSystem() {
  const [pendingTasks, setPendingTasks] = useState<Task[]>([]);
  const [completedTasks, setCompletedTasks] = useState<Task[]>([]);

  // Generate random task
  const generateTask = useCallback((category?: TaskCategory): Task => {
    const categories: TaskCategory[] = ['romantic', '18+', 'fun', 'communication'];
    const selectedCategory = category || categories[Math.floor(Math.random() * categories.length)];
    
    const tasks = taskDatabase[selectedCategory];
    const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
    const randomLocation = locations[Math.floor(Math.random() * locations.length)];
    const randomTime = times[Math.floor(Math.random() * times.length)];

    const task: Task = {
      id: `task_${Date.now()}`,
      title: randomTask.title,
      description: randomTask.description,
      category: selectedCategory,
      location: randomLocation,
      time: randomTime,
      assignedTo: Math.random() > 0.5 ? 'partnerA' : 'partnerB',
      status: 'pending',
    };

    return task;
  }, []);

  // Spin wheel of fortune
  const spinWheel = useCallback(() => {
    const categories: TaskCategory[] = ['romantic', '18+', 'fun', 'communication'];
    
    // Generate random results for each "column"
    const result = {
      category: categories[Math.floor(Math.random() * categories.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      time: times[Math.floor(Math.random() * times.length)],
      task: null as Task | null,
      reward: null as Reward | null,
    };

    // Generate task based on category
    const categoryTasks = taskDatabase[result.category];
    const randomTask = categoryTasks[Math.floor(Math.random() * categoryTasks.length)];

    result.task = {
      id: `task_${Date.now()}`,
      title: randomTask.title,
      description: randomTask.description,
      category: result.category,
      location: result.location,
      time: result.time,
      assignedTo: Math.random() > 0.5 ? 'partnerA' : 'partnerB',
      status: 'pending',
    };

    // 30% chance for reward
    if (Math.random() > 0.7) {
      result.reward = {
        id: `reward_${Date.now()}`,
        type: 'points',
        value: Math.floor(Math.random() * 100) + 50,
        description: 'Бонусные очки!',
      };
    }

    return result;
  }, []);

  // Accept task
  const acceptTask = useCallback((task: Task) => {
    setPendingTasks(prev => [...prev, { ...task, status: 'pending' as const }]);
    
    let reward: Reward | undefined;
    if (Math.random() > 0.7) {
      reward = {
        id: `reward_${Date.now()}`,
        type: 'points',
        value: 50,
        description: 'Смелость вознаграждается!',
      };
    }
    
    return reward;
  }, []);

  // Reject task
  const rejectTask = useCallback(() => {
    const punishment: Punishment = {
      id: `punish_${Date.now()}`,
      type: 'extra_task',
      description: 'Ваш партнёр назначает вам дополнительное задание!',
      duration: 24,
    };
    
    return punishment;
  }, []);

  // Complete task
  const completeTask = useCallback((taskId: string) => {
    setPendingTasks(prev => prev.filter(t => t.id !== taskId));
    setCompletedTasks(prev => [...prev, { ...prev.find(t => t.id === taskId)!, status: 'completed' as const, completedAt: new Date() }]);
  }, []);

  return {
    pendingTasks,
    completedTasks,
    generateTask,
    spinWheel,
    acceptTask,
    rejectTask,
    completeTask,
  };
}
