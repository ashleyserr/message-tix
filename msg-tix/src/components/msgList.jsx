import { useState } from 'react'
export default function MsgList({ msgs, updateMsg, deleteMsg }) {
    const [selectedMsg, setSelectedMsg] = useState(null);
    const [resolutionNotes, setResolutionNotes] = useState('');

    const toggleComplete = (msg) => {
        const updatedMsg = {...msg, completed: !msg.completed};
        updateMsg(updatedMsg);
    }
    const saveNotes = async () => {
        const updatedMsg = {
            ...selectedMsg,
            resolution_notes: resolutionNotes
        };

        await updateMsg(updatedMsg);
        setSelectedMsg(updatedMsg);
    };
    
    const sortedMsgs = [...msgs].sort((a,b) => {
        const priorityOrder = {Urgent: 1, Normal: 2};
        return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
    return (
        <>
        <ul className='msg-list'>
            {sortedMsgs.map((msg) => (
                <li key={msg.id}
                onClick={() => {
                    setSelectedMsg(msg);
                    setResolutionNotes(msg.resolution_notes || '');
                }}
                className="msg-card"> 
                    <div className="card-header">
                        <h3>FOR: {msg.recipient}</h3>
                        <small className='priority'>{msg.priority}</small>
                    </div>
                    <p className='callerName'>From: {msg.callerName}</p>
                    <div className='card-footer'>
                        <span className={msg.completed ? "completed" : "pending"}>
                            {msg.completed ? "completed" : "pending"}
                        </span>
                        <div className='card-buttons'>
                            <button onClick={(e) => {
                                e.stopPropagation();
                                toggleComplete(msg);}}>
                                {msg.completed ? "Undo" : "Complete"}
                            </button>
                            <button onClick={(e) => {
                                e.stopPropagation();
                                deleteMsg(msg.id);
                            }}>Delete</button>
                        </div>
                    </div>
                </li>
            
            ))}
        </ul>
        <div>
            {selectedMsg && (
                <div className='modal-overlay'>
                    <div className='modal'>
                        <button className='modal-close' onClick={() => setSelectedMsg(null)}>
                            X
                        </button>
                        <h2>{selectedMsg.callerName}</h2>
                        <p>Phone: {selectedMsg.callerPhone}</p>
                        <p>Recipient: {selectedMsg.recipient}</p>
                        <p>Priority: {selectedMsg.priority}</p>
                        <p>Message: {selectedMsg.message}</p>
                        <p>Status: {selectedMsg.completed ?"Completed" : "Pending"}</p>
                        <div className="resolution-section">
                            <label>Resolution Notes</label>
                            <textarea
                                value={resolutionNotes}
                                onChange={(e) => setResolutionNotes(e.target.value)}
                                placeholder="Follow-up notes"
                                rows={4}
                            />
                            <button onClick={saveNotes}>Save Notes</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
        </>
    );
}