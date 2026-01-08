import React, { createContext, useContext, useState, ReactNode } from 'react';
import NotificationPopup from '../components/NotificationPopup';

type Notification = { id: string; name: string; message: string };

type NotificationContextType = {
  notify: (name: string, message: string) => void;
};

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotification = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotification must be used within NotificationProvider');
  return ctx;
};

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Notification[]>([]);

  const notify = (name: string, message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    setToasts((s) => [...s, { id, name, message }]);
  };

  const remove = (id: string) => setToasts((s) => s.filter((t) => t.id !== id));

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      <div aria-live="polite">
        {toasts.map((t) => (
          <NotificationPopup key={t.id} name={t.name} message={t.message} onClose={() => remove(t.id)} />
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export default NotificationContext;
