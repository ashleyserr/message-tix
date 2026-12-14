import { useState } from 'react'
export default function MsgList({ msgs, updateMsg, deleteMsg }) {
    const [selectedMsg, setSelectedMsg] = useState(null);

    const toggleComplete = (index) => {
        const updatedMsg = {...msgs[index], completed: !msgs[index].completed};
        updateMsg(updatedMsg);
    }

    return (
        <>
        <ul className='msg-list'>
            {msgs.map((msg, index) => (
                <li key={index}
                onClick={() => setSelectedMsg(msg)} 
                className="msg-card"> 
                    <div>
                        <h3>{msg.callerName}</h3>
                        <small>{msg.priority}</small>
                        <p>{msg.recipient}</p>
                    </div>
                    <div>
                        <button onClick={() => toggleComplete(index)}
                        >{msg.completed ? "Undo" : "Complete"}</button>
                        <button onClick={() => deleteMsg(msg.id)}>Delete</button>
                    </div>
                </li>
            
            ))}
        </ul>
        <div>
            {selectedMsg && (
                <div className='modal-overlay'>
                    <div className='modal'>
                        <button onClick={() => setSelectedMsg(null)}>
                            X
                        </button>
                        <h2>{selectedMsg.callerName}</h2>
                        <p>Phone: {selectedMsg.callerPhone}</p>
                        <p>Recipient: {selectedMsg.recipient}</p>
                        <p>Priority: {selectedMsg.priority}</p>
                        <p>Message: {selectedMsg.message}</p>
                        <p>Status: {selectedMsg.completed ?"Completed" : "Pending"}</p>
                    </div>
                </div>
            )}
        </div>
        </>
    );
}