import { useState,useEffect } from 'react'
import MsgForm from './msgForm';
import MsgList from './msgList';
import Status from './status';

function Dashboard() {

    const [msgs, setMsgs] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/messages')
        .then(res => res.json())
        .then(data => setMsgs(data))
        .catch(err =>console.error(err));
    }, []);

    async function addMsg(newMsg) {
        try{
            console.log("Submitting message:", newMsg);
            const res = await fetch('http://localhost:5000/api/messages',{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newMsg)
            });

            if (!res.ok) {
                throw new Error('Failed to create message');
            }
        
            const savedMsg = await res.json();
            setMsgs(prevMsgs => [...prevMsgs, savedMsg]);

        } catch (err) {
            console.error(err);
        }
    }

    async function updateMsg(updatedMsg) {
        try{
            const res = await fetch(`http://localhost:5000/api/messages/${updatedMsg.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedMsg)
            });
            if (!res.ok) {
                throw new Error('Failed to update message');
            }
            
            const savedMsg = await res.json();

            setMsgs(prevMsgs => prevMsgs.map(msg =>
                msg.id === savedMsg.id ? savedMsg : msg 
            ));
        } catch (err){
            console.error(err);
        }
        
    }

    async function deleteMsg(id) {
        try {
            const res = await fetch(`http://localhost:5000/api/messages/${id}`, {
                method: 'DELETE'
            });
            if (!res.ok) {
                throw new Error('Failed to delete message');
            }
            setMsgs(prevMsgs => prevMsgs.filter(msg => msg.id !== id));
        } catch(err){
            console.error(err);
        }
    }
    return (
        <>
            <MsgForm addMsg={addMsg}/>
            <MsgList msgs={msgs} 
            updateMsg = {updateMsg}
            deleteMsg = {deleteMsg}/>
            <Status msgs = {msgs}/>
        </>
    );
}

export default Dashboard;
