import { useEffect, useState } from 'react';
import axios from 'axios';
import socket from '../sockets/socket';
import { useNotification } from '../context/NotificationContext';

interface Student {
    id: string;
    name: string;
    socketId: string;
}
const ParticipantsList = ({ isTeacher }: { isTeacher: boolean }) => {
    const [students, setStudents] = useState<Student[]>([]);
    const { notify } = useNotification();

    const handleKick = async (id:string ,socketId: string) => {
        try {
            socket.emit('kick_student', id, socketId);
            notify('Success', 'Kick student');
            await fetchStudents();
        } catch (err) {
            console.error('Kick error', err);
            notify('Error', 'Failed to kick student. Try again');
        }
    };
    const fetchStudents = async () => {
        try {
            const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/students/list`, { timeout: 5000 });
            setStudents(response.data.students)

        } catch (err: any) {
            console.error('Error fetching students', err);
            notify('Error', 'Unable to fetch students. The server may be unreachable.');
            setStudents([]);
        }
    }
    useEffect(() => {
        fetchStudents();
    }, []);
    return (
        <table className="w-full text-left text-sm">
            <thead>
                <tr>
                    <th className="font-medium text-gray-500 pb-2">Name</th>
                    {isTeacher && (
                        <th className="font-medium text-gray-500 pb-2 text-right">Action</th>
                    )}
                </tr>
            </thead>
            <tbody>
                {students.map((obj, index) => (
                    <tr key={index} className="border-t">
                        <td className="py-2 font-semibold">{obj.name}</td>
                        <td className="py-2 text-right">
                            {isTeacher && (
                                <button onClick={() => handleKick(obj.id,obj.socketId)} className="text-blue-600 hover:underline text-sm">
                                    Kick out
                                </button>
                            )}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default ParticipantsList;
