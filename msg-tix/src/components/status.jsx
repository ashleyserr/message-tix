export default function Status({msgs}) {
    const completedMsgs = msgs.filter((t) => t.completed).length;
    const totalMsgs = msgs.length;
    const percentage = totalMsgs === 0 ? 0: (completedMsgs/totalMsgs) * 100;
    return (
        <div className="progress-tracker">
            <p> {completedMsgs} out of {totalMsgs} messages completed </p>
            <div className="progress-bar">
                <div className="progress"
                    style={{width: `${percentage}%`}}>
                </div>
            </div>
        </div>
    );
}