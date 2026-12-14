import { useState } from 'react'

export default function MsgForm({addMsg}) {
    const [caller, setCaller] = useState('');
    const [phone, setPhone] = useState('');
    const [employee, setEmployee] = useState('');
    const [msg, setMsg] = useState('');
    const [priority, setPriority] = useState("Normal");

    const handleSubmit = (e) => {
        e.preventDefault();

        addMsg({
            callerName: caller, 
            callerPhone: phone,
            recipient: employee,
            message: msg,
            priority: priority,
            completed: false
        });
        //Reset State:
        setCaller('');
        setPhone('');
        setEmployee('');
        setMsg('');
        setPriority('Normal');
    }
    
    return (
        <form className='msg-form' onSubmit={handleSubmit} >
            <div id="input">
                <h2>New Message</h2>
                <div>
                    <label>Caller Name</label>
                    <input 
                        type = "text" 
                        placeholder='Enter Name'
                        value={caller}
                        onChange={(e) => setCaller(e.target.value)}/>
                </div>
                <div>
                    <label>Caller Phone</label>
                    <input 
                        type='tel' 
                        placeholder='Enter home or cell'
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}/>
                </div>
                <div>
                    <label>Message for</label>
                    <input 
                        type='text' 
                        placeholder='employee name'
                        value={employee}
                        onChange={(e) => setEmployee(e.target.value)}/>
                </div>
                <div>
                    <label>message details</label>
                    <textarea 
                        placeholder='Enter message details'
                        value={msg}
                        onChange={(e) => setMsg(e.target.value)}></textarea>
                </div>
                <div>
                    <label>Priority</label>
                    <div id="prt">
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}>
                        <option value="Urgent">Urgent</option>
                        <option value="Normal">Normal</option>
                    </select>
                    </div>
                </div>

                <button type='submit'>Create Message</button>
            </div>

        </form>
    )
}