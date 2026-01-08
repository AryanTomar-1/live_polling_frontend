import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { useNotification } from "../context/NotificationContext";

interface Props {
  children: React.ReactNode;
}

const TeacherProtectedRoute = ({ children }: Props) => {
  const [isAllowed, setIsAllowed] = useState<boolean | null>(null); // null = unknown
  const [loading, setLoading] = useState(true);
  const { notify } = useNotification();
  

  useEffect(() => {
    const checkTeacherStatus = async () => {
      try {
        const teacherSocketId= localStorage.getItem('teacherSocketId');
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/teacher/check/${teacherSocketId}`);
        const teacherExists = response.data.Teacher;
        setIsAllowed(teacherExists);
      } catch (error) {
        console.error("Error checking teacher:", error);
        notify('Error', 'Unable to verify teacher status. Server may be unreachable.');
        setIsAllowed(false); // default to false on error
      } finally {
        setLoading(false);
      }
    };

    checkTeacherStatus();
  }, [notify]);

  if (loading) {
    return <div className="text-center py-10 text-sm">Checking access...</div>;
  }

  if (!isAllowed && !loading) {
    alert("A teacher is already present. Only one teacher can be present at a time.");
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default TeacherProtectedRoute;
