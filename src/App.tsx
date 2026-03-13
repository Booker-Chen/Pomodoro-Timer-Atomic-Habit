import React, { useState, useEffect, useRef } from 'react';
import { ATMOSPHERES, QUOTES } from './constants';
import { Task, Habit, ModalType, TimerMode } from './types';
import { Header } from './components/Header';
import { Timer } from './components/Timer';
import { TaskList } from './components/TaskList';
import { HabitList } from './components/HabitList';
import { ItemModal } from './components/ItemModal';

const App: React.FC = () => {
  // --- Timer State ---
  const [workMinutes, setWorkMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [timerMode, setTimerMode] = useState<TimerMode>('work');
  const [sessionMins, setSessionMins] = useState(0); 
  
  // --- Atmosphere State ---
  const [currentAtmosphere, setCurrentAtmosphere] = useState('forest');
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // --- Tasks & Habits State ---
  const [tasks, setTasks] = useState<Task[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState<ModalType>(null); 
  const [editingItem, setEditingItem] = useState<any>(null);
  
  const [newItemName, setNewItemName] = useState('');
  const [newItemTarget, setNewItemTarget] = useState(60); 
  const [selectedIcon, setSelectedIcon] = useState('Flower2');

  const [showQuote, setShowQuote] = useState(false);
  const [currentQuote, setCurrentQuote] = useState(QUOTES[0]);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // --- Audio Logic ---
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = async () => {
      if (isMuted) {
        audio.pause();
      } else {
        try {
          await audio.play();
        } catch (err) {
          console.log("Audio play pending user interaction");
        }
      }
    };
    
    handlePlay();
  }, [isMuted, currentAtmosphere]);

  useEffect(() => {
    const unlockAudio = () => {
      if (!isMuted && audioRef.current && audioRef.current.paused) {
        audioRef.current.play().catch(() => {});
      }
    };
    window.addEventListener('mousedown', unlockAudio);
    window.addEventListener('touchstart', unlockAudio);
    window.addEventListener('keydown', unlockAudio);
    return () => {
      window.removeEventListener('mousedown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, [isMuted]);

  // --- Storage ---
  useEffect(() => {
    const savedHabits = localStorage.getItem('moe_habits_v4');
    const savedTasks = localStorage.getItem('moe_tasks_v4');
    if (savedHabits) setHabits(JSON.parse(savedHabits));
    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks);
      setTasks(parsedTasks);
      if (parsedTasks.length > 0) setSelectedTaskId(parsedTasks[0].id);
    } else {
      const initialTask: Task = { id: 1, name: '專注讀書 📖', target: 60, current: 0, icon: 'BookOpen' };
      setTasks([initialTask]);
      setSelectedTaskId(initialTask.id);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('moe_habits_v4', JSON.stringify(habits));
    localStorage.setItem('moe_tasks_v4', JSON.stringify(tasks));
  }, [habits, tasks]);

  // --- Timer Logic ---
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (timerMode === 'work') {
            setSessionMins(s => s + 1/60);
          }
          return prev - 1;
        });
      }, 1000);
    } else if (timeLeft === 0) {
      handleTimerEnd();
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft, timerMode]);

  const updateTaskProgress = (id: number, mins: number) => {
    setTasks(prev => prev.map(t => t.id === id ? {
      ...t,
      current: Math.min(t.target, t.current + mins)
    } : t));
  };

  const handleTimerEnd = () => {
    setIsActive(false);
    if (timerMode === 'work' && selectedTaskId) {
      updateTaskProgress(selectedTaskId, sessionMins);
    }
    setSessionMins(0);

    if (timerMode === 'work') {
      setTimerMode('break');
      setTimeLeft(breakMinutes * 60);
    } else {
      setTimerMode('work');
      setTimeLeft(workMinutes * 60);
    }
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setSessionMins(0);
    setTimeLeft(timerMode === 'work' ? workMinutes * 60 : breakMinutes * 60);
  };

  const toggleQuote = () => {
    if (!showQuote) {
      const randomIndex = Math.floor(Math.random() * QUOTES.length);
      setCurrentQuote(QUOTES[randomIndex]);
      setShowQuote(true);
    } else {
      setShowQuote(false);
    }
  };

  // --- CRUD ---
  const today = new Date().toLocaleDateString();

  const handleOpenAddModal = (type: ModalType, item: any = null) => {
    setShowAddModal(type);
    if (item) {
      setEditingItem(item);
      setNewItemName(item.name);
      setNewItemTarget(item.target || 60);
      setSelectedIcon(item.icon || 'Flower2');
    } else {
      setEditingItem(null);
      setNewItemName('');
      setNewItemTarget(60);
      setSelectedIcon('Flower2');
    }
  };

  const saveItem = () => {
    if (!newItemName.trim()) return;
    
    if (showAddModal === 'task') {
      const newTask: Task = { id: Date.now(), name: newItemName, target: newItemTarget, current: 0, icon: selectedIcon };
      setTasks(prev => {
        const updated = [...prev, newTask];
        if (!selectedTaskId) setSelectedTaskId(newTask.id);
        return updated;
      });
    } else if (showAddModal === 'habit') {
      const newHabit: Habit = { id: Date.now(), name: newItemName, completedDates: [], icon: selectedIcon };
      setHabits(prev => [...prev, newHabit]);
    } else if (showAddModal === 'editHabit') {
      setHabits(prev => prev.map(h => h.id === editingItem.id ? { ...h, name: newItemName, icon: selectedIcon } : h));
    } else if (showAddModal === 'editTask') {
      setTasks(prev => prev.map(t => t.id === editingItem.id ? { ...t, name: newItemName, target: newItemTarget, icon: selectedIcon } : t));
    }

    setNewItemName('');
    setShowAddModal(null);
  };

  const deleteItem = (id: number, type: 'task' | 'habit') => {
    if (type === 'task') {
      setTasks(prev => {
        const updated = prev.filter(t => t.id !== id);
        if (selectedTaskId === id) {
          setSelectedTaskId(updated.length > 0 ? updated[0].id : null);
          setIsActive(false);
        }
        return updated;
      });
    } else {
      setHabits(prev => prev.filter(h => h.id !== id));
    }
    setShowAddModal(null);
  };

  const theme = ATMOSPHERES[currentAtmosphere];

  return (
    <div className={`min-h-screen transition-all duration-1000 font-sans p-6 pb-28 ${theme.color}`}>
      <audio 
        key={currentAtmosphere}
        ref={audioRef} 
        src={ATMOSPHERES[currentAtmosphere].audioUrl}
        preload="auto" 
        loop 
      />
      
      <div className="max-w-md mx-auto">
        <Header 
          currentAtmosphere={currentAtmosphere}
          setCurrentAtmosphere={setCurrentAtmosphere}
          isMuted={isMuted}
          setIsMuted={setIsMuted}
          theme={theme}
        />

        <Timer 
          workMinutes={workMinutes}
          setWorkMinutes={setWorkMinutes}
          breakMinutes={breakMinutes}
          setBreakMinutes={setBreakMinutes}
          timeLeft={timeLeft}
          setTimeLeft={setTimeLeft}
          isActive={isActive}
          toggleTimer={toggleTimer}
          resetTimer={resetTimer}
          timerMode={timerMode}
          theme={theme}
          showQuote={showQuote}
          toggleQuote={toggleQuote}
          currentQuote={currentQuote}
        />

        <TaskList 
          tasks={tasks}
          selectedTaskId={selectedTaskId}
          setSelectedTaskId={setSelectedTaskId}
          isActive={isActive}
          theme={theme}
          handleOpenAddModal={handleOpenAddModal}
        />

        <HabitList 
          habits={habits}
          setHabits={setHabits}
          handleOpenAddModal={handleOpenAddModal}
          today={today}
        />

        <ItemModal 
          showAddModal={showAddModal}
          setShowAddModal={setShowAddModal}
          newItemName={newItemName}
          setNewItemName={setNewItemName}
          newItemTarget={newItemTarget}
          setNewItemTarget={setNewItemTarget}
          selectedIcon={selectedIcon}
          setSelectedIcon={setSelectedIcon}
          editingItem={editingItem}
          saveItem={saveItem}
          deleteItem={deleteItem}
        />
      </div>
    </div>
  );
};

export default App;
