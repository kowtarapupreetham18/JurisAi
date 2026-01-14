import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, ArrowLeft, Bell, Plus, Trash2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function WaterReminder() {
    const [weight, setWeight] = useState(localStorage.getItem('waterWeight') || '');
    const [activity, setActivity] = useState(localStorage.getItem('waterActivity') || '0');
    const [dailyGoal, setDailyGoal] = useState(0);
    const [consumed, setConsumed] = useState(parseInt(localStorage.getItem('waterConsumed') || '0'));
    const [reminders, setReminders] = useState(JSON.parse(localStorage.getItem('waterReminders') || '[]'));
    const [newTime, setNewTime] = useState('09:00');
    const [notificationsEnabled, setNotificationsEnabled] = useState(false);
    const [swRegistration, setSwRegistration] = useState(null);

    useEffect(() => {
        if (weight) {
            let goal = weight * 35;
            if (activity) goal += (activity / 30) * 500;
            setDailyGoal(Math.round(goal));
        }
    }, [weight, activity]);

    useEffect(() => {
        localStorage.setItem('waterWeight', weight);
        localStorage.setItem('waterActivity', activity);
        localStorage.setItem('waterConsumed', consumed.toString());
        localStorage.setItem('waterReminders', JSON.stringify(reminders));
    }, [weight, activity, consumed, reminders]);

    useEffect(() => {
        // Check if service worker and notifications are supported
        if ('serviceWorker' in navigator && 'Notification' in window) {
            navigator.serviceWorker.ready.then(registration => {
                setSwRegistration(registration);
                if (Notification.permission === 'granted') {
                    setNotificationsEnabled(true);
                }
            });
        }
    }, []);

    const requestNotificationPermission = async () => {
        if ('Notification' in window) {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                setNotificationsEnabled(true);
                scheduleNotifications();
            }
        }
    };

    const scheduleNotifications = () => {
        if (!swRegistration || reminders.length === 0) return;

        // Clear existing scheduled notifications
        navigator.serviceWorker.ready.then(registration => {
            registration.getNotifications().then(notifications => {
                notifications.forEach(notification => notification.close());
            });
        });

        // Schedule new notifications
        reminders.forEach(time => {
            const [hours, minutes] = time.split(':').map(Number);
            const now = new Date();
            const scheduledTime = new Date();
            scheduledTime.setHours(hours, minutes, 0, 0);

            // If time has passed today, schedule for tomorrow
            if (scheduledTime <= now) {
                scheduledTime.setDate(scheduledTime.getDate() + 1);
            }

            const delay = scheduledTime.getTime() - now.getTime();

            // Use setTimeout for scheduling (works when app is open)
            setTimeout(() => {
                if (swRegistration) {
                    swRegistration.showNotification('💧 Water Reminder', {
                        body: `Time to drink water! Goal: ${dailyGoal}ml`,
                        icon: '/white_192.svg',
                        badge: '/white_192.svg',
                        tag: `water-${time}`,
                        requireInteraction: false,
                        vibrate: [200, 100, 200]
                    });
                }
            }, delay);
        });
    };

    useEffect(() => {
        if (notificationsEnabled && reminders.length > 0) {
            scheduleNotifications();
        }
    }, [reminders, notificationsEnabled, swRegistration]);

    const addReminder = () => {
        if (newTime && !reminders.includes(newTime)) {
            setReminders([...reminders, newTime].sort());
            setNewTime('09:00');
        }
    };

    const removeReminder = (time) => {
        setReminders(reminders.filter(t => t !== time));
    };

    const addWater = (ml) => {
        setConsumed(prev => Math.min(prev + ml, dailyGoal));
    };

    const resetDay = () => {
        setConsumed(0);
    };

    const progress = dailyGoal > 0 ? (consumed / dailyGoal) * 100 : 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto px-4 py-8 pb-24"
        >
            <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors mb-6 font-medium">
                <ArrowLeft size={20} />
                Back to Home
            </Link>

            <div className="space-y-6">
                {/* Setup Card */}
                <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
                    <div className="bg-cyan-500 p-6 text-white">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                                <Droplets size={24} />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">Water Reminder</h1>
                                <p className="text-cyan-100 text-sm">Stay hydrated throughout the day</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Weight (kg)</label>
                                <input
                                    type="number"
                                    value={weight}
                                    onChange={(e) => setWeight(e.target.value)}
                                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none"
                                    placeholder="65"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Exercise (min)</label>
                                <input
                                    type="number"
                                    value={activity}
                                    onChange={(e) => setActivity(e.target.value)}
                                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none"
                                    placeholder="30"
                                />
                            </div>
                        </div>

                        {dailyGoal > 0 && (
                            <div className="bg-cyan-50 rounded-xl p-4 border border-cyan-100">
                                <p className="text-sm text-slate-600 mb-1">Daily Goal</p>
                                <p className="text-2xl font-bold text-cyan-600">{dailyGoal} ml</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Progress Card */}
                {dailyGoal > 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-slate-800">Today's Progress</h2>
                            <button
                                onClick={resetDay}
                                className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
                            >
                                Reset
                            </button>
                        </div>

                        <div className="mb-6">
                            <div className="flex items-end justify-between mb-2">
                                <span className="text-3xl font-bold text-cyan-600">{consumed} ml</span>
                                <span className="text-sm text-slate-400">/ {dailyGoal} ml</span>
                            </div>
                            <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${Math.min(progress, 100)}%` }}
                                    className="h-full bg-gradient-to-r from-cyan-400 to-cyan-600 rounded-full"
                                />
                            </div>
                            <p className="text-xs text-slate-500 mt-1">{Math.round(progress)}% complete</p>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            {[250, 500, 750].map(ml => (
                                <button
                                    key={ml}
                                    onClick={() => addWater(ml)}
                                    className="bg-cyan-50 hover:bg-cyan-100 text-cyan-700 font-semibold py-3 rounded-xl transition-all active:scale-95 border border-cyan-200"
                                >
                                    +{ml}ml
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Reminders Card */}
                <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <Bell size={20} className="text-cyan-500" />
                            Reminders
                        </h2>
                        {!notificationsEnabled && (
                            <button
                                onClick={requestNotificationPermission}
                                className="text-xs bg-cyan-500 text-white px-3 py-1.5 rounded-full hover:bg-cyan-600 transition-colors"
                            >
                                Enable Notifications
                            </button>
                        )}
                    </div>

                    {/* PWA Limitation Notice */}
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 flex gap-2">
                        <AlertCircle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-amber-800">
                            <strong>Note:</strong> Notifications work best when the app is open. For background reminders, keep the app running or use a native app.
                        </p>
                    </div>

                    <div className="flex gap-2 mb-4">
                        <input
                            type="time"
                            value={newTime}
                            onChange={(e) => setNewTime(e.target.value)}
                            className="flex-1 px-4 py-2 rounded-xl border border-slate-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none"
                        />
                        <button
                            onClick={addReminder}
                            className="bg-cyan-500 text-white p-2 rounded-xl hover:bg-cyan-600 transition-colors"
                        >
                            <Plus size={20} />
                        </button>
                    </div>

                    <div className="space-y-2">
                        <AnimatePresence>
                            {reminders.map(time => (
                                <motion.div
                                    key={time}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-100"
                                >
                                    <span className="font-medium text-slate-700">{time}</span>
                                    <button
                                        onClick={() => removeReminder(time)}
                                        className="text-slate-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {reminders.length === 0 && (
                            <p className="text-center text-slate-400 text-sm py-4">No reminders set</p>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
