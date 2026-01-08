import { useEffect } from 'react';
import socket from '../sockets/socket';
import { useNotification } from '../context/NotificationContext';

const SocketMonitor = () => {
  const { notify } = useNotification();

  useEffect(() => {
    const onError = (err: any) => {
      console.error('Socket connect_error', err);
      notify('Connection', 'Unable to connect to realtime server. Reconnecting...');
    };

    const onConnect = () => {
      notify('Connection', 'Connected to realtime server');
    };

    const onDisconnect = (reason: any) => {
      notify('Connection', `Realtime disconnected: ${reason}`);
    };

    socket.on('connect_error', onError);
    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);

    return () => {
      socket.off('connect_error', onError);
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
    };
  }, [notify]);

  return null;
};

export default SocketMonitor;
